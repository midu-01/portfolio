import { useRef, useState, type FormEvent } from 'react'
import { Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'

import type { Profile } from '@/types/portfolio'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/components/ui/toast'
import { Section, SectionHeading } from '@/components/section'
import { FadeIn } from '@/components/fade-in'
import { ContactError, sendMessage } from '@/features/contact/api'
import { resolveSocialLinks } from '@/features/portfolio/social-links'

type Fields = 'name' | 'email' | 'message'
type Values = Record<Fields, string>
type Errors = Partial<Record<Fields, string>>

const EMPTY: Values = { name: '', email: '', message: '' }

/** Client-side mirror of the server's @NotBlank/@Email rules for instant feedback. */
function validate(values: Values): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.message.trim()) errors.message = 'Please enter a message.'
  return errors
}

function ContactForm() {
  const { toast } = useToast()
  const formRef = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)

  const update = (field: Fields) => (value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    // Clear a field's error as soon as the user edits it.
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev))
  }

  // Move focus to the first field flagged invalid (after the error state paints).
  const focusFirstError = () => {
    requestAnimationFrame(() => {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus()
    })
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const clientErrors = validate(values)
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors)
      focusFirstError()
      return
    }

    setSubmitting(true)
    try {
      await sendMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      })
      setValues(EMPTY)
      setErrors({})
      toast({
        variant: 'success',
        title: 'Message sent',
        description: "Thanks for reaching out — I'll get back to you soon.",
      })
    } catch (err) {
      // Surface any server-side field errors inline; toast the summary.
      if (err instanceof ContactError && Object.keys(err.fieldErrors).length) {
        setErrors(err.fieldErrors as Errors)
        focusFirstError()
      }
      toast({
        variant: 'error',
        title: 'Could not send message',
        description:
          err instanceof ContactError
            ? err.message
            : 'Something went wrong. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-5"
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-name">Name</Label>
        <Input
          id="contact-name"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          value={values.name}
          onChange={(e) => update('name')(e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          disabled={submitting}
        />
        {errors.name ? (
          <p id="contact-name-error" className="text-destructive text-sm">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-email">Email</Label>
        <Input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={(e) => update('email')(e.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          disabled={submitting}
        />
        {errors.email ? (
          <p id="contact-email-error" className="text-destructive text-sm">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Tell me about your project or just say hi…"
          value={values.message}
          onChange={(e) => update('message')(e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={
            errors.message ? 'contact-message-error' : undefined
          }
          disabled={submitting}
        />
        {errors.message ? (
          <p id="contact-message-error" className="text-destructive text-sm">
            {errors.message}
          </p>
        ) : null}
      </div>

      <Button type="submit" size="lg" disabled={submitting} className="mt-1">
        {submitting ? (
          <>
            <Loader2 className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send message <Send />
          </>
        )}
      </Button>
    </form>
  )
}

/** Contact detail row (email/phone/location), shown beside the form. */
function ContactDetails({ profile }: { profile: Profile }) {
  const socials = resolveSocialLinks(profile.socialLinks)

  return (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-col gap-4">
        <li className="flex items-start gap-3">
          <Mail className="text-primary mt-0.5 size-5 shrink-0" aria-hidden />
          <div>
            <span className="text-muted-foreground block font-mono text-xs uppercase tracking-wider">
              Email
            </span>
            <span className="mt-0.5 block text-sm font-medium">
              <a
                href={`mailto:${profile.email}`}
                className="hover:text-primary break-all transition-colors"
              >
                {profile.email}
              </a>
            </span>
          </div>
        </li>
        {profile.phone ? (
          <li className="flex items-start gap-3">
            <Phone className="text-primary mt-0.5 size-5 shrink-0" aria-hidden />
            <div>
              <span className="text-muted-foreground block font-mono text-xs uppercase tracking-wider">
                Phone
              </span>
              <span className="mt-0.5 block text-sm font-medium">
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="hover:text-primary transition-colors"
                >
                  {profile.phone}
                </a>
              </span>
            </div>
          </li>
        ) : null}
        {profile.location ? (
          <li className="flex items-start gap-3">
            <MapPin className="text-primary mt-0.5 size-5 shrink-0" aria-hidden />
            <div>
              <span className="text-muted-foreground block font-mono text-xs uppercase tracking-wider">
                Location
              </span>
              <span className="mt-0.5 block text-sm font-medium">
                {profile.location}
              </span>
            </div>
          </li>
        ) : null}
      </ul>

      {socials.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1 border-t pt-5">
          {socials.map(({ key, label, href, Icon }) => (
            <Button
              key={key}
              variant="ghost"
              size="icon"
              asChild
              aria-label={label}
              title={label}
            >
              <a href={href} target="_blank" rel="noreferrer">
                <Icon className="size-[1.15rem]" />
              </a>
            </Button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

/**
 * Contact: a two-column panel — the form on the left, contact details on the
 * right — inside a bordered card. Submissions post to
 * `POST /api/public/messages` with client + server validation and toasts.
 */
export function ContactSection({ profile }: { profile: Profile }) {
  return (
    <Section id="contact" bordered containerSize="wide">
      <div className="bg-card rounded-3xl border p-8 sm:p-12">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          description="Have a role, a project, or a question? Drop me a line."
        />
        <div
          className={cn(
            'mt-10 grid gap-10',
            'lg:grid-cols-[1.4fr_1fr] lg:gap-16'
          )}
        >
          <FadeIn>
            <ContactForm />
          </FadeIn>
          <FadeIn delay={0.1}>
            <ContactDetails profile={profile} />
          </FadeIn>
        </div>
      </div>
    </Section>
  )
}
