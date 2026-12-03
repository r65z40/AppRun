// Parrainage, dans Mon compte : mon lien d'invitation à partager, mes amis validés, le prochain badge (Ambassadeur),
// et, juste après l'inscription, le code d'un ami à taper. Tout se règle dans le back office (Lecteurs > Parrainage).
// Plus bas : offrir une info à un ami (petit mot + lien vers la version web, lisible sans compte, avec mon code).
import React, { useEffect, useState } from 'react';
import { Platform, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import { C, F, alpha } from './theme';
import { GradButton, SoftButton, st } from './ui';
import { feel } from './feel';
import { claimReferral, currentMe, myReferral, referralLink, rpc, UserError, type Referral } from './account';
import { BRAND, TEXTS } from './brand';
import { loadArticle, remoteConfigured } from './remote';
import type { Article } from './types';

const plural = (n: number, w: string) => `${n} ${w}${n > 1 ? 's' : ''}`;

export function Invite({ onToast }: { onToast: (m: string) => void }) {
  const [r, setR] = useState<Referral | null>(null);
  const [code, setCode] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const load = () => myReferral().then(setR);
  useEffect(() => { load(); }, []);
  if (!r?.enabled || !r.code) return null;

  const link = referralLink(r);
  const message = (r.share_text || '{lien}').replace(/\{lien\}/g, link).replace(/\{code\}/g, r.code);
  const share = () => { feel('light'); sendLink(message, link, onToast); };
  const claim = async () => {
    setErr(null);
    setBusy(true);
    try { const who = await claimReferral(code); feel('success', 'ding'); onToast(`C’est noté : ${who} vous a invité.`); setCode(''); load(); }
    catch (e) { setErr(e instanceof UserError ? e.message : 'Une erreur est survenue. Réessayez.'); feel('select', 'thud'); }
    finally { setBusy(false); }
  };
  const n = r.confirmed ?? 0;
  const next = r.next_badge;
  const gift = r.referrer_days ? ` Chaque ami qui lit vraiment vous offre ${plural(r.referrer_days, 'jour')} de Premium${r.referee_days ? `, et à lui ${plural(r.referee_days, 'jour')}` : ''}.` : '';

  return (
    <View style={{ gap: 12 }}>
      <Text style={[st.label, { marginTop: 6 }]}>Inviter des amis</Text>
      <View style={s.card}>
        <Text style={s.p}>Faites découvrir l’app à vos proches avec votre lien.{gift}</Text>
        <View style={s.codeRow}>
          <Text style={s.codeLbl}>Votre code</Text>
          <Text style={s.code} selectable>{r.code}</Text>
        </View>
        <GradButton label="Partager mon lien" onPress={share} />
        <View style={s.stats}>
          <Stat n={n} label={n > 1 ? 'amis validés' : 'ami validé'} />
          <Stat n={r.pending ?? 0} label="en route" />
          {r.days_earned ? <Stat n={r.days_earned} label="jours gagnés" /> : null}
        </View>
        {next ? (
          <View style={{ gap: 6 }}>
            <Text style={s.small}>
              <Text style={{ color: next.color, fontFamily: F.semi }}>{next.icon} {next.label}</Text> : encore {plural(Math.max(next.threshold - n, 1), 'ami')}
            </Text>
            <View style={s.bar}><View style={[s.fill, { width: `${Math.min(100, (100 * n) / Math.max(next.threshold, 1))}%`, backgroundColor: next.color }]} /></View>
          </View>
        ) : null}
        {r.pending ? <Text style={s.small}>Un ami compte dès qu’il a lu {plural(r.confirm_reads ?? 5, 'info')}.</Text> : null}
      </View>
      {r.referred_by ? <Text style={s.small}>Invité par {r.referred_by}.</Text> : r.can_claim ? (
        <View style={{ gap: 8 }}>
          <Text style={s.p}>Un ami vous a invité ? Saisissez son code.</Text>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TextInput value={code} onChangeText={(v) => setCode(v.toUpperCase())} style={[s.input, { flex: 1 }]} autoCapitalize="characters" autoCorrect={false}
              maxLength={12} placeholder="Code" placeholderTextColor={C.text3} accessibilityLabel="Code de parrainage" onSubmitEditing={claim} />
            <SoftButton label="Valider" onPress={() => { if (code.trim().length >= 4 && !busy) claim(); }} style={{ height: 50, borderRadius: 15 }} />
          </View>
          {err ? <Text style={s.err}>{err}</Text> : null}
        </View>
      ) : null}
    </View>
  );
}

/** Menu de partage du téléphone ; sur ordinateur sans partage, le message est copié. */
async function sendLink(message: string, link: string, onToast: (m: string) => void) {
  try {
    if (Platform.OS === 'web' && !(globalThis.navigator as Navigator | undefined)?.share) throw new Error('pas de partage');
    await Share.share(Platform.OS === 'ios' ? { message: message.replace(link, '').trim(), url: link } : { message });
  } catch {
    try { await globalThis.navigator?.clipboard?.writeText(message); onToast('Message et lien copiés : collez-les à vos amis.'); }
    catch { onToast(`Votre lien : ${link}`); }
  }
}

/* ---------- Offrir une info à un ami ---------- */
export type Gift = { id: string; mot: string; de: string };
const fill = (t: string, v: Record<string, string>) => t.replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m);

