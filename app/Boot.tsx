// Démarrage : la personnalisation du back office (couleurs, police, nom, textes) est appliquée
// avant d'importer les écrans, parce que leurs styles sont calculés une fois, à l'import.
import React, { useEffect, useState } from 'react';
import { Platform, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { bootBrand } from './src/brand';
import { C } from './src/theme';

// Adresse publique des pages légales (demandée par les stores) : site web ?legal=privacy, terms ou notice.
const Q = Platform.OS === 'web' && typeof location !== 'undefined' ? new URLSearchParams(location.search) : null;
const LEGAL = Q?.get('legal');
// Lien « Se désabonner » des e-mails de la newsletter : ?desabo=… (le lecteur n'a pas besoin de compte).
const DESABO = Q?.get('desabo');

export default function Boot() {
  const [App, setApp] = useState<React.ComponentType | null>(null);
  useEffect(() => {
    bootBrand().finally(() => {
      if (LEGAL === 'privacy' || LEGAL === 'terms' || LEGAL === 'notice') {
        import('./src/Screens').then(({ Legal }) => setApp(() => () => <SafeAreaProvider><Legal page={LEGAL} /></SafeAreaProvider>));
      } else if (DESABO) {
        import('./src/account').then(({ rpc }) => rpc<boolean>('newsletter_unsubscribe', { t: DESABO }).catch(() => false)).then((done) => setApp(() => () => (
          <View style={{ flex: 1, backgroundColor: C.night, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
            <Text style={{ color: C.text, fontSize: 18, textAlign: 'center', maxWidth: 420 }}>{done ? 'C’est fait : vous ne recevrez plus la newsletter.' : 'Ce lien de désabonnement n’est plus valable. Écrivez-nous si vous recevez encore la newsletter.'}</Text>
          </View>
        )));
      } else import('./App').then((m) => setApp(() => m.default));
    });
  }, []);
  return App ? <App /> : <View style={{ flex: 1, backgroundColor: C.night }} />;
}
