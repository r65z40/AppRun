// Google AdMob : remplit les emplacements pub quand aucune campagne maison n'est en cours (back office > Publicité).
// Vraie app seulement (build EAS) : dans Expo Go le module natif manque, AdMob reste simplement coupé.
import React, { useState } from 'react';
import { Platform, Text } from 'react-native';
import { RULES } from './brand';

type M = typeof import('react-native-google-mobile-ads');
let m: M | null = null;
let ready = false;
const unit = () => (Platform.OS === 'ios' ? RULES.admob_ios : RULES.admob_android);
export const admobOn = () => ready && !!unit();

/**
 * Demande le consentement avec le message de Google (RGPD en Europe ; sur iPhone, il enchaîne la demande ATT
 * si elle est activée dans AdMob), puis démarre AdMob. Vrai s'il vient de s'allumer.
 */
export async function startAdMob(): Promise<boolean> {
  if (ready || !unit()) return false;
  try {
    m = m ?? (require('react-native-google-mobile-ads') as M);
    if (!(await m.AdsConsent.gatherConsent()).canRequestAds) return false;
    await m.default().initialize();
    return (ready = true);
  } catch {
    return false;
  }
}

/** La pub Google, au format pavé (300 × 250). personalized : le lecteur a accepté le ciblage dans l'app. */
export function AdMobCard({ personalized }: { personalized: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!m || !admobOn()) return null;
  if (failed) return <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15 }}>Pas de publicité pour le moment. Bonne lecture !</Text>;
  const { BannerAd, BannerAdSize } = m;
  return <BannerAd unitId={unit()} size={BannerAdSize.MEDIUM_RECTANGLE} requestOptions={{ requestNonPersonalizedAdsOnly: !personalized }} onAdFailedToLoad={() => setFailed(true)} />;
}
