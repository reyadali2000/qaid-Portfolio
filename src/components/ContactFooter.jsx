import { useState } from 'react';
import { ArrowUp, Check, CheckCircle2, Copy, Github, Heart, Mail, MessageCircle, Phone } from 'lucide-react';
import { MARQUEE_ITEMS, PROFILE } from '../data/portfolio';
import Magnetic from './Magnetic';

export default function ContactFooter({ lang, t }) {
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [dispatched, setDispatched] = useState(false);

  const activeTopic = t.contact.topics[selectedTopicIdx] || t.contact.topics[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const buildMessageBody = () => {
    const lines = [
      `[${activeTopic}]`,
      name ? `Name: ${name}` : '',
      email ? `Email: ${email}` : '',
      subject ? `Subject: ${subject}` : '',
      message ? `\n${message}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const validateFields = () => {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !emailOk || !message.trim()) {
      setErrorMsg(t.contact.validationError);
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const buildWhatsappUrl = () => {
    const text = encodeURIComponent(
      buildMessageBody() || `Hi! I'd like to discuss a ${activeTopic.toLowerCase()}.`
    );
    return `https://wa.me/${PROFILE.whatsappNumber}?text=${text}`;
  };

  const buildMailtoUrl = () => {
    const mailSubj = encodeURIComponent(subject || `[${activeTopic}] Portfolio Inquiry`);
    const mailBody = encodeURIComponent(buildMessageBody());
    return `mailto:${PROFILE.email}?subject=${mailSubj}&body=${mailBody}`;
  };

  const handleWhatsappSubmit = (e) => {
    e.preventDefault();
    if (!validateFields()) return;
    setDispatched(true);
    window.open(buildWhatsappUrl(), '_blank', 'noopener,noreferrer');
  };

  const handleMailtoClick = (e) => {
    if (!validateFields()) {
      e.preventDefault();
      return;
    }
    setDispatched(true);
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildMessageBody());
      setBriefCopied(true);
      setTimeout(() => setBriefCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const fullName = lang === 'ar' ? PROFILE.fullNameAr : PROFILE.fullNameEn;

  return (
    <footer
      id="contact"
      className="relative z-20 scroll-mt-20 overflow-hidden border-t border-[#f5f5f5]/10 bg-[#080808] pt-16 pb-10"
    >
      {/* Top Tilted Tech Marquee Tape */}
      <div
        dir="ltr"
        aria-hidden="true"
        className="relative -mx-6 mb-14 -rotate-[1.4deg] overflow-hidden border-y border-[#f5f5f5]/10 bg-[#111111]/85 py-3 backdrop-blur-sm"
      >
        <div className="animate-marquee flex items-center gap-6 whitespace-nowrap font-[family-name:var(--font-code)] text-[11px] font-semibold tracking-[0.22em] text-[#8a8a8a] uppercase">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-6">
              <span>{item}</span>
              <span className="text-[#38bdf8]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Massive Faint Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-14 flex justify-center overflow-hidden select-none"
      >
        <span className="font-[family-name:var(--font-display)] text-[22vw] leading-none font-black tracking-tighter text-[#f5f5f5]/[0.03] uppercase">
          {PROFILE.watermark}
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-[family-name:var(--font-code)] text-[11px] tracking-[0.26em] text-[#8a8a8a] uppercase">
            {t.contact.eyebrow}
          </p>

          <h2 className="h-display mt-4 text-4xl font-black tracking-tight text-[#f5f5f5] uppercase sm:text-6xl">
            {t.contact.title}
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#8a8a8a]">
            {t.contact.subtitle}
          </p>

          {/* Quick Action Pills */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Magnetic strength={0.2}>
              <a
                href={`https://wa.me/${PROFILE.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#38bdf8] px-5 py-2.5 text-xs font-semibold text-[#080808] transition-transform hover:scale-[1.04]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{t.contact.whatsappBtn}</span>
              </a>
            </Magnetic>

            <a
              href={`tel:${PROFILE.phoneDisplay}`}
              dir="ltr"
              className="inline-flex items-center gap-2 rounded-full border border-[#f5f5f5]/15 bg-[#111111]/80 px-5 py-2.5 font-[family-name:var(--font-code)] text-xs font-medium text-[#f5f5f5] transition-colors hover:border-[#38bdf8]/55 hover:text-[#38bdf8]"
            >
              <Phone className="h-3.5 w-3.5 text-[#38bdf8]" />
              <span>{PROFILE.phoneDisplay}</span>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#f5f5f5]/15 bg-[#111111]/80 px-5 py-2.5 text-xs font-medium text-[#f5f5f5] transition-colors hover:border-[#f5f5f5]/40"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{t.contact.emailBtn}</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#f5f5f5]/15 bg-[#111111]/80 px-5 py-2.5 text-xs font-medium text-[#f5f5f5] transition-colors hover:border-[#38bdf8]/55 hover:text-[#38bdf8]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f5f5f5]/12 bg-[#111111]/60 px-4 py-2.5 font-[family-name:var(--font-code)] text-xs text-[#8a8a8a] transition-colors hover:border-[#38bdf8]/50 hover:text-[#f5f5f5]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#38bdf8]" />
                  <span className="text-[#38bdf8]">{t.contact.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Contact Form Card */}
        <form
          noValidate
          onSubmit={handleWhatsappSubmit}
          className="mx-auto mt-10 max-w-2xl rounded-2xl border border-[#f5f5f5]/10 bg-[#111111]/65 p-6 backdrop-blur-md sm:p-8"
        >
          {/* Topic Selector */}
          <div>
            <p className="font-[family-name:var(--font-code)] text-[10px] tracking-[0.24em] text-[#8a8a8a] uppercase">
              {t.contact.topicLabel}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {t.contact.topics.map((topic, idx) => {
                const active = selectedTopicIdx === idx;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopicIdx(idx)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? 'border-[#38bdf8] bg-[#38bdf8] font-semibold text-[#080808]'
                        : 'border-[#f5f5f5]/12 bg-[#080808]/60 text-[#8a8a8a] hover:border-[#f5f5f5]/35 hover:text-[#f5f5f5]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Name & Email Row */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-medium text-[#f5f5f5]/80"
              >
                {t.contact.nameLabel} <span className="text-[#38bdf8]">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.contact.namePlaceholder}
                className="w-full rounded-xl border border-[#f5f5f5]/10 bg-[#080808] px-3.5 py-2.5 text-sm text-[#f5f5f5] placeholder-[#8a8a8a]/55 outline-none transition-colors focus:border-[#38bdf8]/60"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs font-medium text-[#f5f5f5]/80"
              >
                {t.contact.emailLabel} <span className="text-[#38bdf8]">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.contact.emailPlaceholder}
                className="w-full rounded-xl border border-[#f5f5f5]/10 bg-[#080808] px-3.5 py-2.5 text-sm text-[#f5f5f5] placeholder-[#8a8a8a]/55 outline-none transition-colors focus:border-[#38bdf8]/60"
              />
            </div>
          </div>

          {/* Subject */}
          <div className="mt-4">
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block text-xs font-medium text-[#f5f5f5]/80"
            >
              {t.contact.subjectLabel}
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={t.contact.subjectPlaceholder}
              className="w-full rounded-xl border border-[#f5f5f5]/10 bg-[#080808] px-3.5 py-2.5 text-sm text-[#f5f5f5] placeholder-[#8a8a8a]/55 outline-none transition-colors focus:border-[#38bdf8]/60"
            />
          </div>

          {/* Message */}
          <div className="mt-4">
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-medium text-[#f5f5f5]/80"
            >
              {t.contact.messageLabel} <span className="text-[#38bdf8]">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.contact.messagePlaceholder}
              className="w-full resize-y rounded-xl border border-[#f5f5f5]/10 bg-[#080808] px-3.5 py-2.5 text-sm text-[#f5f5f5] placeholder-[#8a8a8a]/55 outline-none transition-colors focus:border-[#38bdf8]/60"
            />
          </div>

          {/* Validation Error */}
          {errorMsg && (
            <p role="alert" className="mt-4 text-xs font-medium text-[#fca5a5]">
              {errorMsg}
            </p>
          )}

          {/* Real Dispatch Confirmation Banner */}
          {dispatched && !errorMsg && (
            <div
              role="status"
              className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#38bdf8]/45 bg-[#38bdf8]/10 px-4 py-3 text-xs"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
                <div>
                  <div className="font-semibold text-[#f5f5f5]">{t.contact.sentBannerTitle}</div>
                  <div className="mt-0.5 text-[#8a8a8a]">{t.contact.sentBannerDesc}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#38bdf8]/50 bg-[#080808] px-3 py-1.5 text-[11px] font-medium text-[#38bdf8]"
              >
                {briefCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{briefCopied ? t.contact.briefCopied : t.contact.copyBrief}</span>
              </button>
            </div>
          )}

          {/* Submit Row */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Magnetic strength={0.2}>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#38bdf8] px-6 py-3 text-xs font-semibold text-[#080808] transition-transform hover:scale-[1.03]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{t.contact.submitWhatsapp}</span>
              </button>
            </Magnetic>

            <span className="text-xs text-[#8a8a8a]">
              {t.contact.orText}{' '}
              <a
                href={buildMailtoUrl()}
                onClick={handleMailtoClick}
                className="font-semibold text-[#f5f5f5] underline underline-offset-4 transition-colors hover:text-[#38bdf8]"
              >
                {t.contact.mailAppLink}
              </a>
            </span>
          </div>
        </form>

        {/* Bottom Legal Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#f5f5f5]/10 pt-8 sm:flex-row">
          <p className="font-[family-name:var(--font-code)] text-[10px] tracking-[0.2em] text-[#8a8a8a] uppercase">
            © {PROFILE.year} {fullName}
          </p>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f5f5f5]/12 bg-[#111111]/80 px-4 py-1.5 font-[family-name:var(--font-code)] text-[11px] tracking-[0.15em] text-[#f5f5f5] uppercase">
              <Heart className="h-3 w-3 fill-[#38bdf8] text-[#38bdf8]" />
              <span>{fullName}</span>
            </span>

            <button
              type="button"
              aria-label={t.contact.backToTop}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f5f5f5]/12 bg-[#111111]/80 text-[#8a8a8a] transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp FAB */}
      <a
        href={`https://wa.me/${PROFILE.whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed start-5 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#38bdf8] text-[#080808] shadow-[0_0_0_6px_rgba(56, 189, 248,0.18),0_10px_28px_rgba(0,0,0,0.6)] transition-transform duration-200 hover:scale-110"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </footer>
  );
}
