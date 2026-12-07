import { useState } from 'react';
import { CONTACT, HOME } from '../content.js';
import { T, type Lang } from './ui';

export function QuoteForm({ lang }: { lang: Lang }) {
  const ar = lang === 'ar';
  const f = HOME.quote.fields;
  const [form, setForm] = useState({ name: '', company: '', phone: '', note: '' });
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      ar ? 'طلب عرض سعر — إيرونيكس' : 'Quote request — AIRONIX',
      `${T(f.name, lang)}: ${form.name}`,
      `${T(f.company, lang)}: ${form.company}`,
      `${T(f.phone, lang)}: ${form.phone}`,
      `${T(f.note, lang)}: ${form.note}`,
      ar ? 'هرفق الرسومات وجدول الكميات هنا في المحادثة.' : 'I can attach the drawings and BOQ in this chat.',
    ];
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    setSent(true);
  };

  const field =
    'w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-[15px] text-white placeholder:text-white/40 outline-none transition-colors focus:border-white/70 focus:bg-white/15';

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/15 md:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[12px] text-white/60">{T(f.name, lang)}</span>
          <input className={field} value={form.name} onChange={set('name')} required autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-[12px] text-white/60">{T(f.company, lang)}</span>
          <input className={field} value={form.company} onChange={set('company')} autoComplete="organization" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-[12px] text-white/60">{T(f.phone, lang)}</span>
          <input className={field} value={form.phone} onChange={set('phone')} required inputMode="tel" autoComplete="tel" dir="ltr" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-[12px] text-white/60">{T(f.note, lang)}</span>
          <textarea className={`${field} min-h-[104px] resize-y`} required value={form.note} onChange={set('note')} />
        </label>
      </div>
      <button type="submit" className="btn mt-6 w-full bg-accent text-white hover:bg-[#b9502a] sm:w-auto">
        {ar ? 'كمّل الطلب على واتساب' : 'Continue on WhatsApp'}
      </button>
      <p className="mt-3 text-[12px] text-white/60" role="status">
        {sent && (ar ? 'اضغط إرسال في واتساب لتأكيد طلبك. تقدر ترفق الرسومات وجدول الكميات في المحادثة.' : 'Press Send in WhatsApp to confirm your enquiry. You can attach drawings and the BOQ in the chat.')}
      </p>
    </form>
  );
}
