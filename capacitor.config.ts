import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mendora.app',
  appName: 'Mendora',
  webDir: 'dist',
  backgroundColor: '#f9fafb',
  server: {
    androidScheme: 'https',
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#f9fafb',
  },
};

export default config;
