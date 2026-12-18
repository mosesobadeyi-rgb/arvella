import { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { PRODUCTS } from './data/catalog';

const AboutSection = lazy(() => import('./components/AboutSection'));
const BusinessCategories = lazy(() => import('./components/BusinessCategories'));
const ProductsSection = lazy(() => import('./components/ProductsSection'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs'));
const ServicesSection = lazy(() => import('./components/ServicesSection'));
const TestimonialsSection = lazy(() => import('./components/TestimonialsSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const ProductDetailPage = lazy(() => import('./components/ProductDetailPage'));
const Footer = lazy(() => import('./components/Footer'));
const QuoteModal = lazy(() => import('./components/QuoteModal'));

function SectionFallback() {
  return <div className="min-h-[240px] w-full bg-[#FAF7F2]" aria-hidden="true" />;
}

function parseHashRoute(hash) {
  if (hash === '#contact') return { page: 'contact', productId: null };
  if (hash.startsWith('#product/')) {
    const productId = hash.slice('#product/'.length);
    if (PRODUCTS.some((p) => p.id === productId)) {
      return { page: 'product', productId };
    }
  }
  return { page: 'home', productId: null };
}

export default function App() {
  const initialRoute = parseHashRoute(window.location.hash);
  const [currentPage, setCurrentPage] = useState(initialRoute.page);
  const [selectedProductId, setSelectedProductId] = useState(initialRoute.productId);

  const [modalState, setModalState] = useState({
    isOpen: false,
    item: '',
    type: 'product',
  });

  useEffect(() => {
    const handleHashChange = () => {
      const route = parseHashRoute(window.location.hash);
      setCurrentPage(route.page);
      setSelectedProductId(route.productId);
      if (route.page !== 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page, sectionId = null) => {
    setCurrentPage(page);
    if (page !== 'product') setSelectedProductId(null);

    if (page === 'contact') {
      window.history.pushState(null, '', '#contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetHash = sectionId ? `#${sectionId}` : '#home';
    window.history.pushState(null, '', targetHash);

    setTimeout(() => {
      if (sectionId && sectionId !== 'home') {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 30);
  };

  const openProductPage = (productId) => {
    setSelectedProductId(productId);
    setCurrentPage('product');
    window.history.pushState(null, '', `#product/${productId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeProduct = PRODUCTS.find((p) => p.id === selectedProductId) || null;

  const openProductQuote = (itemName = 'Agricultural Products') => {
    setModalState({
      isOpen: true,
      item: itemName,
      type: 'product',
    });
  };

  const openServiceQuote = (serviceName = 'Event Consultation') => {
    setModalState({
      isOpen: true,
      item: serviceName,
      type: 'service',
    });
  };

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1F2421]">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenEnquiry={() => navigateTo('contact')}
      />

      <main className="flex-1">
        {currentPage === 'contact' ? (
          <Suspense fallback={<SectionFallback />}>
            <ContactSection onBackHome={() => navigateTo('home', 'home')} />
          </Suspense>
        ) : currentPage === 'product' && activeProduct ? (
          <Suspense fallback={<SectionFallback />}>
            <ProductDetailPage
              product={activeProduct}
              allProducts={PRODUCTS}
              onBackToProducts={() => navigateTo('home', 'products')}
              onSelectProduct={openProductPage}
              onRequestQuote={openProductQuote}
              onNavigateContact={() => navigateTo('contact')}
            />
          </Suspense>
        ) : (
          <>
            <Hero />
            <Suspense fallback={<SectionFallback />}>
              <AboutSection onNavigateContact={() => navigateTo('contact')} />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <BusinessCategories onNavigateContact={() => navigateTo('contact')} />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <ProductsSection
                onRequestQuote={openProductQuote}
                onSelectProduct={openProductPage}
              />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <WhyChooseUs />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <ServicesSection onRequestService={openServiceQuote} />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <TestimonialsSection onSelectProduct={openProductPage} />
            </Suspense>
          </>
        )}
      </main>

      <Suspense fallback={null}>
        <Footer onNavigate={navigateTo} />
      </Suspense>

      {modalState.isOpen && (
        <Suspense fallback={null}>
          <QuoteModal
            isOpen={modalState.isOpen}
            initialItem={modalState.item}
            initialType={modalState.type}
            onClose={closeModal}
          />
        </Suspense>
      )}
    </div>
  );
}