/** Sous l'info : un petit mot (facultatif), puis le lien part. Jamais pour un sujet sensible. */
export function GiftRow({ a, onToast, onSent }: { a: Article; onToast: (m: string) => void; onSent: () => void }) {
  const [open, setOpen] = useState(false);
  const [mot, setMot] = useState('');
  if (a.sensitive || !remoteConfigured) return null;
  const send = async () => {
    feel('light');
    const me = currentMe();
    const r = me ? await myReferral() : null;
    const base = (process.env.EXPO_PUBLIC_WEB_URL || (Platform.OS === 'web' && typeof location !== 'undefined' ? location.origin + location.pathname : '')).replace(/\/?$/, '/');
    // Le petit mot est gardé par la base (le lien ne porte qu'un numéro) : personne ne peut en fabriquer un faux.
    let gid: string | null = null;
    try { gid = await rpc<string>('create_gift', { aid: a.id, mot: mot.trim() }); } catch (e) {
      if (mot.trim()) return onToast(e instanceof UserError ? e.message : 'Envoi impossible pour le moment');
    }
    const q = { offre: gid ?? a.id, parrain: r?.enabled ? r.code ?? '' : '' };
    const link = base + '?' + Object.entries(q).filter(([, v]) => v).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
    const message = [mot.trim(), fill(TEXTS.gift_share, { nom: BRAND.name, lien: link })].filter(Boolean).join('\n\n');
    await sendLink(message, link, onToast);
    onSent();
    setOpen(false); setMot('');
  };
  return (
    <View style={{ gap: 10, marginBottom: 26 }}>
      {open ? (
        <>
          <TextInput value={mot} onChangeText={setMot} style={[s.input, s.mot]} maxLength={MOT_MAX} multiline placeholder="Un petit mot (facultatif)"
            placeholderTextColor={C.text3} accessibilityLabel="Petit mot pour votre ami" />
          <GradButton label="Envoyer" onPress={send} />
        </>
      ) : <SoftButton label={`🎁 ${TEXTS.gift_button}`} onPress={() => { feel('light'); setOpen(true); }} />}
    </View>
  );
}
const MOT_MAX = 200;

/** Lien d'une info offerte (version web, …?offre=ID), lu une fois à l'ouverture puis retiré de l'adresse. */
export function takeGift(): string | null {
  if (Platform.OS !== 'web' || typeof location === 'undefined') return null;
  const u = new globalThis.URL(location.href);
  const id = u.searchParams.get('offre') ?? '';
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  ['offre', 'mot', 'de'].forEach((k) => u.searchParams.delete(k)); // mot et de : anciens liens, plus lus
  history.replaceState(null, '', u.toString());
  return id;
}

/** L'info offerte et le mot de l'ami, lus dans la base. Un ancien lien (numéro de l'info) ouvre l'info sans mot. */
export async function openGift(id: string): Promise<{ g: Gift; a: Article } | null> {
  const r = await rpc<{ article_id: string; mot: string; de: string } | null>('gift', { gid: id }).catch(() => null);
  const a = await loadArticle(r?.article_id ?? id);
  return a ? { g: { id: a.id, mot: r?.mot ?? '', de: r?.de ?? '' }, a } : null;
}

/** En tête de l'info offerte : qui l'offre et son petit mot. */
export function GiftNote({ g }: { g: Gift }) {
  return (
    <View style={[s.card, { marginBottom: 26, gap: 8 }]}>
      <Text style={s.codeLbl}>🎁 {fill(TEXTS.gift_from, { pseudo: g.de || 'Un ami' })}</Text>
      {g.mot ? <Text style={s.p}>« {g.mot} »</Text> : null}
    </View>
  );
}

/** Sous l'info offerte : l'invitation à découvrir l'app (le code du parrain est déjà gardé). */
export function GiftCta({ onGo }: { onGo: () => void }) {
  return (
    <View style={[s.card, { marginBottom: 26 }]}>
      <Text style={s.p}>{TEXTS.gift_cta_text}</Text>
      <GradButton label={fill(TEXTS.gift_cta, { nom: BRAND.name })} onPress={onGo} />
    </View>
  );
}

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <View style={{ flex: 1 }}>
      <Text style={s.statN}>{n.toLocaleString('fr-FR')}</Text>
      <Text style={s.small}>{label}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  card: { borderRadius: 18, backgroundColor: C.surface, padding: 16, gap: 14 },
  p: { color: C.text2, fontFamily: F.regular, fontSize: 15, lineHeight: 22 },
  small: { color: C.text3, fontFamily: F.regular, fontSize: 13, lineHeight: 18 },
  codeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: 14, borderWidth: 1, borderStyle: 'dashed', borderColor: alpha(C.violet, 0.7), paddingHorizontal: 14, paddingVertical: 10 },
  codeLbl: { color: C.text3, fontFamily: F.regular, fontSize: 13 },
  code: { color: '#fff', fontFamily: F.black, fontSize: 22, letterSpacing: 4 },
  stats: { flexDirection: 'row', gap: 12 },
  statN: { color: '#fff', fontFamily: F.black, fontSize: 22 },
  bar: { height: 6, borderRadius: 3, backgroundColor: C.surface2, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
  input: { height: 50, borderRadius: 15, borderWidth: 1, borderColor: C.line, backgroundColor: C.surface, color: '#fff', fontFamily: F.semi, fontSize: 16, letterSpacing: 2, paddingHorizontal: 14 },
  mot: { height: 90, letterSpacing: 0, fontFamily: F.regular, fontSize: 15, paddingTop: 12, textAlignVertical: 'top' },
  err: { color: C.coral, fontFamily: F.semi, fontSize: 14, lineHeight: 20 },
});
