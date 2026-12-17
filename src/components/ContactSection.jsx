import { useState } from 'react';
import { CheckCircle2, Github, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/portfolio';
import { InteractiveOrb } from './InteractiveOrb';
import { usePortfolio } from './PortfolioContext';

export function ContactSection() {
  const { locale } = usePortfolio();
  const copy = UI_COPY[locale].contact;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid || !message.trim()) {
      setErrorMsg(copy.validationError);
      return;
    }
    setErrorMsg('');
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || email.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim() || 'Not specified'}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <div className="mb-10 max-w-xl">
        <h2 className="mb-2 text-3xl font-bold text-primary sm:text-4xl">
          {copy.heading}
        </h2>
        <p className="text-sm text-muted-foreground sm:text-base">{copy.subtitle}</p>
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left: Glassmorphic Contact Form */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-md md:p-8">
            {submitted ? (
              <div className="py-6 text-center">
                <div
                  className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full text-primary"
                  style={{ backgroundColor: 'var(--primary-soft)' }}
                >
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground">
                  {copy.sentTitle}
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  {copy.sentBody}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{copy.whatsappAction}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="cursor-pointer rounded-full border border-border bg-muted px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary"
                  >
                    {locale === 'ar' ? 'إرسال رسالة أخرى' : 'Send another message'}
                  </button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-foreground"
                  >
                    {copy.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.namePlaceholder}
                    className="w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-foreground"
                  >
                    {copy.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.emailPlaceholder}
                    className="w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold text-foreground"
                  >
                    {copy.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.messagePlaceholder}
                    className="w-full resize-none rounded-xl border border-border bg-background/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-rose-400">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
                >
                  <span>{copy.submit}</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}

            {/* Direct Contact Info */}
            <div className="mt-6 space-y-2.5 border-t border-border/70 pt-4 text-xs text-muted-foreground">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-foreground">{copy.directLinks}</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-foreground transition-colors hover:text-primary"
                >
                  <Mail className="h-3.5 w-3.5 text-primary" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`tel:${PROFILE.phone}`}
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 font-mono text-foreground transition-colors hover:text-primary"
                >
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  <span>{PROFILE.phoneDisplay}</span>
                </a>
                <div className="flex items-center gap-3">
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-emerald-400 transition-opacity hover:opacity-80"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-foreground transition-colors hover:text-primary"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive Touch & Pointer WebGL Orb */}
        <div className="relative flex min-h-[320px] items-center justify-center lg:col-span-6">
          <InteractiveOrb
            label={
              locale === 'ar'
                ? 'فقاعة تفاعلية ثلاثية الأبعاد تستجيب للمس وتحريك المؤشر'
                : 'Interactive glowing bubble reacting to touch and pointer hover'
            }
            hint={
              locale === 'ar'
                ? 'المس الفقاعة أو مرر المؤشر عليها للتفاعل'
                : 'Touch or hover over the orb to interact'
            }
          />
        </div>
      </div>
    </section>
  );
}
