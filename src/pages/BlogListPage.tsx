import React from 'react';
import { BookOpen, Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/articles';
import { useLanguage } from '../i18n';
import { getPathForRoute } from '../routes';
import { getCloudinarySrcSet, getImageAltText, optimizeCloudinaryUrl } from '../utils/image';

interface BlogListPageProps {
  onBackHome: () => void;
  onSelectArticle: (slug: string) => void;
}

export default function BlogListPage({ onBackHome, onSelectArticle }: BlogListPageProps) {
  const { lang } = useLanguage();

  return (
    <div className="bg-[#FAF7F2] min-h-screen text-stone-900 pt-28 pb-20" id="blog-list-page">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-10">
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
          <span className="text-stone-900 font-semibold">
            {lang === 'en' ? 'Travel Journal' : 'Jurnal Wisata'}
          </span>
        </nav>

        {/* Page Header */}
        <header className="max-w-3xl space-y-4 border-b border-stone-200 pb-8">
          <div className="flex items-center gap-2">
            <BookOpen size={15} className="text-gold-700" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-gold-700 font-bold">
              {lang === 'en' ? 'Bali Travel Journal' : 'Artikel Wisata Bali'}
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-stone-900 font-medium tracking-wide leading-tight">
            {lang === 'en'
              ? 'Local Stories, Temple Etiquette & Ubud Travel Guides'
              : 'Kisah Lokal, Etika Pura & Panduan Wisata Ubud'}
          </h1>
          <p className="font-sans text-sm md:text-base text-stone-600 leading-relaxed">
            {lang === 'en'
              ? 'Insights written by our Ubud-based local hosts to help you explore Bali temples, Subak rice terraces, and hidden jungle waterfalls respectfully and at your own pace.'
              : 'Panduan perjalanan yang ditulis langsung oleh tim lokal kami di Ubud untuk membantu Anda menjelajahi pura kuno, terasering sawah Subak, dan air terjun Bali dengan nyaman.'}
          </p>
        </header>

        {/* Article Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {BLOG_ARTICLES.map((article) => {
            const title = lang === 'en' ? article.title : article.titleId;
            const excerpt = lang === 'en' ? article.excerpt : article.excerptId;
            const category = lang === 'en' ? article.category : article.categoryId;
            const readTime = lang === 'en' ? article.readTime : article.readTimeId;
            const articleHref = getPathForRoute('blog-detail', article.slug);

            return (
              <article
                key={article.id}
                className="group bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-gold-500/60 transition-all duration-300 flex flex-col"
              >
                <a
                  href={articleHref}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      onSelectArticle(article.slug);
                    }
                  }}
                  className="flex flex-col flex-grow focus:outline-none"
                >
                  <div className="relative h-56 overflow-hidden bg-stone-100">
                    <img
                      src={optimizeCloudinaryUrl(article.image, 640, 'auto:eco')}
                      srcSet={getCloudinarySrcSet(article.image, [400, 640, 800], 'auto:eco')}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      alt={article.imageAlt || getImageAltText(article.image, title, lang)}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${
                        article.imagePosition === 'lower'
                          ? 'object-[center_72%]'
                          : article.imagePosition === 'upper'
                            ? 'object-top'
                            : 'object-center'
                      }`}
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-stone-950/60 to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 text-stone-900 font-mono text-[10px] uppercase tracking-wider font-bold rounded-sm shadow-sm">
                      {category}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-grow space-y-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-stone-500">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} className="text-gold-600" />
                        <time dateTime={article.datePublished}>{article.datePublished}</time>
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} className="text-gold-600" />
                        <span>{readTime}</span>
                      </span>
                    </div>

                    <h2 className="font-serif text-xl text-stone-900 font-semibold leading-snug group-hover:text-gold-700 transition-colors">
                      {title}
                    </h2>

                    <p className="font-sans text-xs md:text-sm text-stone-600 leading-relaxed flex-grow">
                      {excerpt}
                    </p>

                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-mono uppercase tracking-wider font-bold text-gold-700 min-h-[48px]">
                      <span className="flex items-center gap-1.5 text-stone-500 font-normal normal-case tracking-normal">
                        <User size={12} className="text-gold-600" />
                        <span>{article.author}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span>{lang === 'en' ? 'Read Article' : 'Baca Artikel'}</span>
                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </span>
                    </div>
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
