// Modèles d'e-mails : texte simple du back office -> HTML pour Supabase. Sans effet de bord (testable seul).
const env = (k: string) => (process.env[k] ?? '').trim();
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

type Brand = { name?: string; colors?: { violet?: string; night?: string } };
export function brand(): { name: string; accent: string } {
  let b: Brand = {};
  try { b = JSON.parse(env('BRAND') || '{}'); } catch {}
  const hex = (v: unknown, d: string) => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : d);
  return { name: (b.name || 'TITRE').slice(0, 40), accent: hex(b.colors?.violet, '#7B5CFF') };
}

/** Texte simple du back office -> HTML : {lien} devient un bouton, {nom} le nom de l'app, {email} l'adresse du lecteur. */
export function toTemplate(body: string, button: string, b = brand()): string {
  const fill = (s: string) => s.replaceAll('{nom}', esc(b.name)).replaceAll('{email}', '{{ .Email }}');
  if (/<[a-z]/i.test(body)) return fill(body).replaceAll('{lien}', '{{ .ConfirmationURL }}');
  const btn = `<p><a href="{{ .ConfirmationURL }}" style="display:inline-block;background:${b.accent};color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:600">${esc(button)}</a></p>`;
  const paras = esc(body).split(/\n{2,}/).map((p) => (p.trim() === '{lien}' ? btn : `<p>${fill(p).replaceAll('{lien}', '<a href="{{ .ConfirmationURL }}">{{ .ConfirmationURL }}</a>').replace(/\n/g, '<br>')}</p>`));
  if (!body.includes('{lien}')) paras.push(btn);
  return `<div style="font-family:Helvetica,Arial,sans-serif;font-size:16px;line-height:1.5;color:#1a1530;max-width:520px">${paras.join('')}</div>`;
}


/** Modèles en français utilisés tant que rien n'est réglé dans le back office (mêmes textes que MAIL_DEF dans admin/src/Brand.tsx). */
export const MAIL_DEFAULTS = {
  MAIL_CONFIRM_SUBJECT: 'Bienvenue sur {nom} : activez votre compte',
  MAIL_CONFIRM_BODY: 'Bonjour,\n\nMerci de rejoindre {nom}. Touchez le bouton ci-dessous pour activer votre compte.\n\n{lien}\n\nSi vous n’êtes pas à l’origine de cette inscription, ignorez ce message.',
  MAIL_RESET_SUBJECT: '{nom} : choisir un nouveau mot de passe',
  MAIL_RESET_BODY: 'Bonjour,\n\nVous avez demandé à changer votre mot de passe {nom}. Touchez le bouton ci-dessous pour en choisir un nouveau.\n\n{lien}\n\nSi vous n’avez rien demandé, ignorez ce message : votre mot de passe reste le même.',
};

/** Adresses où les liens des e-mails ont le droit de ramener : l'app web et le back office (GitHub Pages). */
export function linkUrls(pages: string): string[] {
  if (!/^https:\/\//.test(pages)) return [];
  const base = pages.endsWith('/') ? pages : pages + '/';
  return [base, `${base}**`, `${base}admin/`, `${base}admin/**`];
}


/**
 * Newsletter : texte simple du back office -> HTML et texte brut. {nom} = nom de l'app, {titres} = les titres du jour,
 * {lien} = bouton vers l'app. Un lien de désabonnement est toujours ajouté en bas (obligatoire).
 */
export function newsletter(body: string, titles: string[], app: string, unsub: string, b = brand()) {
  const button = (u: string) => `<p><a href="${esc(u)}" style="display:inline-block;background:${b.accent};color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:600">Lire sur ${esc(b.name)}</a></p>`;
  const list = titles.length ? `<ul>${titles.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '';
  const fill = (s: string) => s.replaceAll('{nom}', esc(b.name)).replaceAll('{titres}', list).replaceAll('{lien}', app ? button(app) : '');
  const html = /<[a-z]/i.test(body) ? fill(body)
    : esc(body).split(/\n{2,}/).map((p) => (['{titres}', '{lien}'].includes(p.trim()) ? fill(p.trim()) : `<p>${fill(p).replace(/\n/g, '<br>')}</p>`)).join('');
  const foot = `<p style="font-size:13px;color:#77708a;margin-top:32px">Vous recevez cet e-mail car vous êtes abonné à la newsletter ${esc(b.name)}. <a href="${esc(unsub)}" style="color:#77708a">Se désabonner</a></p>`;
  const text = body.replace(/<[^>]+>/g, '').replaceAll('{nom}', b.name).replaceAll('{titres}', titles.map((t) => `• ${t}`).join('\n')).replaceAll('{lien}', app)
    + `\n\n—\nSe désabonner : ${unsub}`;
  return { html: `<div style="font-family:Helvetica,Arial,sans-serif;font-size:16px;line-height:1.5;color:#1a1530;max-width:560px">${html}${foot}</div>`, text };
}
