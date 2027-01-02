import React from 'react';
import { ArrowLeft, ArrowRight, Calendar, Clock, Compass, User } from 'lucide-react';
import { getBlogArticleBySlug, BLOG_ARTICLES } from '../data/articles';
import { getExperiences, formatPrice } from '../data';
import { useLanguage } from '../i18n';
import { AppPage, getPathForRoute } from '../routes';
import { getCloudinarySrcSet, getImageAltText, optimizeCloudinaryUrl } from '../utils/image';

interface BlogDetailPageProps {
  articleSlug: string;
  onBackHome: () => void;
  onBackToBlog: () => void;
  onSelectTour: (experienceId: string) => void;
  onSelectArticle: (slug: string) => void;
  onNavigatePage?: (page: AppPage) => void;
}

export default function BlogDetailPage({
  articleSlug,
  onBackHome,
  onBackToBlog,
  onSelectTour,
  onSelectArticle,
  onNavigatePage,
}: BlogDetailPageProps) {
  const { lang } = useLanguage();
  const article = getBlogArticleBySlug(articleSlug) || BLOG_ARTICLES[0];
  const experiences = getExperiences(lang);
  const relatedTour =
    experiences.find((exp) => exp.id === article.relatedTourId) || experiences[0];
  const relatedTourPath = `/${article.relatedTourSlug}`;

  const title = lang === 'en' ? article.title : article.titleId;
  const category = lang === 'en' ? article.category : article.categoryId;
  const readTime = lang === 'en' ? article.readTime : article.readTimeId;
  const sections = lang === 'en' ? article.content : article.contentId;
  const otherArticles = BLOG_ARTICLES.filter((item) => item.slug !== article.slug);

  const renderInlineLinks = (text: string) => {
    const linkPattern = /\[([^\]]+)\]\((\/[^)]*)\)/g;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = linkPattern.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }
      const label = match[1];
      const href = match[2];
      parts.push(
        <a
          key={`${href}-${match.index}`}
          href={href}
          onClick={(e) => {
            if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
              if (href === '/') {
                e.preventDefault();
                onBackHome();
              } else if (href === '/custom-tour' && onNavigatePage) {
                e.preventDefault();
                onNavigatePage('custom-tour');
              } else if (href === '/paket-tour' && onNavigatePage) {
                e.preventDefault();
                onNavigatePage('tours');
              } else if (href === '/half-day-bali-tour') {
                e.preventDefault();
                onSelectTour('half-day-bali-temple-waterfall-terraces');
              }
            }
          }}
          className="text-gold-700 hover:text-gold-800 underline decoration-gold-600/75 decoration-2 underline-offset-4 font-semibold transition-colors"
        >
          {label}
        </a>
      );
      lastIndex = linkPattern.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts.length > 0 ? parts : text;
  };

  return (
    <article
      className="bg-[#FAF7F2] min-h-screen text-stone-900 pt-28 pb-20"
      id="blog-detail-page"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-10 space-y-8">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono text-stone-600"
        >
          <a
            href={getPathForRoute('home')}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onBackHome();
              }
            }}
            className="min-h-[48px] md:min-h-0 inline-flex items-center hover:text-gold-700 transition-colors"
          >
            {lang === 'en' ? 'Home' : 'Beranda'}
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={getPathForRoute('blog')}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onBackToBlog();
              }
            }}
            className="min-h-[48px] md:min-h-0 inline-flex items-center hover:text-gold-700 transition-colors"
          >
            {lang === 'en' ? 'Travel Journal' : 'Jurnal Wisata'}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-stone-900 font-semibold truncate max-w-[240px] sm:max-w-md">
            {title}
          </span>
        </nav>

        {/* Article Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider text-gold-700 font-bold">
            <span>{category}</span>
            <span className="text-stone-400">•</span>
            <span className="inline-flex items-center gap-1 text-stone-600 normal-case tracking-normal font-medium">
              <Clock size={13} className="text-gold-600" />
              <span>{readTime}</span>
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-[42px] text-stone-900 font-medium tracking-wide leading-tight">
            {title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-stone-600 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <User size={13} className="text-gold-600" />
              <span>{article.author}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={13} className="text-gold-600" />
              <span>
                {lang === 'en' ? 'Published:' : 'Terbit:'}{' '}
                <time dateTime={article.datePublished}>{article.datePublished}</time>
              </span>
            </span>
            <span className="text-stone-500">
              ({lang === 'en' ? 'Updated:' : 'Diperbarui:'}{' '}
              <time dateTime={article.dateModified}>{article.dateModified}</time>)
            </span>
          </div>
        </header>

        {/* Featured Cover Image */}
        <figure className="rounded-xl overflow-hidden border border-stone-200 shadow-md bg-stone-200">
          <img
            src={optimizeCloudinaryUrl(article.image, 1024, 'auto:good')}
            srcSet={getCloudinarySrcSet(article.image, [480, 768, 1024], 'auto:good')}
            sizes="(max-width: 768px) 100vw, 896px"
            alt={article.imageAlt || getImageAltText(article.image, title, lang)}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            className={`w-full h-[240px] sm:h-[360px] md:h-[420px] object-cover ${
              article.imagePosition === 'lower'
                ? 'object-[center_72%]'
                : article.imagePosition === 'upper'
                  ? 'object-top'
                  : 'object-center'
            }`}
          />
        </figure>

        {/* Structured Article Body */}
        <div className="space-y-8 pt-2">
          {sections.map((section, idx) => (
            <section key={idx} className="space-y-3.5">
              {section.heading && (
                <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 font-medium tracking-wide leading-snug">
                  {section.heading}
                </h2>
              )}
              {section.blocks && section.blocks.length > 0 ? (
                <div className="space-y-4 font-sans text-sm sm:text-base text-stone-700 leading-relaxed">
                  {section.blocks.map((block, bIdx) => {
                    if (block.type === 'h3') {
                      return (
                        <h3
                          key={bIdx}
                          className="font-serif text-xl sm:text-2xl text-stone-900 font-medium tracking-wide pt-2"
                        >
                          {block.text}
                        </h3>
                      );
                    }
                    if (block.type === 'ul') {
                      return (
                        <ul key={bIdx} className="list-disc pl-6 space-y-2">
                          {block.items.map((item, iIdx) => (
                            <li key={iIdx}>
                              {item.label && (
                                <strong className="font-semibold text-stone-900">
                                  {item.label}{' '}
                                </strong>
                              )}
                              {renderInlineLinks(item.text)}
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    if (block.type === 'image') {
                      const isWide = block.maxWidth === 450;
                      return (
                        <figure
                          key={bIdx}
                          className={`my-6 mx-auto w-full ${isWide ? 'max-w-[450px]' : 'max-w-[400px]'}`}
                        >
                          <img
                            src={optimizeCloudinaryUrl(block.src, isWide ? 900 : 800, 'auto:good')}
                            srcSet={getCloudinarySrcSet(
                              block.src,
                              isWide ? [450, 720, 900] : [400, 640, 800],
                              'auto:good'
                            )}
                            sizes={
                              isWide
                                ? '(max-width: 498px) 100vw, 450px'
                                : '(max-width: 448px) 100vw, 400px'
                            }
                            alt={block.alt}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-auto block rounded-xl border border-stone-200 shadow-md bg-stone-100"
                          />
                          {block.caption && (
                            <figcaption className="mt-2.5 text-center font-sans text-xs text-stone-600 italic leading-relaxed">
                              {block.caption}
                            </figcaption>
                          )}
                        </figure>
                      );
                    }
                    return <p key={bIdx}>{renderInlineLinks(block.text)}</p>;
                  })}
                </div>
              ) : (
                <div className="space-y-4 font-sans text-sm sm:text-base text-stone-700 leading-relaxed">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{renderInlineLinks(paragraph)}</p>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Related Tour Package CTA Box */}
        {relatedTour && (
          <aside className="bg-[#F3EDE2] border border-gold-600/35 rounded-xl p-6 sm:p-8 shadow-sm space-y-5 mt-10">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-gold-700 font-bold">
              <Compass size={14} />
              <span>
                {lang === 'en' ? 'Recommended Private Tour' : 'Rekomendasi Paket Tour Privat'}
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <img
                  src={optimizeCloudinaryUrl(relatedTour.cardImage, 240, 'auto:eco')}
                  alt={getImageAltText(relatedTour.cardImage, relatedTour.title, lang)}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 rounded-lg object-cover border border-stone-200 flex-shrink-0"
                />
                <div className="space-y-1.5">
                  <h2 className="font-serif text-xl sm:text-2xl text-stone-900 font-medium">
                    {relatedTour.title}
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {relatedTour.shortDesc}
                  </p>
                  <p className="font-mono text-xs text-gold-700 font-bold">
                    {relatedTour.duration} • {lang === 'en' ? 'From' : 'Mulai'}{' '}
                    {formatPrice(relatedTour.pricePerPerson, relatedTour.currency || 'USD')}/pax
                  </p>
                </div>
              </div>

              <a
                href={relatedTourPath}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    onSelectTour(relatedTour.id);
                  }
                }}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-gold-600 hover:bg-gold-500 text-white font-mono text-xs uppercase tracking-[0.18em] font-bold px-6 py-3.5 rounded-sm shadow-sm transition-colors flex-shrink-0"
              >
                <span>{lang === 'en' ? 'View Tour Package' : 'Lihat Paket Tour'}</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </aside>
        )}

        {/* More Articles + Back Link */}
        <div className="pt-8 border-t border-stone-200 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-xl text-stone-900 font-medium">
              {lang === 'en' ? 'More From Travel Journal' : 'Artikel Lainnya'}
            </h2>
            <a
              href={getPathForRoute('blog')}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onBackToBlog();
                }
              }}
              className="min-h-[48px] inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold text-gold-700 hover:text-gold-800 transition-colors"
            >
              <ArrowLeft size={14} />
              <span>{lang === 'en' ? 'All Travel Articles' : 'Semua Artikel Wisata'}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherArticles.map((item) => (
              <a
                key={item.id}
                href={getPathForRoute('blog-detail', item.slug)}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    onSelectArticle(item.slug);
                  }
                }}
                className="min-h-[48px] bg-white border border-stone-200 hover:border-gold-500/60 rounded-lg p-4 flex items-center justify-between gap-3 transition-colors group"
              >
                <div className="space-y-1">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-gold-700 font-bold">
                    {lang === 'en' ? item.category : item.categoryId}
                  </span>
                  <span className="block font-serif text-base text-stone-900 group-hover:text-gold-700 font-medium leading-snug transition-colors">
                    {lang === 'en' ? item.title : item.titleId}
                  </span>
                </div>
                <ArrowRight
                  size={15}
                  className="text-gold-700 flex-shrink-0 group-hover:translate-x-1 transition-transform"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
