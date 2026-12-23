// Interface words. Story text lives in data/history.js.
export const T = {
  ar: { title: 'القاهرة عبر الزمن', lead: 'مركب على النيل، وأربعة عشر قرنا تمر على الضفة. تبدأ الرحلة عند خيمة سنة 641، وتنتهي الليلة.'.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]), play: 'ابدأ الرحلة', pause: 'إيقاف', mute: 'إيقاف الصوت', unmute: 'تشغيل الصوت', slider: 'السنة', lang: 'English', langLabel: 'Switch to English', sources: 'المصادر', credits: 'المصادر والصور', close: 'إغلاق', back: 'رجوع', compare: 'قبل وبعد', then: 'قديمًا', now: 'اليوم',
    people: n => `يسكنها حوالي ${n}`, facts: 'الحكاية', images: 'الصور', type: 'الخطوط', wipe: 'اسحب للمقارنة', gathered: 'جمعنا معالم كل عصر على ضفة واحدة من أجل الحكاية، فأماكنها هنا ليست أماكنها الحقيقية.', noGl: 'هذا المتصفح لا يستطيع رسم المشهد. جرّب متصفحًا أحدث.' },
  en: { title: 'Cairo Through Time', lead: 'A boat on the Nile, and fourteen centuries passing on the bank. It sets out from a tent in 641 and arrives tonight.', play: 'Start the journey', pause: 'Pause', mute: 'Sound off', unmute: 'Sound on', slider: 'Year', lang: 'عربي', langLabel: 'حوّل للعربي', sources: 'Sources', credits: 'Sources and pictures', close: 'Close', back: 'Back', compare: 'Then and now', then: 'Then', now: 'Now',
    people: n => `Home to about ${n}`, facts: 'The story', images: 'Pictures', type: 'Typefaces', wipe: 'Drag to compare', gathered: 'The landmarks of each era are gathered on one bank for the story. These are not their real places.', noGl: 'This browser cannot draw the scene. Please try a newer one.' },
};
const AR = '٠١٢٣٤٥٦٧٨٩';
export const digits = (s, lang) => lang === 'ar' ? String(s).replace(/\d/g, d => AR[d]) : String(s);
/** 400000 -> "٤٠٠ ألف نسمة" / "400,000 people" */
export function people(n, lang) {
  if (lang === 'en') return n >= 1e6 ? `${+(n / 1e6).toFixed(1)} million people` : `${n.toLocaleString('en-US')} people`;
  if (n >= 1e6) { const m = +(n / 1e6).toFixed(1); return `${digits(String(m).replace('.', '٫'), 'ar')} مليون نسمة`; }
  const k = Math.round(n / 1000); return `${digits(k, 'ar')} ${k >= 3 && k <= 10 ? 'آلاف' : 'ألف'} نسمة`;
}
/** Arabic text with its western digits turned into Arabic ones. */
export const say = (o, lang) => digits(o?.[lang] ?? '', lang);
