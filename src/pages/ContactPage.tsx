import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, buildMailtoUrl, buildWhatsAppUrl } from '@/data/brand';
import { PageSplitBanner } from '@/components/Layout/PageSplitBanner';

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

export function ContactPage() {
  const [values, setValues] = useState<FormValues>({
    inquiryType: 'Store & Order Help',
    fullName: '',
    phone: '',
    city: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const primaryBranch = BRAND.branches[0];

  const validate = (draft: FormValues): FormErrors => {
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
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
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
    <main id="main-content" className="bg-[#F7F8E9] text-[#351C14]">
      <PageSplitBanner
        title="CONTACT & CATERING"
        outlineTitle="DIRECT KITCHEN HANDOFF"
        summary="Reach out directly for store assistance, wedding & corporate Kashta tray catering, or franchise partnerships. Messages prepare a ready WhatsApp & email handoff."
        badgeText="DIRECT INQUIRY · NO LOGIN"
      />

      <section aria-label="Store channels and inquiry form" className="py-12 md:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Flattened Store & Delivery Channels directory */}
          <aside className="lg:col-span-5 rounded-[1.75rem] border border-[#351C14]/15 bg-[#F5F2E6] p-6 sm:p-8 divide-y divide-[#351C14]/12">
            <div className="pb-5">
              <h2 className="font-display-anton text-[2rem] sm:text-[2.4rem] leading-[0.9] text-[#0E4785]">
                STORE &amp; DELIVERY CHANNELS
              </h2>
              <p className="mt-2 text-xs font-medium text-[#5F4336]">
                Preview store directory — live branch timings and storefronts update at launch.
              </p>
            </div>

            <div className="py-5 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5 text-[#1866B7]" />
                <div>
                  <p className="font-bold text-sm text-[#351C14]">{primaryBranch.title}</p>
                  <p className="text-xs font-semibold text-[#0E4785]">{primaryBranch.city}</p>
                  <p className="mt-1 text-sm text-[#5F4336]">{primaryBranch.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 shrink-0 mt-0.5 text-[#1866B7]" />
                <div>
                  <p className="font-bold text-sm text-[#351C14]">Store Hours</p>
                  <p className="text-sm text-[#5F4336] tabular-nums">{primaryBranch.hours}</p>
                </div>
              </div>
            </div>

            <div className="pt-5">
              <h3 className="text-xs font-bold tracking-[0.08em] uppercase text-[#5F4336] mb-2">
                Direct &amp; Partner Handoff
              </h3>
              <ul className="divide-y divide-[#351C14]/10">
                {BRAND.deliveryPartners.map((partner) => (
                  <li key={partner.id}>
                    <a
                      href={partner.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 py-3 text-sm transition-colors duration-150 hover:text-[#1866B7]"
                    >
                      <div>
                        <p className="font-bold text-[#351C14]">{partner.label}</p>
                        <p className="text-xs text-[#5F4336]">{partner.note}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0E4785]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Inquiry Handoff Form */}
          <div className="lg:col-span-7 rounded-[1.75rem] border border-[#351C14]/15 bg-[#F5F2E6] p-6 sm:p-8">
            <h2 className="font-display-anton text-[2.2rem] sm:text-[2.7rem] leading-[0.9] text-[#351C14]">
              SEND AN INQUIRY
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5F4336]">
              Choose your topic below and validate your details to open an instant WhatsApp or email message.
            </p>

            {submitted ? (
              <div
                role="status"
                className="mt-6 rounded-2xl border border-[#15803D]/30 bg-[#F7F8E9] p-6 space-y-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-[#15803D] mt-0.5" />
                  <div>
                    <h3 className="font-display-anton text-2xl text-[#351C14]">
                      INQUIRY READY TO SEND
                    </h3>
                    <p className="mt-1 text-sm text-[#5F4336]">
                      No backend form trap—click either channel below to send your pre-filled{' '}
                      <strong className="text-[#351C14]">{values.inquiryType}</strong> message directly.
                    </p>
                  </div>
                </div>

                <pre className="whitespace-pre-wrap rounded-xl bg-[#F5F2E6] border border-[#351C14]/12 p-4 font-sans text-xs sm:text-sm text-[#351C14]">
                  {composedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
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
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold uppercase tracking-[0.05em] text-[#0E4785] underline underline-offset-4 px-2 py-2 cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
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
        </div>
      </section>
    </main>
  );
}
