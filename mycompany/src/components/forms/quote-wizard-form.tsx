'use client';

import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  budgetRangesINR,
  contactSubmissionSchema,
  projectTypes,
  timelines,
  type ContactSubmissionInput,
} from '@/lib/contact-schema';
import { Button } from '@/components/ui/button';

import { productsData } from '@/data/products';

const stepLabels = ['Discipline', 'Budget & Timeline', 'Scope', 'Contact'];

interface QuoteWizardFormProps {
  defaultProjectType?: string;
  defaultProduct?: string;
}

export function QuoteWizardForm({ defaultProjectType, defaultProduct }: QuoteWizardFormProps) {
  const [step, setStep] = useState(0);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const matchedProduct = productsData.find(
    (p) =>
      p.slug.toLowerCase() === defaultProduct?.toLowerCase() ||
      p.name.toLowerCase() === defaultProduct?.toLowerCase()
  );

  const initialType = matchedProduct
    ? 'Product Demo'
    : projectTypes.find((t) => t.toLowerCase() === defaultProjectType?.toLowerCase()) ||
      'Foundation Web';

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactSubmissionInput>({
    resolver: zodResolver(contactSubmissionSchema),
    mode: 'onBlur',
    defaultValues: {
      projectType: initialType,
      productInterest: matchedProduct?.name || '',
      budgetINR: '₹30,000 – ₹75,000',
      timeline: '1 – 2 months',
      details: matchedProduct
        ? `Interested in a live walkthrough and customization scope for ${matchedProduct.name}.`
        : '',
      referenceUrl: '',
      name: '',
      email: '',
      phone: '',
      company: '',
      websiteHoneypot: '',
    },
  });

  const selectedType = watch('projectType');
  const selectedProduct = watch('productInterest');
  const selectedBudget = watch('budgetINR');
  const selectedTimeline = watch('timeline');

  const focusStepHeading = () => {
    window.setTimeout(() => headingRef.current?.focus(), 30);
  };

  const handleNextStep = async () => {
    let fields: (keyof ContactSubmissionInput)[] = [];
    if (step === 0) fields = ['projectType'];
    if (step === 1) fields = ['budgetINR', 'timeline'];
    if (step === 2) fields = ['details', 'referenceUrl'];

    const valid = await trigger(fields);
    if (!valid) return;

    setStep((prev) => Math.min(prev + 1, stepLabels.length - 1));
    focusStepHeading();
  };

  const handlePrevStep = () => {
    setStep((prev) => Math.max(prev - 1, 0));
    focusStepHeading();
  };

  const onSubmit = async (values: ContactSubmissionInput) => {
    setServerError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setServerError(data.error || 'Please review your inputs and try again.');
        return;
      }
      setSubmittedMessage(data.message);
    } catch {
      setServerError('Network error while sending your brief. Please try again.');
    }
  };

  if (submittedMessage) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-rule bg-paper p-8 sm:p-12"
      >
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Confirmed</p>
        <h2 className="mt-4 font-serif text-3xl font-light text-ink sm:text-4xl">
          Inquiry received.
        </h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
          {submittedMessage}
        </p>
        <div className="mt-8">
          <Button
            variant="outline"
            onClick={() => {
              setSubmittedMessage(null);
              setStep(0);
            }}
          >
            Submit another brief
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-labelledby="quote-form-heading"
      className="border border-rule bg-paper p-6 sm:p-10"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Project Brief</p>
          <h2 id="quote-form-heading" className="mt-2 font-serif text-3xl font-light text-ink">
            Request a quote
          </h2>
        </div>
        <span className="text-xs uppercase tracking-[0.2em] text-ink-muted tabular-nums">
          0{step + 1} / 0{stepLabels.length}
        </span>
      </div>

      {/* Step Indicator */}
      <nav aria-label="Quote brief progress" className="mt-6">
        <ol className="grid grid-cols-2 border-y border-rule sm:grid-cols-4 sm:divide-x sm:divide-rule">
          {stepLabels.map((label, idx) => {
            const active = idx === step;
            const done = idx < step;
            return (
              <li
                key={label}
                aria-current={active ? 'step' : undefined}
                className={`px-3 py-3 text-xs transition-colors ${
                  active
                    ? 'bg-ink text-paper'
                    : done
                      ? 'text-ink'
                      : 'text-ink-muted'
                }`}
              >
                <span className="mr-2 text-[10px] tracking-[0.2em] opacity-70">0{idx + 1}</span>
                <span>{label}</span>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="websiteHoneypot">Leave empty</label>
        <input
          id="websiteHoneypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('websiteHoneypot')}
        />
      </div>

      <div className="mt-8 min-h-[250px]">
        {step === 0 && (
          <fieldset>
            <legend
              ref={headingRef as unknown as React.RefObject<HTMLLegendElement>}
              tabIndex={-1}
              className="font-serif text-2xl font-light text-ink focus:outline-none"
            >
              Select the primary discipline
            </legend>
            <div className="mt-5 divide-y divide-rule border-y border-rule">
              {projectTypes.map((type) => {
                const checked = selectedType === type;
                return (
                  <label
                    key={type}
                    className={`flex min-h-[54px] cursor-pointer items-center justify-between px-4 py-3 text-sm transition-colors ${
                      checked ? 'bg-ink text-paper' : 'text-ink hover:bg-ink/5'
                    }`}
                  >
                    <span>{type}</span>
                    <input
                      type="radio"
                      value={type}
                      checked={checked}
                      onChange={() => setValue('projectType', type, { shouldValidate: true })}
                      className="h-4 w-4 accent-[#B89B5E]"
                    />
                  </label>
                );
              })}
            </div>
            {errors.projectType && (
              <p role="alert" className="mt-2 text-xs text-red-700">
                {errors.projectType.message}
              </p>
            )}
            {selectedType === 'Product Demo' && (
              <div className="mt-5 border-t border-rule pt-5">
                <label
                  htmlFor="product-interest"
                  className="block text-[11px] uppercase tracking-[0.2em] text-ink-muted"
                >
                  Select Product
                </label>
                <select
                  id="product-interest"
                  value={selectedProduct || ''}
                  onChange={(e) => setValue('productInterest', e.target.value)}
                  className="mt-2 min-h-[48px] w-full border border-rule bg-paper px-4 py-2.5 text-sm text-ink focus:border-ink"
                >
                  <option value="">Choose a product system...</option>
                  {productsData.map((prod) => (
                    <option key={prod.slug} value={prod.name}>
                      {prod.number} — {prod.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </fieldset>
        )}

        {step === 1 && (
          <div className="space-y-8">
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="font-serif text-2xl font-light text-ink focus:outline-none"
            >
              Indicative INR budget &amp; schedule
            </h3>

            <fieldset>
              <legend className="text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                Budget Range (INR) *
              </legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {budgetRangesINR.map((range) => {
                  const checked = selectedBudget === range;
                  return (
                    <label
                      key={range}
                      className={`flex min-h-[48px] cursor-pointer items-center justify-between border px-4 py-2.5 text-sm transition-colors ${
                        checked
                          ? 'border-ink bg-ink text-paper'
                          : 'border-rule text-ink hover:border-ink/60'
                      }`}
                    >
                      <span>{range}</span>
                      <input
                        type="radio"
                        value={range}
                        checked={checked}
                        onChange={() => setValue('budgetINR', range, { shouldValidate: true })}
                        className="h-4 w-4 accent-[#B89B5E]"
                      />
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                Target Timeline *
              </legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {timelines.map((tl) => {
                  const checked = selectedTimeline === tl;
                  return (
                    <label
                      key={tl}
                      className={`flex min-h-[48px] cursor-pointer items-center justify-between border px-4 py-2.5 text-sm transition-colors ${
                        checked
                          ? 'border-ink bg-ink text-paper'
                          : 'border-rule text-ink hover:border-ink/60'
                      }`}
                    >
                      <span>{tl}</span>
                      <input
                        type="radio"
                        value={tl}
                        checked={checked}
                        onChange={() => setValue('timeline', tl, { shouldValidate: true })}
                        className="h-4 w-4 accent-[#B89B5E]"
                      />
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="font-serif text-2xl font-light text-ink focus:outline-none"
            >
              Describe what you are building
            </h3>

            <div>
              <label htmlFor="project-details" className="block text-xs uppercase tracking-[0.18em] text-ink-muted">
                Project summary *
              </label>
              <textarea
                id="project-details"
                rows={4}
                aria-invalid={Boolean(errors.details)}
                aria-describedby="project-details-help project-details-error"
                placeholder="Outline the problem, primary users, and any integrations required."
                className="mt-2 w-full border border-rule bg-transparent px-4 py-3 text-base text-ink placeholder:text-ink-muted/60 focus:border-ink"
                {...register('details')}
              />
              <span id="project-details-help" className="mt-1.5 block text-xs text-ink-muted">
                Minimum 15 characters.
              </span>
              {errors.details && (
                <p id="project-details-error" role="alert" className="mt-1 text-xs text-red-700">
                  {errors.details.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="reference-url" className="block text-xs uppercase tracking-[0.18em] text-ink-muted">
                Existing website or reference (optional)
              </label>
              <input
                id="reference-url"
                type="url"
                autoComplete="url"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="https://example.com"
                aria-invalid={Boolean(errors.referenceUrl)}
                aria-describedby={errors.referenceUrl ? 'reference-url-error' : undefined}
                className="mt-2 min-h-[48px] w-full border border-rule bg-transparent px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/60 focus:border-ink"
                {...register('referenceUrl')}
              />
              {errors.referenceUrl && (
                <p id="reference-url-error" role="alert" className="mt-1 text-xs text-red-700">
                  {errors.referenceUrl.message}
                </p>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="font-serif text-2xl font-light text-ink focus:outline-none"
            >
              Contact details
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs uppercase tracking-[0.18em] text-ink-muted">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  enterKeyHint="next"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="mt-2 min-h-[48px] w-full border border-rule bg-transparent px-4 py-2.5 text-base text-ink focus:border-ink"
                  {...register('name')}
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1 text-xs text-red-700">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-company" className="block text-xs uppercase tracking-[0.18em] text-ink-muted">
                  Company (optional)
                </label>
                <input
                  id="contact-company"
                  type="text"
                  autoComplete="organization"
                  enterKeyHint="next"
                  className="mt-2 min-h-[48px] w-full border border-rule bg-transparent px-4 py-2.5 text-base text-ink focus:border-ink"
                  {...register('company')}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-email" className="block text-xs uppercase tracking-[0.18em] text-ink-muted">
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="mt-2 min-h-[48px] w-full border border-rule bg-transparent px-4 py-2.5 text-base text-ink focus:border-ink"
                  {...register('email')}
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1 text-xs text-red-700">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs uppercase tracking-[0.18em] text-ink-muted">
                  Phone / WhatsApp *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  enterKeyHint="done"
                  placeholder="+91 98765 43210"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                  className="mt-2 min-h-[48px] w-full border border-rule bg-transparent px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/60 focus:border-ink"
                  {...register('phone')}
                />
                {errors.phone && (
                  <p id="contact-phone-error" role="alert" className="mt-1 text-xs text-red-700">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {serverError && (
        <div role="alert" className="mt-4 border border-red-700/40 bg-red-50 px-4 py-3 text-xs text-red-800">
          {serverError}
        </div>
      )}

      <div className="mt-8 flex items-center justify-between border-t border-rule pt-6">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handlePrevStep}
          disabled={step === 0 || isSubmitting}
        >
          Back
        </Button>

        {step < stepLabels.length - 1 ? (
          <Button type="button" variant="solid" size="sm" onClick={handleNextStep}>
            Continue →
          </Button>
        ) : (
          <Button type="submit" variant="solid" size="sm" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Brief →'}
          </Button>
        )}
      </div>
    </form>
  );
}
