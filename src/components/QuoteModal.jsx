import { useState, useEffect } from 'react';
import { X, ChevronUp, ChevronDown, Check, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/catalog';

const SCALE_CHOICES = {
  product: ['Individual / Household', 'Retailer / Market Trader', 'Restaurant / Catering', 'Wholesaler / Bulk Buyer'],
  service: ['Wedding / Celebration', 'Corporate Event', 'Residential / Interior Space', 'Private Gathering'],
};

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuoteModal({ isOpen, initialItem, initialType, onClose }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [scale, setScale] = useState('');
  const [quantityOrDate, setQuantityOrDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isService = initialType === 'service';
  const choices = isService ? SCALE_CHOICES.service : SCALE_CHOICES.product;
  const totalSteps = 3;

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setSubmitted(false);
      setScale(choices[0]);
    }
  }, [isOpen, initialItem, initialType]);

  if (!isOpen) return null;

  const subject = initialItem || 'General Enquiry';
  const progressPct = submitted ? 100 : ((step + 1) / totalSteps) * 100;

  const canAdvance = () => {
    if (step === 0) return name.trim() !== '' && phone.trim() !== '';
    if (step === 1) return scale.trim() !== '';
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
    if (e.key === 'Escape') onClose();
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
      goNext();
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello ${BUSINESS_INFO.name}, I would like to request a quote/enquiry for: ${subject}.\n` +
      `Name: ${name || 'Customer'}\n` +
      `Contact: ${phone || 'N/A'}\n` +
      `Type: ${scale || 'N/A'}\n` +
      `${isService ? 'Event Date / Scope' : 'Quantity / Order Size'}: ${quantityOrDate || 'To be discussed'}\n` +
      `Notes: ${notes || 'Please share details.'}`
  );

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${whatsappText}`;

  return (
    <div
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FAF7F2]/98 text-[#1F2421] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 sm:px-12 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#4E6733]">
            {isService ? 'Service Enquiry' : 'Product Quotation'}
          </span>
          <span className="text-[#1F2421]/30">&bull;</span>
          <span className="text-sm font-medium text-[#1F2421]/75">{subject}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-9 w-9 items-center justify-center bg-[#EDE7DC] text-[#1F2421]/80 transition-colors hover:bg-[#E2D9C8] hover:text-[#1F2421] cursor-pointer"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Centered Borderless Typeform Content */}
      <div className="mx-auto w-full max-w-[720px] px-6 sm:px-10 py-8 flex-1 flex flex-col justify-center">
        {submitted ? (
          <div className="space-y-6">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4E6733]">
              QUOTATION REQUEST READY
            </p>
            <h3 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1F2421]">
              Thank you, {name}.
            </h3>
            <p className="text-base leading-relaxed text-[#55605A] max-w-lg">
              Your request for <span className="text-[#1F2421] font-medium">{subject}</span> ({scale}) is ready. Continue on WhatsApp for an immediate reply.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#4E6733] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#3E5225]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Continue on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="bg-[#EDE7DC] px-6 py-3.5 text-base font-medium text-[#1F2421]/80 transition-colors hover:bg-[#E2D9C8] hover:text-[#1F2421] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            {step === 0 && (
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4E6733]">
                  CONTACT INFORMATION
                </p>
                <h3 id="quote-modal-title" className="mt-2 text-2xl font-medium text-[#1F2421]">
                  1* Who is this quote for?
                </h3>

                <div className="mt-8 space-y-8">
                  <div>
                    <label className="block text-base text-[#55605A] mb-3">
                      Your name or business *
                    </label>
                    <input
                      type="text"
                      autoFocus
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full border-b border-[#1F2421]/25 bg-transparent pt-2 pb-3 text-2xl text-[#1F2421] placeholder:text-[#1F2421]/35 focus:border-[#4E6733] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-base text-[#55605A] mb-3">
                      Phone / WhatsApp number *
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +234 800 000 0000"
                      className="w-full border-b border-[#1F2421]/25 bg-transparent pt-2 pb-3 text-2xl text-[#1F2421] placeholder:text-[#1F2421]/35 focus:border-[#4E6733] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4E6733]">
                  {isService ? 'EVENT SCOPE' : 'ORDER SCALE'}
                </p>
                <h3 id="quote-modal-title" className="mt-2 text-2xl font-medium text-[#1F2421]">
                  2* Select your {isService ? 'occasion type' : 'order type'}
                </h3>

                <div className="mt-6 space-y-2">
                  {choices.map((choice, idx) => {
                    const selected = scale === choice;
                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => {
                          setScale(choice);
                          setTimeout(() => setStep(2), 180);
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
                          <span className="text-lg text-[#1F2421]">{choice}</span>
                        </div>
                        {selected && <Check className="h-4 w-4 text-[#4E6733]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4E6733]">
                  REQUIREMENTS
                </p>
                <h3 id="quote-modal-title" className="mt-2 text-2xl font-medium text-[#1F2421]">
                  3* Share {isService ? 'event date & guest count' : 'quantities & delivery notes'}
                </h3>

                <div className="mt-8 space-y-8">
                  <div>
                    <label className="block text-base text-[#55605A] mb-3">
                      {isService ? 'Preferred date & guest count' : 'Estimated quantity / volume'}
                    </label>
                    <input
                      type="text"
                      autoFocus
                      value={quantityOrDate}
                      onChange={(e) => setQuantityOrDate(e.target.value)}
                      placeholder={
                        isService
                          ? 'e.g. December 15, approx. 150 guests'
                          : 'e.g. 25 litres, 5 bags, or household order'
                      }
                      className="w-full border-b border-[#1F2421]/25 bg-transparent pt-2 pb-3 text-2xl text-[#1F2421] placeholder:text-[#1F2421]/35 focus:border-[#4E6733] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-base text-[#55605A] mb-3">
                      Additional notes (optional)
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any specific preferences or questions..."
                      className="w-full resize-none border-b border-[#1F2421]/25 bg-transparent pt-2 pb-3 text-xl text-[#1F2421] placeholder:text-[#1F2421]/35 focus:border-[#4E6733] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                disabled={!canAdvance()}
                onClick={goNext}
                className="bg-[#4E6733] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#3E5225] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                {step === totalSteps - 1 ? 'Request Quote' : 'OK'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Step Controls & 4px Progress Bar */}
      <div>
        <div className="flex items-center justify-between px-6 sm:px-12 pb-6">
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

        <div className="h-1 w-full bg-[#1F2421]/10">
          <div
            className="h-full bg-[#4E6733] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
