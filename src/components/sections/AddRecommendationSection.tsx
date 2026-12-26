import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { REPAIR_CATEGORIES } from '../../data/repairs';
import type { AuthUser } from '../../types/auth';
import type { RepairCategory, RepairRecommendation } from '../../types/repair';
import {
  AlertCircleIcon,
  CheckBadgeIcon,
  CloseIcon,
  ImageIcon,
  MapPinIcon,
  PencilIcon,
  PhoneIcon,
  PlusIcon,
} from '../Icons';

type ShopCategory = Exclude<RepairCategory, 'All'>;

const SHOP_CATEGORIES = REPAIR_CATEGORIES.filter(
  (category): category is ShopCategory => category !== 'All'
);

const MAX_IMAGE_SIZE_BYTES = 3 * 1024 * 1024; // 3 MB

interface AddRecommendationSectionProps {
  user: AuthUser | null;
  editingRecommendation?: RepairRecommendation | null;
  onAddRecommendation: (recommendation: RepairRecommendation) => void;
  onUpdateRecommendation?: (recommendation: RepairRecommendation) => void;
  onCancelEdit?: () => void;
  onViewExplore: () => void;
}

interface FormErrors {
  title?: string;
  location?: string;
  description?: string;
  contact?: string;
  image?: string;
}

