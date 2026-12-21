import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer';

const DestinationGrid = lazy(() => import('./components/DestinationGrid'));
const ActivitySection = lazy(() => import('./components/ActivitySection'));
const ExperienceDetails = lazy(() => import('./components/ExperienceDetails'));
const GallerySection = lazy(() => import('./components/GallerySection'));
const ReviewsSection = lazy(() => import('./components/ReviewsSection'));
const TravelArticlesSection = lazy(() => import('./components/TravelArticlesSection'));
const BookingModal = lazy(() => import('./components/BookingModal'));
const CustomTourTeaser = lazy(() => import('./components/CustomTourTeaser'));
const CookieNotice = lazy(() => import('./components/CookieNotice'));

// Multi-page components (lazy-loaded per route)
const TourCatalog = lazy(() => import('./components/TourCatalog'));
const TourDetailPage = lazy(() => import('./components/TourDetailPage'));
const CustomTourSection = lazy(() => import('./components/CustomTourSection'));
const ThankYouPage = lazy(() => import('./components/ThankYouPage'));
const AboutSection = lazy(() => import('./components/AboutSection'));
const WhyUsSection = lazy(() => import('./components/WhyUsSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const NotFoundPage = lazy(() => import('./components/NotFoundPage'));
const BlogListPage = lazy(() => import('./pages/BlogListPage'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));

import { BookingDetails, SubmittedBooking } from './types';
import { EXPERIENCES, getHeroExperiences } from './data';
import { BLOG_ARTICLES } from './data/articles';
import { LanguageProvider, useLanguage } from './i18n';
import SEOHead from './components/SEOHead';
import {
  AppPage,
  getPageSeoConfig,
  getPathForRoute,
  parsePathname,
} from './routes';

interface AppProps {
  initialPath?: string;
}

function AppContent({ initialPath }: AppProps) {
  const { lang } = useLanguage();
  const resolvedPath =
    initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const initialRoute = parsePathname(resolvedPath);

  const [activePage, setActivePage] = useState<AppPage>(initialRoute.page);
  const [heroActiveIndex, setHeroActiveIndex] = useState<number>(0);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [preSelectedExperienceId, setPreSelectedExperienceId] = useState<string>(
    initialRoute.experienceId || EXPERIENCES[0]?.id || 'snorkeling-waterfall'
  );
  const [selectedDetailExperienceId, setSelectedDetailExperienceId] = useState<string>(
    initialRoute.experienceId || EXPERIENCES[0]?.id || 'snorkeling-waterfall'
  );
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string>(
    initialRoute.articleSlug || BLOG_ARTICLES[0]?.slug || 'ancient-village-temples-ubud'
  );
  const [submittedBooking, setSubmittedBooking] = useState<SubmittedBooking | null>(null);

  // Navigate to a named route (/, /paket-tour, /<tour-slug>, /blog, /blog/<slug>, etc.) with History API sync
  const navigateTo = useCallback(
    (page: AppPage, itemId?: string, replace = false) => {
      if (page === 'blog-detail') {
        if (itemId) setSelectedBlogSlug(itemId);
      } else if (itemId) {
        setSelectedDetailExperienceId(itemId);
      }
      setActivePage(page);

      const resolvedItemId =
        page === 'blog-detail'
          ? itemId || selectedBlogSlug
          : itemId || (page === 'tour-detail' ? selectedDetailExperienceId : undefined);
      const targetPath = getPathForRoute(page, resolvedItemId);

      try {
        if (window.location.pathname !== targetPath) {
          if (replace) {
            window.history.replaceState({ page, itemId: resolvedItemId }, '', targetPath);
          } else {
            window.history.pushState({ page, itemId: resolvedItemId }, '', targetPath);
          }
        }
      } catch {
        // Ignore history restriction errors if running in restricted context
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [selectedDetailExperienceId, selectedBlogSlug]
  );

  // Normalize alias paths and listen for browser Back/Forward buttons
  useEffect(() => {
    try {
      const normalizedPath = getPathForRoute(
        initialRoute.page,
        initialRoute.articleSlug || initialRoute.experienceId
      );
      if (window.location.pathname !== normalizedPath) {
        window.history.replaceState(
          {
            page: initialRoute.page,
            experienceId: initialRoute.experienceId,
            articleSlug: initialRoute.articleSlug,
          },
          '',
          normalizedPath
        );
      }
    } catch {
      // Ignore history restriction errors
    }

    const handlePopState = () => {
      const parsed = parsePathname(window.location.pathname);
      const canonicalPath = getPathForRoute(
        parsed.page,
        parsed.articleSlug || parsed.experienceId
      );
      try {
        if (window.location.pathname !== canonicalPath) {
          window.history.replaceState(
            {
              page: parsed.page,
              experienceId: parsed.experienceId,
              articleSlug: parsed.articleSlug,
            },
            '',
            canonicalPath
          );
        }
      } catch {
        // Ignore history restriction errors
      }
      if (parsed.experienceId) {
        setSelectedDetailExperienceId(parsed.experienceId);
      }
      if (parsed.articleSlug) {
        setSelectedBlogSlug(parsed.articleSlug);
      }
      setActivePage(parsed.page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const seoConfig = getPageSeoConfig(
    activePage,
    lang,
    activePage === 'tour-detail' ? selectedDetailExperienceId : undefined,
    activePage === 'blog-detail' ? selectedBlogSlug : undefined
  );

  // Open booking modal preselected with a specific experience
  const handleOpenBooking = (experienceId: string) => {
    setPreSelectedExperienceId(experienceId);
    setIsBookingOpen(true);
  };

  // General booking click (pre-select current active experience in hero)
  const handleGeneralBookNow = () => {
    const heroList = getHeroExperiences('en');
    if (activePage === 'home') {
      const currentId =
        heroList[heroActiveIndex]?.id ||
        heroList[0]?.id ||
        EXPERIENCES[0]?.id;
      handleOpenBooking(currentId);
    } else if (activePage === 'tour-detail') {
      handleOpenBooking(selectedDetailExperienceId);
    } else {
      handleOpenBooking(heroList[0]?.id || EXPERIENCES[0]?.id);
    }
  };

  const handleBookingSuccess = (booking: BookingDetails) => {
    console.log('GoUbudTrip booking finalized:', booking);
  };

  // Open dedicated Tour Detail Page with named URL slug (e.g. /ubud-jungle-swing-balinese-spa)
  const handleViewDetails = (expId: string) => {
    navigateTo('tour-detail', expId);
  };

  // Redirect to Thank You Page once booking is submitted to WhatsApp
  const handleEmailBookingRedirect = (booking: SubmittedBooking) => {
    setSubmittedBooking(booking);
    navigateTo('thankyou');
  };

  const handleNavigateToContact = () => {
    navigateTo('contact');
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#FAF7F2] text-stone-900 font-sans selection:bg-gold-500/20 selection:text-stone-900">
      <SEOHead {...seoConfig} />

      {/* 1. Universal Luxury Navbar */}
      <Navbar
        activePage={activePage}
        setActivePage={(page) => navigateTo(page)}
        onBookNow={handleGeneralBookNow}
      />

      {/* 2. Page Content Switcher Router */}
      <main className="min-h-[80vh]">
        {activePage === 'home' && (
          <div className="animate-fade-in">
            {/* Showstopper Hero Carousel (renders synchronously for instant LCP) */}
            <HeroSection
              activeIndex={heroActiveIndex}
              setActiveIndex={setHeroActiveIndex}
              onExploreClick={(exp) => handleOpenBooking(exp.id)}
              onBookNowClick={handleGeneralBookNow}
              onViewDetails={handleViewDetails}
            />

            <Suspense fallback={<div className="min-h-[400px] bg-[#FAF7F2]" aria-hidden="true" />}>
              {/* Welcome & Curated Ubud Destination Photos */}
              <DestinationGrid
                onLearnMoreAbout={() => navigateTo('about')}
                onViewDetails={handleViewDetails}
              />

              {/* Premium Outdoor Adventure & Wilderness Activities */}
              <ActivitySection
                onBookNow={handleOpenBooking}
                onViewDetails={handleViewDetails}
                onBrowseTours={() => navigateTo('tours')}
              />

              {/* Signature Activity Section */}
              <ExperienceDetails
                onBookNow={handleOpenBooking}
                onViewDetails={handleViewDetails}
                onCustomizeTour={() => navigateTo('custom-tour')}
                onBrowseTours={() => navigateTo('tours')}
              />

              {/* Compact Custom Tour Teaser (links to /custom-tour) */}
              <CustomTourTeaser onCustomizeTour={() => navigateTo('custom-tour')} />

              {/* Testimonials Review section */}
              <ReviewsSection />

              {/* Bali Travel Articles at Bottom */}
              <TravelArticlesSection
                onSelectArticle={(slug) => navigateTo('blog-detail', slug)}
                onViewAllArticles={() => navigateTo('blog')}
              />
            </Suspense>
          </div>
        )}

        {activePage !== 'home' && (
          <Suspense fallback={<div className="min-h-[60vh] bg-[#FAF7F2]" aria-hidden="true" />}>
            {activePage === 'tours' && (
              <div className="animate-fade-in">
                <TourCatalog
                  onBookNow={handleOpenBooking}
                  onViewDetails={handleViewDetails}
                  onCustomizeTour={() => navigateTo('custom-tour')}
                />
              </div>
            )}

            {activePage === 'custom-tour' && (
              <div className="animate-fade-in">
                <CustomTourSection
                  onSubmitEmailBooking={handleEmailBookingRedirect}
                  isStandalonePage
                  onBackHome={() => navigateTo('home')}
                />
              </div>
            )}

            {activePage === 'tour-detail' && (
              <div className="animate-fade-in">
                <TourDetailPage
                  experienceId={selectedDetailExperienceId}
                  onBackToTours={() => navigateTo('tours')}
                  onBackHome={() => navigateTo('home')}
                  onSelectExperience={handleViewDetails}
                  onSubmitEmailBooking={handleEmailBookingRedirect}
                  onOpenFullModal={handleOpenBooking}
                  onCustomizeTour={() => navigateTo('custom-tour')}
                />
              </div>
            )}

            {activePage === 'thankyou' && (
              <div className="animate-fade-in">
                <ThankYouPage
                  booking={submittedBooking}
                  onBackHome={() => navigateTo('home')}
                  onBrowseTours={() => navigateTo('tours')}
                />
              </div>
            )}

            {activePage === 'about' && (
              <div className="animate-fade-in">
                <AboutSection
                  onBookNow={handleGeneralBookNow}
                  onBrowseTours={() => navigateTo('tours')}
                />
              </div>
            )}

            {activePage === 'gallery' && (
              <div className="animate-fade-in">
                <GallerySection
                  onBookNow={handleGeneralBookNow}
                  onBrowseTours={() => navigateTo('tours')}
                />
              </div>
            )}

            {activePage === 'whyus' && (
              <div className="animate-fade-in">
                <WhyUsSection onNavigateToContact={handleNavigateToContact} />
              </div>
            )}

            {activePage === 'contact' && (
              <div className="animate-fade-in">
                <ContactSection />
              </div>
            )}

            {activePage === 'blog' && (
              <div className="animate-fade-in">
                <BlogListPage
                  onBackHome={() => navigateTo('home')}
                  onSelectArticle={(slug) => navigateTo('blog-detail', slug)}
                />
              </div>
            )}

            {activePage === 'blog-detail' && (
              <div className="animate-fade-in">
                <BlogDetailPage
                  articleSlug={selectedBlogSlug}
                  onBackHome={() => navigateTo('home')}
                  onBackToBlog={() => navigateTo('blog')}
                  onSelectTour={handleViewDetails}
                  onSelectArticle={(slug) => navigateTo('blog-detail', slug)}
                  onNavigatePage={(page) => navigateTo(page)}
                />
              </div>
            )}

            {activePage === 'not-found' && (
              <div className="animate-fade-in">
                <NotFoundPage
                  onBackHome={() => navigateTo('home')}
                  onBrowseTours={() => navigateTo('tours')}
                />
              </div>
            )}
          </Suspense>
        )}
      </main>

      {/* 3. Universal Coordinates Footer */}
      <Footer
        onNavigate={(page) => navigateTo(page)}
        onSelectExperience={handleViewDetails}
      />

      {/* 4. The Dynamic Booking & Checkout Modal System (loaded only when opened) */}
      {isBookingOpen && (
        <Suspense fallback={null}>
          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
            initialExperienceId={preSelectedExperienceId}
            onBookingSuccess={handleBookingSuccess}
          />
        </Suspense>
      )}

      {/* 5. Non-intrusive Cookie Notice */}
      <Suspense fallback={null}>
        <CookieNotice />
      </Suspense>

    </div>
  );
}

export default function App({ initialPath }: AppProps = {}) {
  return (
    <LanguageProvider>
      <AppContent initialPath={initialPath} />
    </LanguageProvider>
  );
}
