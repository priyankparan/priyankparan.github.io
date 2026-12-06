import { type FormEvent, type RefObject, useState } from 'react';
import { Check } from 'lucide-react';
import {
  type ContactFormErrors,
  type ContactFormValues,
  hasValidationErrors,
  validateContactForm,
} from '../utils/validation';

interface ContactFormProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  message: '',
};

export function ContactForm({ nameInputRef }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<ContactFormValues | null>(null);

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);

    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setValues(INITIAL_VALUES);
    setErrors({});
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 0);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#E5E4DF] bg-white p-8"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1D4ED8]/10 text-[#1D4ED8]">
            <Check className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-semibold tracking-tight text-[#141413]">
              Message received
            </h3>
            <p className="text-base leading-relaxed text-[#52524E]">
              Thank you, {submitted.name}. Your note from{' '}
              <span className="font-medium text-[#141413]">{submitted.email}</span>{' '}
              has been captured in this session.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#D4D2CA] bg-white px-4 py-2 text-sm font-medium text-[#141413] whitespace-nowrap transition-colors duration-150 hover:bg-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
              >
                Send another message
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#E5E4DF] bg-white p-6 sm:p-8 space-y-6"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-[#141413]"
          >
            Name
          </label>
          <input
            ref={nameInputRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Alex Rivera"
            className={`w-full rounded-lg border bg-[#FAF9F7] px-3.5 py-2.5 text-base text-[#141413] placeholder:text-[#8A8880] transition-colors duration-150 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 ${
              errors.name
                ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                : 'border-[#D9D7D0] focus:border-[#1D4ED8]'
            }`}
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className="text-xs font-medium text-[#B91C1C]">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-[#141413]"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="alex@example.com"
            className={`w-full rounded-lg border bg-[#FAF9F7] px-3.5 py-2.5 text-base text-[#141413] placeholder:text-[#8A8880] transition-colors duration-150 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 ${
              errors.email
                ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                : 'border-[#D9D7D0] focus:border-[#1D4ED8]'
            }`}
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className="text-xs font-medium text-[#B91C1C]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-[#141413]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(e) => handleFieldChange('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Describe what you would like to build next."
          className={`w-full rounded-lg border bg-[#FAF9F7] px-3.5 py-2.5 text-base text-[#141413] placeholder:text-[#8A8880] transition-colors duration-150 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 ${
            errors.message
              ? 'border-[#B91C1C] focus:border-[#B91C1C]'
              : 'border-[#D9D7D0] focus:border-[#1D4ED8]'
          }`}
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className="text-xs font-medium text-[#B91C1C]">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex items-center justify-end">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
        >
          Send Message
        </button>
      </div>
    </form>
  );
}
