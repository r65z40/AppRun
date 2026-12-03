import { registerRootComponent } from 'expo';
import * as SplashScreen from 'expo-splash-screen';
import { Alert, Platform } from 'react-native';

import Boot from './Boot';
import { deviceId, rpc } from './src/account';
import './src/prefetch';

// Dans la vraie app, une erreur imprévue ferme l'app d'un coup. On l'affiche plutôt (une fois toutes les 10 s) :
// l'app reste ouverte et la capture du message dit exactement quoi corriger.
const EU = (globalThis as { ErrorUtils?: { getGlobalHandler(): (e: unknown, fatal?: boolean) => void; setGlobalHandler(f: (e: unknown, fatal?: boolean) => void): void } }).ErrorUtils;
if (EU && !__DEV__) {
  let last = 0;
  EU.setGlobalHandler((e) => {
    if (Date.now() - last < 10000) return;
    last = Date.now();
    const err = e as { message?: string; stack?: string };
    // Copie dans le back office (Journal > App), pour corriger sans attendre une capture.
    // L'identifiant de l'appareil : seules les erreurs d'appareils déjà connus déclenchent l'alerte e-mail.
    deviceId().then((d) => rpc('app_error', { msg: err?.message ?? String(e), detail: err?.stack ?? null, device: `${Platform.OS} ${Platform.Version}`, d })).catch(() => {});
    Alert.alert('Petit souci', `${err?.message ?? String(e)}\n\n${(err?.stack ?? '').split('\n').slice(0, 4).join('\n')}\n\nFaites une capture de ce message.`);
  });
}

// registerRootComponent calls AppRegistry.registerComponent('main', () => Boot);
// Boot applique la personnalisation du back office, puis charge l'app (App.tsx).
// L'écran de lancement du téléphone (fond + logo) reste affiché jusqu'à ce que l'app soit prête (App.tsx).
SplashScreen.preventAutoHideAsync().catch(() => {});
registerRootComponent(Boot);
