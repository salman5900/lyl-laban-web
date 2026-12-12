import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { buildMailtoUrl, buildWhatsAppUrl } from '@/data/brand';

type InquiryType = 'Store & Order Help' | 'Events & Bulk Catering' | 'Franchise Inquiry';

const INQUIRY_TYPES: InquiryType[] = [
  'Store & Order Help',
  'Events & Bulk Catering',
  'Franchise Inquiry',
];

interface FormValues {
  inquiryType: InquiryType;
  fullName: string;
  phone: string;
  city: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function validateInquiry(draft: FormValues): FormErrors {
  const next: FormErrors = {};
  if (!draft.fullName.trim()) {
    next.fullName = 'Please enter your full name.';
  }
  const cleanDigits = draft.phone.replace(/\D/g, '');
  if (cleanDigits.length < 10) {
    next.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
  }
  if (!draft.message.trim() || draft.message.trim().length < 8) {
    next.message = 'Share a few details about your order, event date, or inquiry.';
  }
  return next;
}

function InquirySuccessState({
  fullName,
  inquiryType,
  composedMessage,
  whatsappHandoffUrl,
  emailHandoffUrl,
  onReset,
}: {
  fullName: string;
  inquiryType: InquiryType;
  composedMessage: string;
  whatsappHandoffUrl: string;
  emailHandoffUrl: string;
  onReset: () => void;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mt-6 rounded-[1.25rem] border border-[#15803D]/35 bg-[#F7F8E9] p-6 space-y-4"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2 className="h-6 w-6 text-[#15803D] shrink-0 mt-0.5" />
        <div>
          <h3 className="font-display-anton text-2xl text-[#351C14]">
            HANDOFF READY FOR {fullName.toUpperCase()}
          </h3>
          <p className="mt-1 text-sm text-[#5F4336]">
            Choose WhatsApp or Email below to send your pre-filled {inquiryType} directly to the Lyl Laban team.
          </p>
        </div>
      </div>

      <pre className="whitespace-pre-wrap rounded-xl bg-[#F5F2E6] border border-[#351C14]/12 p-4 text-xs text-[#351C14] font-sans leading-relaxed">
        {composedMessage}
      </pre>

      <div className="flex flex-wrap gap-3 pt-1">
        <a
          href={whatsappHandoffUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex items-center gap-2 rounded-full bg-[#1866B7] px-6 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#F7F8E9]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Open in WhatsApp</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>

        <a
          href={emailHandoffUrl}
          className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex items-center gap-2 rounded-full border border-[#351C14]/25 bg-[#F7F8E9] px-6 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#351C14] hover:border-[#351C14]"
        >
          <Mail className="h-4 w-4" />
          <span>Send via Email</span>
        </a>

        <button
          type="button"
          onClick={onReset}
          className="text-xs font-bold uppercase tracking-[0.05em] text-[#0E4785] underline underline-offset-4 px-2 py-2 cursor-pointer"
        >
          Edit Details
        </button>
      </div>
    </div>
  );
}

export function ContactInquiryForm() {
  const [values, setValues] = useState<FormValues>({
    inquiryType: 'Store & Order Help',
    fullName: '',
    phone: '',
    city: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateInquiry(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const composedMessage = [
    `[${values.inquiryType}]`,
    `Name: ${values.fullName.trim()}`,
    `Phone: ${values.phone.trim()}`,
    values.city.trim() ? `City / Area: ${values.city.trim()}` : null,
    `Details: ${values.message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHandoffUrl = buildWhatsAppUrl(composedMessage);
  const emailHandoffUrl = buildMailtoUrl(
    `Lyl Laban — ${values.inquiryType} from ${values.fullName.trim()}`,
    composedMessage
  );

  return (
    <div className="lg:col-span-7 rounded-[1.75rem] border border-[#351C14]/15 bg-[#F5F2E6] p-6 sm:p-8 lg:p-10">
      <h2 className="font-display-anton text-[2rem] sm:text-[2.6rem] leading-[0.9] text-[#351C14]">
        SEND AN INQUIRY
      </h2>
      <p className="mt-2 text-sm text-[#5F4336]">
        Choose your inquiry type below. Submitting validates your details and prepares a ready-to-send WhatsApp or email message—no backend account required.
      </p>

      {submitted ? (
        <InquirySuccessState
          fullName={values.fullName}
          inquiryType={values.inquiryType}
          composedMessage={composedMessage}
          whatsappHandoffUrl={whatsappHandoffUrl}
          emailHandoffUrl={emailHandoffUrl}
          onReset={() => setSubmitted(false)}
        />
      ) : (
        <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
          {Object.keys(errors).length > 0 ? (
            <div
              role="alert"
              className="rounded-xl border border-[#B91C1C]/35 bg-[#FEF2F2] px-4 py-3 text-xs sm:text-sm font-medium text-[#991B1B]"
            >
              Please check the highlighted fields below before continuing.
            </div>
          ) : null}

          <fieldset>
            <legend className="text-xs font-bold tracking-[0.06em] uppercase text-[#351C14] mb-2.5">
              Inquiry Type
            </legend>
            <div className="flex flex-wrap gap-2.5">
              {INQUIRY_TYPES.map((type) => {
                const active = values.inquiryType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setValues((prev) => ({ ...prev, inquiryType: type }))}
                    className={`rounded-full px-4 py-2 text-xs sm:text-[13px] font-bold cursor-pointer ${
                      active
                        ? 'bg-[#1866B7] text-[#F7F8E9]'
                        : 'btn-liquid [--btn-liquid-bg:#1866B7] [--btn-liquid-ink:#F7F8E9] bg-[#F7F8E9] text-[#351C14] border border-[#351C14]/18 hover:border-[#1866B7]'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-bold tracking-[0.05em] uppercase text-[#351C14] mb-1.5"
              >
                Full Name *
              </label>
              <input
                id="contact-name"
                type="text"
                value={values.fullName}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, fullName: e.target.value }));
                  setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
                placeholder="Aarav Nair"
                className="w-full rounded-xl border border-[#351C14]/22 bg-[#F7F8E9] px-4 py-3 text-sm text-[#351C14] placeholder:text-[#5F4336]"
              />
              {errors.fullName ? (
                <p id="contact-name-error" className="mt-1.5 text-xs font-semibold text-[#991B1B]">
                  {errors.fullName}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="block text-xs font-bold tracking-[0.05em] uppercase text-[#351C14] mb-1.5"
              >
                Phone / WhatsApp *
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={values.phone}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, phone: e.target.value }));
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                placeholder="+91 98765 43210"
                className="w-full rounded-xl border border-[#351C14]/22 bg-[#F7F8E9] px-4 py-3 text-sm text-[#351C14] tabular-nums placeholder:text-[#5F4336]"
              />
              {errors.phone ? (
                <p id="contact-phone-error" className="mt-1.5 text-xs font-semibold text-[#991B1B]">
                  {errors.phone}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-city"
              className="block text-xs font-bold tracking-[0.05em] uppercase text-[#351C14] mb-1.5"
            >
              City / Neighbourhood (Optional)
            </label>
            <input
              id="contact-city"
              type="text"
              value={values.city}
              onChange={(e) => setValues((prev) => ({ ...prev, city: e.target.value }))}
              placeholder="Bandra West, Mumbai / Indiranagar, Bengaluru"
              className="w-full rounded-xl border border-[#351C14]/22 bg-[#F7F8E9] px-4 py-3 text-sm text-[#351C14] placeholder:text-[#5F4336]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-bold tracking-[0.05em] uppercase text-[#351C14] mb-1.5"
            >
              Order Items, Event Details or Question *
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={values.message}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, message: e.target.value }));
                setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              placeholder="Looking for 25 chilled Salankatiya Pistachio Lotus cups for Saturday evening..."
              className="w-full rounded-xl border border-[#351C14]/22 bg-[#F7F8E9] px-4 py-3 text-sm text-[#351C14] placeholder:text-[#5F4336]"
            />
            {errors.message ? (
              <p id="contact-message-error" className="mt-1.5 text-xs font-semibold text-[#991B1B]">
                {errors.message}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            className="btn-liquid [--btn-liquid-bg:#1866B7] [--btn-liquid-ink:#F7F8E9] inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#351C14] px-8 py-3.5 text-xs sm:text-sm font-bold tracking-[0.05em] uppercase text-[#F7F8E9] cursor-pointer"
          >
            <span>Prepare Direct Handoff</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </form>
      )}
    </div>
  );
}