export function AddRecommendationSection({
  user,
  editingRecommendation = null,
  onAddRecommendation,
  onUpdateRecommendation,
  onCancelEdit,
  onViewExplore,
}: AddRecommendationSectionProps) {
  const isEditing = Boolean(editingRecommendation);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(editingRecommendation?.title ?? '');
  const [category, setCategory] = useState<ShopCategory>(
    editingRecommendation?.category ?? 'Electronics'
  );
  const [location, setLocation] = useState(
    editingRecommendation?.neighborhood ?? ''
  );
  const [description, setDescription] = useState(
    editingRecommendation?.summary ?? ''
  );
  const [contact, setContact] = useState(editingRecommendation?.contact ?? '');
  const [shopName, setShopName] = useState(editingRecommendation?.name ?? '');
  const [repairType, setRepairType] = useState(
    editingRecommendation?.repairType ?? ''
  );
  const [turnaround, setTurnaround] = useState(
    editingRecommendation?.turnaround ?? 'Same day'
  );
  const [rating, setRating] = useState(
    editingRecommendation ? String(editingRecommendation.rating) : '5'
  );
  const [recommendedBy, setRecommendedBy] = useState(
    editingRecommendation?.recommendedBy ?? user?.name ?? ''
  );
  const [imageUrl, setImageUrl] = useState<string | undefined>(
    editingRecommendation?.imageUrl
  );
  const [imageName, setImageName] = useState(
    editingRecommendation?.imageUrl ? 'Existing photo' : ''
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedTitle, setSubmittedTitle] = useState('');

  const clearError = (field: keyof FormErrors) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        image: 'Please choose a valid image file (PNG, JPG, or WebP).',
      }));
      event.target.value = '';
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        image: 'Image must be smaller than 3 MB.',
      }));
      event.target.value = '';
      return;
    }

    clearError('image');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        setImageName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImageUrl(undefined);
    setImageName('');
    clearError('image');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (title.trim().length < 3) {
      nextErrors.title = 'Please enter a repair title (at least 3 characters).';
    }
    if (!location.trim()) {
      nextErrors.location = 'Location or neighborhood is required.';
    }
    if (description.trim().length < 10) {
      nextErrors.description =
        'Please add a short description (at least 10 characters).';
    }
    const trimmedContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const isPhone = trimmedContact.replace(/[^\d]/g, '').length >= 7;
    const isHandle = /^@[A-Za-z0-9._-]{2,}$/.test(trimmedContact);
    if (!trimmedContact || (!isEmail && !isPhone && !isHandle)) {
      nextErrors.contact =
        'Enter a valid phone number (7+ digits), email address, or @handle.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const trimmedTitle = title.trim();

    if (editingRecommendation && onUpdateRecommendation) {
      onUpdateRecommendation({
        ...editingRecommendation,
        title: trimmedTitle,
        repairType: repairType.trim() || `${category} service`,
        name: shopName.trim() || 'Local workshop',
        category,
        neighborhood: location.trim(),
        rating: Number(rating),
        turnaround: turnaround.trim() || '1–2 days',
        summary: description.trim(),
        contact: contact.trim(),
        imageUrl,
        recommendedBy: recommendedBy.trim() || user?.name || 'Neighbor',
        postedAt: 'Edited just now',
      });
      return;
    }

    const newItem: RepairRecommendation = {
      id: `rep-${Date.now()}`,
      title: trimmedTitle,
      repairType: repairType.trim() || `${category} service`,
      name: shopName.trim() || 'Local workshop',
      category,
      neighborhood: location.trim(),
      rating: Number(rating),
      reviewCount: 1,
      helpfulCount: 0,
      notHelpfulCount: 0,
      createdAt: Date.now(),
      turnaround: turnaround.trim() || '1–2 days',
      summary: description.trim(),
      contact: contact.trim(),
      imageUrl,
      recommendedBy: recommendedBy.trim() || user?.name || 'Neighbor',
      contributorRole: 'Community member',
      postedAt: 'Just now',
      verified: false,
      moderationStatus: 'pending',
    };

    onAddRecommendation(newItem);
    setSubmittedTitle(trimmedTitle);
    setErrors({});
    setTitle('');
    setLocation('');
    setDescription('');
    setContact('');
    setShopName('');
    setRepairType('');
    setTurnaround('Same day');
    setRating('5');
    setRecommendedBy(user?.name ?? '');
    handleRemoveImage();
  };

  const inputBase =
    'h-11 w-full rounded-xl border bg-gray-50 text-sm text-gray-900 placeholder:text-gray-400 transition focus:bg-white focus:outline-none focus:ring-4';

  const inputState = (hasError: boolean) =>
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-gray-200 focus:border-brand-500 focus:ring-brand-50';

  return (
    <section className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-xs sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            {isEditing ? (
              <PencilIcon className="h-5 w-5" />
            ) : (
              <PlusIcon className="h-5 w-5" />
            )}
          </span>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
              {isEditing ? 'Edit recommendation' : 'Submit a recommendation'}
            </h1>
            <p className="text-xs text-gray-500 sm:text-sm">
              {isEditing
                ? 'Update details for your shared repair recommendation.'
                : 'Share a reliable local repair shop or technician with your community.'}
            </p>
          </div>
        </div>

        {submittedTitle && (
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5 text-sm text-brand-800">
              <CheckBadgeIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <p>
                Submitted <strong className="font-semibold">{submittedTitle}</strong>{' '}
                to Mendora.
              </p>
            </div>
            <button
              type="button"
              onClick={onViewExplore}
              className="inline-flex h-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 px-3.5 text-xs font-semibold text-white transition hover:bg-brand-700"
            >
              View in Explore
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          {/* Repair title */}
          <div>
            <label
              htmlFor="repair-title"
              className="mb-1.5 block text-xs font-semibold text-gray-700"
            >
              Repair title *
            </label>
            <input
              id="repair-title"
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                clearError('title');
              }}
              placeholder="e.g. Quick laptop screen & hinge repair"
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'repair-title-error' : undefined}
              className={`${inputBase} ${inputState(Boolean(errors.title))} px-3.5`}
            />
            {errors.title && (
              <p
                id="repair-title-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircleIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.title}</span>
              </p>
            )}
          </div>

          {/* Category & Location */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="repair-category"
                className="mb-1.5 block text-xs font-semibold text-gray-700"
              >
                Category *
              </label>
              <select
                id="repair-category"
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value as ShopCategory)
                }
                className={`${inputBase} ${inputState(false)} px-3.5`}
              >
                {SHOP_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="repair-location"
                className="mb-1.5 block text-xs font-semibold text-gray-700"
              >
                Location *
              </label>
              <div className="relative">
                <MapPinIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="repair-location"
                  type="text"
                  value={location}
                  onChange={(event) => {
                    setLocation(event.target.value);
                    clearError('location');
                  }}
                  placeholder="e.g. Koramangala"
                  aria-invalid={Boolean(errors.location)}
                  aria-describedby={
                    errors.location ? 'repair-location-error' : undefined
                  }
                  className={`${inputBase} ${inputState(Boolean(errors.location))} pr-3.5 pl-10`}
                />
              </div>
              {errors.location && (
                <p
                  id="repair-location-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                >
                  <AlertCircleIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.location}</span>
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="repair-description"
                className="text-xs font-semibold text-gray-700"
              >
                Description *
              </label>
              <span className="text-[11px] text-gray-400">
                {description.trim().length} chars
              </span>
            </div>
            <textarea
              id="repair-description"
              rows={3}
              value={description}
              onChange={(event) => {
                setDescription(event.target.value);
                clearError('description');
              }}
              placeholder="Share what was repaired, pricing fairness, turnaround, and helpful tips..."
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? 'repair-description-error' : undefined
              }
              className={`w-full rounded-xl border bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:bg-white focus:outline-none focus:ring-4 ${inputState(
                Boolean(errors.description)
              )}`}
            />
            {errors.description && (
              <p
                id="repair-description-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircleIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.description}</span>
              </p>
            )}
          </div>

          {/* Contact details */}
          <div>
            <label
              htmlFor="repair-contact"
              className="mb-1.5 block text-xs font-semibold text-gray-700"
            >
              Contact details *
            </label>
            <div className="relative">
              <PhoneIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                id="repair-contact"
                type="text"
                value={contact}
                onChange={(event) => {
                  setContact(event.target.value);
                  clearError('contact');
                }}
                placeholder="Phone number, email, or shop handle"
                aria-invalid={Boolean(errors.contact)}
                aria-describedby={
                  errors.contact ? 'repair-contact-error' : undefined
                }
                className={`${inputBase} ${inputState(Boolean(errors.contact))} pr-3.5 pl-10`}
              />
            </div>
            {errors.contact && (
              <p
                id="repair-contact-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircleIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.contact}</span>
              </p>
            )}
          </div>

          {/* Optional extra details */}
          <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-4 space-y-4">
            <p className="text-xs font-semibold text-gray-600">
              Additional details <span className="font-normal text-gray-400">(optional)</span>
            </p>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <input
                type="text"
                value={shopName}
                onChange={(event) => setShopName(event.target.value)}
                placeholder="Shop or technician name"
                aria-label="Shop or technician name"
                className="h-10 rounded-xl border border-gray-200 bg-white px-3.5 text-xs text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-50"
              />
              <input
                type="text"
                value={repairType}
                onChange={(event) => setRepairType(event.target.value)}
                placeholder="Repair type (e.g. Battery replacement)"
                aria-label="Repair type"
                className="h-10 rounded-xl border border-gray-200 bg-white px-3.5 text-xs text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-50"
              />
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <input
                type="text"
                value={turnaround}
                onChange={(event) => setTurnaround(event.target.value)}
                placeholder="Turnaround (e.g. Same day)"
                aria-label="Turnaround time"
                className="h-10 rounded-xl border border-gray-200 bg-white px-3.5 text-xs text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-50"
              />
              <select
                value={rating}
                onChange={(event) => setRating(event.target.value)}
                aria-label="Rating"
                className="h-10 rounded-xl border border-gray-200 bg-white px-3 text-xs text-gray-900 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-50"
              >
                <option value="5">5.0 — Excellent</option>
                <option value="4.5">4.5 — Very good</option>
                <option value="4">4.0 — Good</option>
                <option value="3.5">3.5 — Fair</option>
              </select>
              <input
                type="text"
                value={recommendedBy}
                onChange={(event) => setRecommendedBy(event.target.value)}
                placeholder="Your name"
                aria-label="Your name"
                className="h-10 rounded-xl border border-gray-200 bg-white px-3.5 text-xs text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-50"
              />
            </div>
          </div>

          {/* Optional image upload */}
          <div>
            <span className="mb-1.5 block text-xs font-semibold text-gray-700">
              Photo <span className="font-normal text-gray-400">(optional, max 3 MB)</span>
            </span>

            <input
              ref={fileInputRef}
              id="repair-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="sr-only"
            />

            {imageUrl ? (
              <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
                <img
                  src={imageUrl}
                  alt="Preview of uploaded repair photo"
                  className="h-48 w-full object-cover"
                />
                <div className="flex items-center justify-between gap-2 border-t border-gray-200 bg-white px-3.5 py-2">
                  <span className="truncate text-xs font-medium text-gray-600">
                    {imageName}
                  </span>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="inline-flex h-7 shrink-0 items-center gap-1 rounded-lg bg-gray-100 px-2.5 text-xs font-medium text-gray-700 transition hover:bg-gray-200"
                  >
                    <CloseIcon className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ) : (
              <label
                htmlFor="repair-image"
                className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-4 py-6 text-center transition hover:border-brand-400 hover:bg-brand-50/40"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-600 shadow-xs ring-1 ring-inset ring-gray-200">
                  <ImageIcon className="h-5 w-5" />
                </span>
                <span className="mt-2.5 text-xs font-semibold text-gray-700">
                  Tap to upload a shop or repair photo
                </span>
                <span className="mt-0.5 text-[11px] text-gray-400">
                  PNG, JPG, or WebP up to 3 MB
                </span>
              </label>
            )}

            {errors.image && (
              <p
                role="alert"
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircleIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.image}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <button
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700 sm:w-auto"
            >
              {isEditing ? (
                <PencilIcon className="h-4 w-4" />
              ) : (
                <PlusIcon className="h-4 w-4" />
              )}
              <span>{isEditing ? 'Save changes' : 'Submit recommendation'}</span>
            </button>

            {isEditing && onCancelEdit && (
              <button
                type="button"
                onClick={onCancelEdit}
                className="inline-flex h-12 w-full items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 sm:w-auto"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
