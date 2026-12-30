import { useState } from 'react';

export default function ContactForm() {
  const [durum, setDurum] = useState('bos');
  async function gonder(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setDurum('gidiyor');
    try {
      const body = { project_code: import.meta.env.VITE_PROJECT_CODE, ...Object.fromEntries(new FormData(form)) };
      const r = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!r.ok) throw new Error(String(r.status));
      form.reset(); setDurum('gitti');
    } catch { setDurum('hata'); }
  }
  return (
    <form onSubmit={gonder} className="form">
      <label>Adınız<input name="name" required maxLength={120} autoComplete="name" /></label>
      <label>E-posta adresiniz<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      <label className="genis">Ne yapmak istiyorsunuz?<textarea name="message" required rows={4} maxLength={4000} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="tuzak" />
      <button disabled={durum === 'gidiyor'} className="dolu">{durum === 'gidiyor' ? 'Gönderiliyor…' : 'Mesajı gönder'}</button>
      <p role="status">{durum === 'gitti' && 'Mesajınız ulaştı, size e-postayla döneceğim.'}{durum === 'hata' && 'Mesaj gönderilemedi. Biraz sonra yeniden deneyin.'}</p>
    </form>
  );
}
