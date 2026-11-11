import { Phone, Check, Camera, CheckCircle2, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
 
export default function FreeReport() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'success' | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [phone, setPhone] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  function formatUSPhoneNumber(value: string) {
    const enteredDigits = value.replace(/\D/g, '');
    const includesCountryCode =
      value.trimStart().startsWith('+1') ||
      (enteredDigits.length === 11 && enteredDigits[0] === '1');
    const nationalNumber = (includesCountryCode ? enteredDigits.slice(1) : enteredDigits).slice(0, 10);
    if (!nationalNumber) return '';

    const areaCode = nationalNumber.slice(0, 3);
    const exchange = nationalNumber.slice(3, 6);
    const subscriber = nationalNumber.slice(6, 10);

    let formatted = '+1';
    if (areaCode) formatted += ` (${areaCode}`;
    if (areaCode.length === 3) formatted += ')';
    if (exchange) formatted += ` ${exchange}`;
    if (exchange.length === 3) formatted += '-';
    if (subscriber) formatted += subscriber;
    return formatted;
  }

  return (
    <div className="bg-surface-dim pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <section className="mx-auto mb-14 max-w-3xl text-center">
          <h1 className="display-lg text-charcoal mb-6">Get Your Free Roof Check!</h1>
          <p className="body-lg text-on-surface-variant">No long forms. Just shoot us a text, and we’ll take care of the rest.</p>
        </section>
 
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-surface-variant bg-white p-6 shadow-sm sm:p-10">
            <a
              href="sms:+18165007797?body=Hi%20Teal%20Roofing%2C%20I%27d%20like%20to%20get%20started%20with%20a%20free%20roof%20inspection."
              className="mb-5 flex w-full items-center justify-center gap-3 rounded-full bg-charcoal px-6 py-4 text-center font-bold text-white transition-colors hover:bg-charcoal/85"
            >
              <MessageCircle size={20} />
              Prefer to Text
            </a>
            <a
              href="tel:+18165007797"
              className="mb-8 flex w-full items-center justify-center gap-3 rounded-full border border-surface-variant px-6 py-4 text-center font-semibold text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
            >
              <Phone size={19} />
              Prefer to Call? (816) 500-7797
            </a>
            <div className="mb-8 border-t border-surface-variant pt-8 text-center">
              <p className="body-md text-on-surface-variant">Or have us reach out to you.</p>
            </div>
            <form
              className="space-y-5"
              onSubmit={async (event) => {
                event.preventDefault();
                const form = event.currentTarget;
                const formData = new FormData(form);
                setIsSubmitting(true);
                setSubmissionStatus(null);
                setSubmissionError(null);

                try {
                  const response = await fetch('/api/submit-lead', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      name: formData.get('name'),
                      email: formData.get('email'),
                      phone: formData.get('phone'),
                    }),
                  });

                  const result: unknown = await response.json().catch(() => null);
                  if (!response.ok) {
                    const errorMessage =
                      typeof result === 'object' &&
                      result !== null &&
                      'error' in result &&
                      typeof result.error === 'string'
                        ? result.error
                        : `Form service returned an error (HTTP ${response.status}).`;
                    setSubmissionError(errorMessage);
                    return;
                  }

                  setSubmittedName(String(formData.get('name') ?? '').trim());
                  form.reset();
                  setPhone('');
                  setSubmissionStatus('success');
                } catch (error) {
                  console.error('Unable to submit the roof inspection request.', error);
                  setSubmissionError('Unable to reach the form service. Please try again or call (816) 500-7797.');
                } finally {
                  setIsSubmitting(false);
                }
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {submissionStatus === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="flex flex-col items-center rounded-2xl bg-secondary-container/40 px-6 py-10 text-center"
                    role="status"
                    aria-live="polite"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -35 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.12 }}
                      className="mb-5 text-primary"
                    >
                      <CheckCircle2 size={64} strokeWidth={1.8} aria-hidden="true" />
                    </motion.div>
                    <h2 className="headline-md mb-2 text-charcoal">
                      You&apos;re all set{submittedName ? `, ${submittedName.split(' ')[0]}` : ''}!
                    </h2>
                    <p className="body-md mb-6 max-w-sm text-on-surface-variant">
                      Your request has been sent to Teal Roofing. We&apos;ll be in touch soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmissionStatus(null);
                        setSubmittedName('');
                      }}
                      className="rounded-xl border border-primary px-5 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                    >
                      Send another request
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-5"
                  >
                    <div className="space-y-5">
                      <label className="block space-y-2 text-sm font-semibold text-charcoal">
                        <span>Full Name</span>
                        <input
                          required
                          autoComplete="name"
                          name="name"
                          type="text"
                          placeholder="Your full name"
                          className="w-full rounded-xl border border-surface-variant p-4 font-normal outline-none transition-all focus:ring-2 focus:ring-primary/20"
                        />
                      </label>
                      <label className="block space-y-2 text-sm font-semibold text-charcoal">
                        <span>Email Address</span>
                        <input
                          required
                          autoComplete="email"
                          name="email"
                          type="email"
                          placeholder="Your email address"
                          className="w-full rounded-xl border border-surface-variant p-4 font-normal outline-none transition-all focus:ring-2 focus:ring-primary/20"
                        />
                      </label>
                      <label className="block space-y-2 text-sm font-semibold text-charcoal">
                        <span>Phone Number</span>
                        <input
                          required
                          autoComplete="tel"
                          name="phone"
                          type="tel"
                          inputMode="numeric"
                          pattern="\+1 \([2-9][0-9]{2}\) [2-9][0-9]{2}-[0-9]{4}"
                          title="Enter a 10-digit U.S. phone number. The +1 country code is added automatically."
                          placeholder="+1 (816) 555-1234"
                          value={phone}
                          onChange={(event) => {
                            const input = event.currentTarget;
                            const caretPosition = input.selectionStart ?? input.value.length;
                            const digitsBeforeCaret = input.value
                              .slice(0, input.selectionStart ?? input.value.length)
                              .replace(/\D/g, '').length;
                            const hasCountryPrefix = input.value.trimStart().startsWith('+1');
                            const nationalDigitsBeforeCaret = Math.max(
                              0,
                              digitsBeforeCaret - (hasCountryPrefix && caretPosition >= 2 ? 1 : 0),
                            );
                            const formatted = formatUSPhoneNumber(input.value);
                            setPhone(formatted);

                            requestAnimationFrame(() => {
                              let digitCount = 0;
                              let nextCaretPosition = formatted.length;
                              for (let index = 0; index < formatted.length; index += 1) {
                                if (/\d/.test(formatted[index])) digitCount += 1;
                                if (digitCount === nationalDigitsBeforeCaret + 1) {
                                  nextCaretPosition = index + 1;
                                  break;
                                }
                              }
                              input.setSelectionRange(nextCaretPosition, nextCaretPosition);
                            });
                          }}
                          className="w-full rounded-xl border border-surface-variant p-4 font-normal outline-none transition-all focus:ring-2 focus:ring-primary/20"
                        />
                      </label>
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full rounded-xl bg-primary py-5 text-center text-lg font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-wait disabled:opacity-70"
                    >
                      {isSubmitting ? 'Sending Request…' : 'Have Teal Roofing Contact Me'}
                    </button>
                    {submissionError && (
                      <p className="text-center text-sm text-red-700" role="alert">
                        We couldn’t send your request: {submissionError} Please try again or call (816) 500-7797.
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
 
          <motion.aside 
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="rounded-2xl bg-primary p-8 text-white">
              <h2 className="headline-md mb-7">What to Expect</h2>
              <ol className="space-y-6">
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15"><Phone size={18} /></span>
                  <p className="body-md"><strong>We confirm your appointment</strong><br />After you schedule by phone, we’ll confirm by call or text within 24 hours.</p>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15"><Camera size={18} /></span>
                  <p className="body-md"><strong>We inspect and take photos</strong><br />Most inspections take about 45 minutes.</p>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15"><MessageCircle size={18} /></span>
                  <p className="body-md"><strong>We walk you through what we find</strong><br />You’ll see the photos and get a straight answer about what your roof needs, if anything.</p>
                </li>
              </ol>
            </div>
          </motion.aside>
        </div>

        <section className="mt-16 grid gap-10 rounded-2xl border border-surface-variant bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <div>
            <span className="label-caps mb-3 block text-primary">A BETTER ROOFING EXPERIENCE</span>
            <h2 className="headline-lg mb-6 text-charcoal">Why Homeowners Choose Teal Roofing</h2>
            <ul className="space-y-4">
              {[
                '100% free inspection',
                'Photo documentation of every issue',
                "Honest answers, even when you don't need a new roof",
                'Help with insurance claims',
                'Local to Kansas City',
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-on-surface-variant">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary-container text-primary">
                    <Check size={15} />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="headline-lg mb-6 text-charcoal">Common Questions</h2>
            <div className="divide-y divide-surface-variant">
              {[
                {
                  question: 'Is the inspection really free?',
                  answer: "Yes. There's no cost and no obligation.",
                },
                {
                  question: 'Do I need to be home?',
                  answer: 'It helps so we can show you what we find, but we can work around your schedule.',
                },
                {
                  question: 'What if I have storm damage?',
                  answer: "We'll document it and help you through the insurance claim from start to finish.",
                },
              ].map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-charcoal marker:hidden">
                    {faq.question}
                    <span className="text-xl text-primary transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="body-md pt-3 text-on-surface-variant">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
