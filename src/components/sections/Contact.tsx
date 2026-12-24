import { useState } from 'react';
import type { ChangeEvent, FormEvent, ReactNode } from 'react';
import { FiCheck, FiCopy, FiGithub, FiLinkedin, FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import { Button, Card, Input, Section, Textarea } from '@/components/ui';
import { SITE } from '@/constants/site';

interface ContactRowProps {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  action?: ReactNode;
}

/** One row of the contact-info card: icon, label/value, optional link or action button. */
function ContactRow({ icon, label, value, href, action }: ContactRowProps) {
  const content = (
    <>
      <span
        className="bg-accent-light text-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
        aria-hidden="true"
      >
        {icon}
      </span>
      <span className="flex min-w-0 flex-col text-left wrap-anywhere">
        <span className="text-muted text-xs">{label}</span>
        <span className="text-heading text-xs font-medium sm:text-sm">{value}</span>
      </span>
    </>
  );

  return (
    <div className="border-border flex items-center justify-between gap-3 border-b py-4 last:border-b-0">
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-w-0 flex-1 items-center gap-3"
        >
          {content}
        </a>
      ) : (
        <div className="flex min-w-0 flex-1 items-center gap-3">{content}</div>
      )}
      {action}
    </div>
  );
}

type ContactFormState = { name: string; email: string; message: string };

const INITIAL_FORM: ContactFormState = { name: '', email: '', message: '' };

const shortUrl = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, '');

/**
 * No backend behind this form — submitting it opens the visitor's email
 * client with the message pre-filled via a mailto: link, and says so
 * plainly rather than pretending to be a live form that silently does
 * nothing. Email/GitHub/LinkedIn/Location sit alongside it as the direct
 * route for anyone who'd rather skip the form entirely.
 */
export function Contact() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [copied, setCopied] = useState(false);

  const handleChange =
    (field: keyof ContactFormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || 'a visitor'}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable (older browser, insecure context) —
      // the email is still visible as plain text, so fail silently.
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something meaningful."
      description="Open to software engineering internships. The form opens a draft in your email app."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-heading flex flex-col gap-2 text-sm font-medium">
              Name
              <Input
                required
                name="name"
                value={form.name}
                onChange={handleChange('name')}
                placeholder="Your name"
                autoComplete="name"
              />
            </label>
            <label className="text-heading flex flex-col gap-2 text-sm font-medium">
              Email
              <Input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange('email')}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </label>
          </div>

          <label className="text-heading flex flex-col gap-2 text-sm font-medium">
            Message
            <Textarea
              required
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange('message')}
              placeholder="What's on your mind?"
            />
          </label>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            icon={<FiSend />}
            className="self-start"
          >
            Send Message
          </Button>

          <p className="text-muted text-xs">
            Opens your email client with this pre-filled — nothing is sent from this page directly.
          </p>
        </form>

        <Card padding="none" className="self-start px-4 sm:px-6">
          <ContactRow
            icon={<FiMail aria-hidden="true" />}
            label="Email"
            value={SITE.email}
            action={
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="text-body hover:text-accent flex h-9 w-9 shrink-0 items-center justify-center rounded-(--radius-sm) transition-colors duration-150"
              >
                {copied ? (
                  <FiCheck className="text-accent" aria-hidden="true" />
                ) : (
                  <FiCopy aria-hidden="true" />
                )}
              </button>
            }
          />
          <ContactRow
            icon={<FiGithub aria-hidden="true" />}
            label="GitHub"
            value={shortUrl(SITE.githubUrl)}
            href={SITE.githubUrl}
          />
          <ContactRow
            icon={<FiLinkedin aria-hidden="true" />}
            label="LinkedIn"
            value={shortUrl(SITE.linkedinUrl)}
            href={SITE.linkedinUrl}
          />
          <ContactRow
            icon={<FiMapPin aria-hidden="true" />}
            label="Location"
            value={SITE.location}
          />
        </Card>
      </div>
    </Section>
  );
}
