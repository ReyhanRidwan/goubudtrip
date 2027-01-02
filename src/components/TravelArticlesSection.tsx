import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Clock, ArrowRight, Calendar } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/articles';
import { useLanguage } from '../i18n';
import { getPathForRoute } from '../routes';
import { getCloudinarySrcSet, getImageAltText, optimizeCloudinaryUrl } from '../utils/image';

interface TravelArticlesSectionProps {
  onSelectArticle?: (slug: string) => void;
  onViewAllArticles?: () => void;
}

export default function TravelArticlesSection({
  onSelectArticle,
  onViewAllArticles,
}: TravelArticlesSectionProps) {
  const { lang } = useLanguage();
  const featuredArticles = [...BLOG_ARTICLES]
    .map((article, index) => ({ article, index }))
    .sort((a, b) => {
      const dateCompare = b.article.datePublished.localeCompare(a.article.datePublished);
      return dateCompare !== 0 ? dateCompare : b.index - a.index;
    })
    .slice(0, 3)
    .map(({ article }) => article);
  const remainingCount = Math.max(0, BLOG_ARTICLES.length - featuredArticles.length);

  return (
    <section
      id="bali-travel-articles"
      className="py-20 px-4 md:px-8 bg-[#F3EDE2] border-t border-stone-200"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen size={14} className="text-gold-700" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-gold-700 font-bold">
                {lang === 'en' ? 'Bali Travel Journal' : 'Artikel Wisata Bali'}
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl text-stone-900 font-medium tracking-wide">
              {lang === 'en'
                ? 'Stories, Culture & Travel Tips Around Ubud'
                : 'Inspirasi, Budaya & Tips Wisata di Bali Ubud'}
            </h2>
          </div>

          <a
            href={getPathForRoute('blog')}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && onViewAllArticles) {
                e.preventDefault();
                onViewAllArticles();
              }
            }}
            className="min-h-[48px] inline-flex items-center gap-2 px-5 py-2.5 rounded-sm border border-gold-600/60 bg-white/80 hover:bg-gold-600 text-stone-800 hover:text-white text-xs font-mono uppercase tracking-wider font-bold transition-all self-start sm:self-auto"
          >
            <span>{lang === 'en' ? 'View All Articles' : 'Lihat Semua Artikel'}</span>
            <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredArticles.map((article, idx) => {
            const title = lang === 'en' ? article.title : article.titleId;
            const excerpt = lang === 'en' ? article.excerpt : article.excerptId;
            const category = lang === 'en' ? article.category : article.categoryId;
            const readTime = lang === 'en' ? article.readTime : article.readTimeId;
            const articleHref = getPathForRoute('blog-detail', article.slug);

            return (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-gold-500/60 transition-all duration-300 flex flex-col"
              >
                <a
                  href={articleHref}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && onSelectArticle) {
                      e.preventDefault();
                      onSelectArticle(article.slug);
                    }
                  }}
                  className="flex flex-col flex-grow cursor-pointer"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={optimizeCloudinaryUrl(article.image, 640)}
                      srcSet={getCloudinarySrcSet(article.image, [400, 640, 800])}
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
                    <div className="flex items-center gap-3 text-[11px] font-mono text-stone-500">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} className="text-gold-600" />
                        <time dateTime={article.datePublished}>{article.datePublished}</time>
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} className="text-gold-600" />
                        {readTime}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg md:text-xl text-stone-900 font-semibold leading-snug group-hover:text-gold-700 transition-colors">
                      {title}
                    </h3>

                    <p className="font-sans text-xs md:text-sm text-stone-600 leading-relaxed line-clamp-3 flex-grow">
                      {excerpt}
                    </p>

                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-mono uppercase tracking-wider font-bold text-gold-700 min-h-[48px]">
                      <span>{lang === 'en' ? 'Read Full Article' : 'Baca Selengkapnya'}</span>
                      <ArrowRight
                        size={14}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </div>
                </a>
              </motion.article>
            );
          })}
        </div>

        {remainingCount > 0 && (
          <div className="mt-10 text-center">
            <a
              href={getPathForRoute('blog')}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && onViewAllArticles) {
                  e.preventDefault();
                  onViewAllArticles();
                }
              }}
              className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-sm bg-gold-600 hover:bg-gold-700 text-white font-mono text-xs uppercase tracking-[0.18em] font-bold shadow-sm hover:shadow-md transition-all"
            >
              <span>
                {lang === 'en'
                  ? `Read ${remainingCount} More Articles on Our Blog`
                  : `Baca ${remainingCount} Artikel Lainnya di Blog`}
              </span>
              <ArrowRight size={15} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
