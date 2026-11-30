import { registerRootComponent } from 'expo';
import * as SplashScreen from 'expo-splash-screen';

import Boot from './Boot';

// registerRootComponent calls AppRegistry.registerComponent('main', () => Boot);
// Boot applique la personnalisation du back office, puis charge l'app (App.tsx).
// L'écran de lancement du téléphone (fond + logo) reste affiché jusqu'à ce que l'app soit prête (App.tsx).
SplashScreen.preventAutoHideAsync().catch(() => {});
registerRootComponent(Boot);
