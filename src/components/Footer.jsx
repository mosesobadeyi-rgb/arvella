import { useState } from 'react';
import { Check, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/catalog';

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNav = (e, page, sectionId) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page, sectionId);
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}`;

  return (
    <footer className="bg-[#FAF7F2] pt-8">
      <div className="relative overflow-hidden bg-[#16291B] text-[#FAF7F2]/85 pt-14 pb-10 sm:pt-16 sm:pb-12">
        {/* Animated Dither Texture Overlay across the lower section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 animate-dither"
          style={{
            maskImage:
              'linear-gradient(to top, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage:
              'linear-gradient(to top, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%)',
          }}
        />

        <div className="relative z-10 w-full px-[20px] sm:px-[50px]">
          {/* Upper Row: Newsletter Headline + Input */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center pb-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl sm:text-4xl font-normal leading-[1.12] tracking-tight text-white max-w-md">
                Get updates on fresh produce, bulk supply, and event availability.
              </h2>
            </div>

            <div className="lg:col-span-6 flex lg:justify-end">
              {subscribed ? (
                <div className="inline-flex items-center gap-2.5 border border-white/25 bg-white/10 px-5 py-3.5 text-sm text-white">
                  <Check className="h-4 w-4 text-[#8CA860]" />
                  <span>Thank you for subscribing to {BUSINESS_INFO.name} updates.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex w-full max-w-md items-stretch"
                >
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="min-w-0 flex-1 border border-r-0 border-white/25 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 bg-[#FAF7F2] px-6 py-3 text-sm font-medium text-[#16291B] transition-colors hover:bg-[#EDE7DC] cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Brand Logo Row */}
          <div className="pb-10">
            <a
              href="#home"
              onClick={(e) => handleNav(e, 'home', 'home')}
              className="inline-flex items-center group"
              aria-label="Home"
            >
              <svg
                width="126"
                height="25"
                viewBox="0 0 106 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-auto transition-opacity duration-200 group-hover:opacity-85"
              >
                <path
                  d="M17.6733 8.51363L17.3949 9.6697H22.9787L22.2656 12.6315H14.377L14.1005 13.7867H21.9881L21.275 16.7495H15.0341L14.7557 17.9055H20.9966L20.2519 21H2.08511L0 5.42722H6.99465C10.2945 5.42722 13.1623 3.18231 13.9288 0H18.5635L17.2557 5.43618L24 5.42632L23.2571 8.51274H17.6733V8.51363Z"
                  fill="#FAF7F2"
                />
                <path
                  d="M46.002 17.5H39.306V16.492L41.268 15.322L40.17 12.64H34.608L33.618 15.052L36.372 16.33L35.796 17.5H29.982V16.492L31.926 15.034L36.534 3.928L39.648 3.01L44.76 15.412L46.596 16.33L46.002 17.5ZM37.416 5.854L35.184 11.254H39.612L37.416 5.854ZM53.2203 10.174C52.7883 10.174 52.3563 10.366 51.9243 10.75V15.61L54.6603 16.33L54.0843 17.5H47.2623V16.492L48.8643 15.142V11.056L47.2623 10.048V9.04L51.0063 7.456L51.6903 9.454L53.3283 7.762C53.5803 7.666 53.8743 7.618 54.2103 7.618C54.8343 7.618 55.3683 7.762 55.8123 8.05C56.2683 8.338 56.5863 8.734 56.7663 9.238L55.0383 11.398H53.9043C53.8923 10.966 53.8323 10.66 53.7243 10.48C53.6163 10.288 53.4483 10.192 53.2203 10.192V10.174ZM67.9683 8.806L63.3603 17.5H61.0923L58.4103 10.984L56.6643 9.976V8.968L60.6423 7.456L61.3263 10.174L63.2883 14.962L65.4663 10.714L62.8923 8.968L63.4683 7.798H67.9683V8.806ZM74.828 7.618C76.088 7.618 77.06 8.098 77.744 9.058C78.44 10.018 78.776 11.35 78.752 13.054H72.272C72.392 13.786 72.65 14.374 73.046 14.818C73.442 15.25 73.958 15.466 74.594 15.466C75.434 15.466 76.64 15.046 78.212 14.206L78.752 15.232L76.016 17.41C75.308 17.59 74.486 17.68 73.55 17.68C72.674 17.68 71.882 17.476 71.174 17.068C70.478 16.648 69.932 16.078 69.536 15.358C69.152 14.638 68.96 13.84 68.96 12.964C68.96 12.016 69.266 11.134 69.878 10.318C70.49 9.49 71.252 8.836 72.164 8.356C73.088 7.864 73.976 7.618 74.828 7.618ZM73.838 9.706C73.31 9.706 72.914 9.886 72.65 10.246C72.386 10.594 72.242 11.134 72.218 11.866H75.656C75.56 11.122 75.38 10.576 75.116 10.228C74.864 9.88 74.432 9.706 73.82 9.706H73.838ZM85.8129 17.5H80.1249V16.492L81.7269 15.142V5.296L80.1249 4.234V3.226L83.6529 1.786H84.7869V15.79L86.4069 16.33L85.8129 17.5ZM92.7915 17.5H87.1035V16.492L88.7055 15.142V5.296L87.1035 4.234V3.226L90.6315 1.786H91.7655V15.79L93.3855 16.33L92.7915 17.5ZM104.828 17.5H100.724V15.934L98.69 17.536C98.45 17.632 98.15 17.68 97.79 17.68C96.638 17.68 95.804 17.398 95.288 16.834C94.784 16.27 94.532 15.592 94.532 14.8C94.532 14.332 94.676 13.876 94.964 13.432C95.252 12.976 95.666 12.556 96.206 12.172H100.724V11.866C100.724 11.206 100.544 10.72 100.184 10.408C99.824 10.096 99.344 9.94 98.744 9.94C97.904 9.94 96.806 10.27 95.45 10.93L94.91 9.904L97.412 7.888C98.024 7.708 98.738 7.618 99.554 7.618C100.898 7.618 101.936 7.924 102.668 8.536C103.412 9.148 103.784 10.036 103.784 11.2V15.7L105.404 16.33L104.828 17.5ZM98.708 15.268C99.32 15.268 99.992 15.016 100.724 14.512V13.36H97.826C97.73 13.504 97.658 13.642 97.61 13.774C97.574 13.894 97.556 14.032 97.556 14.188C97.556 14.488 97.658 14.74 97.862 14.944C98.078 15.148 98.36 15.25 98.708 15.25V15.268Z"
                  fill="#FAF7F2"
                />
                <path d="M75 7.5L78 3.5" strokeWidth="2" stroke="#FAF7F2" />
              </svg>
            </a>
          </div>

          {/* 4-Column Links & Contact Info */}
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4 pb-12">
            <div>
              <h3 className="text-sm font-semibold text-white">Quick Links</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                <li>
                  <a
                    href="#home"
                    onClick={(e) => handleNav(e, 'home', 'home')}
                    className="hover:text-white transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#products"
                    onClick={(e) => handleNav(e, 'home', 'products')}
                    className="hover:text-white transition-colors"
                  >
                    Products
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleNav(e, 'home', 'services')}
                    className="hover:text-white transition-colors"
                  >
                    Our Services
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => handleNav(e, 'home', 'about')}
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => handleNav(e, 'contact', 'contact')}
                    className="hover:text-white transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Our Offerings</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                <li>
                  <a
                    href="#products"
                    onClick={(e) => handleNav(e, 'home', 'products')}
                    className="hover:text-white transition-colors"
                  >
                    Palm Oil &amp; Garri
                  </a>
                </li>
                <li>
                  <a
                    href="#products"
                    onClick={(e) => handleNav(e, 'home', 'products')}
                    className="hover:text-white transition-colors"
                  >
                    Fresh Vegetables &amp; Yams
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleNav(e, 'home', 'services')}
                    className="hover:text-white transition-colors"
                  >
                    Event Planning
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleNav(e, 'home', 'services')}
                    className="hover:text-white transition-colors"
                  >
                    Interior Decoration
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleNav(e, 'home', 'services')}
                    className="hover:text-white transition-colors"
                  >
                    Catering Services
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Customer Service</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => handleNav(e, 'contact', 'contact')}
                    className="hover:text-white transition-colors"
                  >
                    Request a Quote
                  </a>
                </li>
                <li>
                  <a
                    href="#products"
                    onClick={(e) => handleNav(e, 'home', 'products')}
                    className="hover:text-white transition-colors"
                  >
                    Bulk Supply Enquiries
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleNav(e, 'home', 'services')}
                    className="hover:text-white transition-colors"
                  >
                    Event Consultation
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp Support
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Contact Info</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                <li>{BUSINESS_INFO.hours}</li>
                <li>
                  <a
                    href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
                    className="hover:text-white transition-colors"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Hairline & Copyright / Social Row */}
          <div className="border-t border-white/15 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
            <p>
              &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All Rights Reserved.
            </p>

            <div className="flex items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-white/75 transition-colors hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNav(e, 'contact', 'contact')}
                aria-label="Facebook"
                className="text-white/75 transition-colors hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNav(e, 'contact', 'contact')}
                aria-label="Instagram"
                className="text-white/75 transition-colors hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
