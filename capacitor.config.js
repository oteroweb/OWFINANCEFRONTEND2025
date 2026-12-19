/** @type {import('@capacitor/cli').CapacitorConfig} */
const config = {
  // Debe coincidir con applicationId de Gradle y src-capacitor/capacitor.config.json.
  // Cambiarlo a com.owfinances.app rompería actualizaciones de instalaciones existentes.
  appId: 'com.owfinance.app',
  appName: 'OWFinance',
  webDir: 'dist/capacitor/www',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#1a237e',
      showSpinner: false,
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert'],
    },
  },
}

module.exports = config
