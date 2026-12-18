import { useState } from 'react';
import {
  ChevronUp,
  ChevronDown,
  Check,
  MessageCircle,
} from 'lucide-react';
import { BUSINESS_INFO, PRODUCTS, SERVICES } from '../data/catalog';

const ITEM_OPTIONS = [
  ...PRODUCTS.map((p) => ({ label: p.name, group: 'Agricultural Product' })),
  ...SERVICES.map((s) => ({ label: s.name, group: 'Event & Lifestyle Service' })),
  { label: 'Bulk Agricultural Supply', group: 'Wholesale' },
  { label: 'General Enquiry', group: 'General' },
];

const SCALE_OPTIONS = [
  'Individual / Household',
  'Retailer / Market Trader',
  'Restaurant / Catering Business',
  'Wholesaler / Bulk Buyer',
  'Wedding / Private Event',
  'Corporate Organization',
];

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function ContactSection({ onBackHome }) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    item: 'Palm Oil',
    orderScale: 'Individual / Household',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const totalSteps = 4;
  const progressPct = submitted ? 100 : ((step + 1) / totalSteps) * 100;

  const canAdvance = () => {
    if (step === 0) return formData.name.trim() !== '' && formData.contact.trim() !== '';
    if (step === 1) return formData.item.trim() !== '';
    if (step === 2) return formData.orderScale.trim() !== '';
    if (step === 3) return formData.message.trim() !== '';
    return true;
  };

  const goNext = () => {
    if (!canAdvance()) return;
    if (step < totalSteps - 1) {
      setStep((s) => s + 1);
    } else {
      setSubmitted(true);
    }
  };

  const goPrev = () => {
    if (submitted) {
      setSubmitted(false);
      return;
    }
    if (step > 0) setStep((s) => s - 1);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
      goNext();
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello ${BUSINESS_INFO.name}, I would like to make an enquiry.\n` +
      `Name: ${formData.name || 'Customer'}\n` +
      `Contact: ${formData.contact || 'N/A'}\n` +
      `Item/Service: ${formData.item}\n` +
      `Customer Type: ${formData.orderScale}\n` +
      `Details: ${formData.message || 'Please share quotation and availability details.'}`
  );

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${whatsappText}`;

  return (
    <section
      id="contact"
      onKeyDown={handleKeyDown}
      className="relative flex min-h-[calc(100vh-80px)] flex-col justify-between bg-[#FAF7F2] text-[#1F2421]"
    >
      {/* Centered Single-Column Borderless Pitch Form */}
      <div className="mx-auto w-full max-w-[720px] px-6 sm:px-10 py-12 flex-1 flex flex-col justify-center">
        {submitted ? (
          <div className="space-y-6">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4E6733]">
              ENQUIRY READY
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1F2421]">
              Thank you, {formData.name}.
            </h2>
            <p className="text-base leading-relaxed text-[#55605A] max-w-lg">
              Your enquiry for <span className="text-[#1F2421] font-medium">{formData.item}</span> ({formData.orderScale}) has been prepared. Continue on WhatsApp for the fastest response.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#4E6733] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#3E5225]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setStep(0);
                }}
                className="bg-[#EDE7DC] px-6 py-3.5 text-base font-medium text-[#1F2421]/80 transition-colors hover:bg-[#E2D9C8] hover:text-[#1F2421] cursor-pointer"
              >
                New Enquiry
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Step 0: Contact Information */}
            {step === 0 && (
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4E6733]">
                  CONTACT INFORMATION
                </p>
                <h2 className="mt-2 text-2xl font-medium text-[#1F2421]">
                  1* Contact Information
                </h2>

                <div className="mt-8 space-y-8">
                  <div>
                    <label
                      htmlFor="pitch-name"
                      className="block text-base text-[#55605A] mb-3"
                    >
                      Full name or business *
                    </label>
                    <input
                      id="pitch-name"
                      type="text"
                      autoFocus
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="Enter your name"
                      className="w-full border-b border-[#1F2421]/25 bg-transparent pt-2 pb-3 text-2xl text-[#1F2421] placeholder:text-[#1F2421]/35 focus:border-[#4E6733] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pitch-contact"
                      className="block text-base text-[#55605A] mb-3"
                    >
                      Phone / WhatsApp or email *
                    </label>
                    <input
                      id="pitch-contact"
                      type="text"
                      value={formData.contact}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, contact: e.target.value }))
                      }
                      placeholder="Enter phone or email"
                      className="w-full border-b border-[#1F2421]/25 bg-transparent pt-2 pb-3 text-2xl text-[#1F2421] placeholder:text-[#1F2421]/35 focus:border-[#4E6733] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Product or Service */}
            {step === 1 && (
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4E6733]">
                  PRODUCT OR SERVICE
                </p>
                <h2 className="mt-2 text-2xl font-medium text-[#1F2421]">
                  2* What would you like to enquire about?
                </h2>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ITEM_OPTIONS.map((opt, idx) => {
                    const selected = formData.item === opt.label;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => {
                          setFormData((p) => ({ ...p, item: opt.label }));
                          setTimeout(() => setStep(2), 180);
                        }}
                        className={`flex items-center justify-between px-4 py-3 text-left border transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#4E6733] bg-[#4E6733]/12'
                            : 'border-[#1F2421]/10 bg-white hover:bg-[#F2ECE1]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center text-xs font-bold border ${
                              selected
                                ? 'bg-[#4E6733] border-[#4E6733] text-white'
                                : 'bg-[#F2ECE1] border-[#1F2421]/15 text-[#1F2421]'
                            }`}
                          >
                            {LETTERS[idx]}
                          </span>
                          <span className="text-base text-[#1F2421]">{opt.label}</span>
                        </div>
                        {selected && <Check className="h-4 w-4 text-[#4E6733]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Order Scale */}
            {step === 2 && (
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4E6733]">
                  CUSTOMER TYPE
                </p>
                <h2 className="mt-2 text-2xl font-medium text-[#1F2421]">
                  3* Which best describes your order or event?
                </h2>

                <div className="mt-6 space-y-2">
                  {SCALE_OPTIONS.map((scale, idx) => {
                    const selected = formData.orderScale === scale;
                    return (
                      <button
                        key={scale}
                        type="button"
                        onClick={() => {
                          setFormData((p) => ({ ...p, orderScale: scale }));
                          setTimeout(() => setStep(3), 180);
                        }}
                        className={`flex w-full items-center justify-between px-4 py-3 text-left border transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#4E6733] bg-[#4E6733]/12'
                            : 'border-[#1F2421]/10 bg-white hover:bg-[#F2ECE1]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center text-xs font-bold border ${
                              selected
                                ? 'bg-[#4E6733] border-[#4E6733] text-white'
                                : 'bg-[#F2ECE1] border-[#1F2421]/15 text-[#1F2421]'
                            }`}
                          >
                            {LETTERS[idx]}
                          </span>
                          <span className="text-lg text-[#1F2421]">{scale}</span>
                        </div>
                        {selected && <Check className="h-4 w-4 text-[#4E6733]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Enquiry Details */}
            {step === 3 && (
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4E6733]">
                  ENQUIRY DETAILS
                </p>
                <h2 className="mt-2 text-2xl font-medium text-[#1F2421]">
                  4* Share quantities, event date, or any questions
                </h2>

                <div className="mt-8">
                  <textarea
                    rows={3}
                    autoFocus
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="Type your details here..."
                    className="w-full resize-none border-b border-[#1F2421]/25 bg-transparent pt-2 pb-3 text-2xl text-[#1F2421] placeholder:text-[#1F2421]/35 focus:border-[#4E6733] focus:outline-none transition-colors"
                  />
                </div>
              </div>
            )}

            {/* Action Row: OK / Submit */}
            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                disabled={!canAdvance()}
                onClick={goNext}
                className="bg-[#4E6733] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#3E5225] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                {step === totalSteps - 1 ? 'Submit Enquiry' : 'OK'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation & Progress Bar */}
      <div className="relative">
        <div className="flex items-center justify-between px-[20px] sm:px-[50px] pb-6">
          <span className="font-mono text-xs text-[#55605A]">
            {submitted ? 'Completed' : `Step ${step + 1} of ${totalSteps}`}
          </span>

          <div className="inline-flex bg-[#EDE7DC]">
            <button
              type="button"
              onClick={goPrev}
              disabled={step === 0 && !submitted}
              aria-label="Previous step"
              className="flex h-9 w-11 items-center justify-center text-[#1F2421]/80 transition-colors hover:bg-[#E2D9C8] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer border-r border-[#1F2421]/15"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={!canAdvance() || submitted}
              aria-label="Next step"
              className="flex h-9 w-11 items-center justify-center text-[#1F2421]/80 transition-colors hover:bg-[#E2D9C8] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 4px Bottom Progress Bar */}
        <div className="h-1 w-full bg-[#1F2421]/10">
          <div
            className="h-full bg-[#4E6733] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>
    </section>
  );
}
