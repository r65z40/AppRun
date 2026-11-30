// L'adresse de base change selon l'hébergement web (ex. /AppRun/ sur GitHub Pages).
// AdMob : identifiants d'application donnés par le workflow « App native à essayer » (variables GitHub
// ADMOB_ANDROID_APP_ID / ADMOB_IOS_APP_ID). Sans eux, ceux de test de Google : l'app démarre, aucune vraie pub.
module.exports = ({ config }) => ({
  ...config,
  experiments: { ...config.experiments, baseUrl: process.env.EXPO_BASE_URL || '' },
  plugins: [
    ...config.plugins,
    ['react-native-google-mobile-ads', {
      androidAppId: process.env.ADMOB_ANDROID_APP_ID || 'ca-app-pub-3940256099942544~3347511713',
      iosAppId: process.env.ADMOB_IOS_APP_ID || 'ca-app-pub-3940256099942544~1458002511',
      userTrackingUsageDescription: 'Votre accord permet de vous montrer des publicités plus pertinentes. TITRE reste gratuit grâce à elles.',
    }],
  ],
});
