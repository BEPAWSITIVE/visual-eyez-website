import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  MessageCircle,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, DR_RAJEEV_CREDENTIALS, PageRoute } from '../data/visualEyezData';
import { BLOG_ARTICLES, GALLERY_PHOTOS, GalleryPhoto } from '../data/visualEyezContent';
import { CallMeBar } from '../components/HomeInteractiveTools';
import { ResilientImage, ShimmerButton } from '../components/ui/kokonut/MotionPrimitives';

interface GalleryAndBlogsPageProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenCallback: (ctx: string) => void;
}

const GALLERY_FILTERS: { id: 'all' | GalleryPhoto['category']; label: string }[] = [
  { id: 'all', label: `ALL PHOTOS (${GALLERY_PHOTOS.length})` },
  {
    id: 'clinical-care',
    label: `CLINICAL CARE & LABS (${
      GALLERY_PHOTOS.filter((p) => p.category === 'clinical-care').length
    })`,
  },
  {
    id: 'leadership',
    label: `LEADERSHIP & HONORS (${
      GALLERY_PHOTOS.filter((p) => p.category === 'leadership').length
    })`,
  },
  {
    id: 'workshops',
    label: `CONFERENCES & WORKSHOPS (${
      GALLERY_PHOTOS.filter((p) => p.category === 'workshops').length
    })`,
  },
];

export function GalleryAndBlogsPage({
  route,
  onNavigate,
  onOpenCallback,
}: GalleryAndBlogsPageProps) {
  // Gallery state
  const [galleryFilter, setGalleryFilter] = useState<'all' | GalleryPhoto['category']>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Blogs state
  const [blogCategory, setBlogCategory] = useState<string>('All Articles');
  const [copiedSlug, setCopiedSlug] = useState(false);

  const visiblePhotos =
    galleryFilter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === galleryFilter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? null : (i + 1) % visiblePhotos.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + visiblePhotos.length) % visiblePhotos.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, visiblePhotos.length]);

  /* ---------------- GALLERY VIEW ---------------- */
  if (route === '/gallery') {
    const activePhoto = lightboxIdx !== null ? visiblePhotos[lightboxIdx] : null;

    return (
      <div>
        <section className="bg-ve-navy text-white border-b border-slate-800">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Visual Eyez India · Clinical Labs &amp; Summits
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight">
              Clinic, Therapy &amp; Global Leadership Gallery
            </h1>
            <p className="text-base text-slate-300 max-w-2xl">
              Explore our vision therapy setups, synoptophore and VR dichoptic labs, low vision optical trials, and international optometry moments. Click any photo to inspect in the lightbox viewer.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {GALLERY_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setGalleryFilter(f.id);
                    setLightboxIdx(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    galleryFilter === f.id
                      ? 'bg-ve-blue text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-ve-surface">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
            <p className="text-xs font-semibold text-slate-500 tabular-nums">
              Showing {visiblePhotos.length} of {GALLERY_PHOTOS.length} photos
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visiblePhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group text-left overflow-hidden rounded-2xl border border-ve-border bg-white shadow-xs hover:border-ve-blue transition-all cursor-pointer"
                >
                  <div className="aspect-[16/11] overflow-hidden bg-ve-surface">
                    <ResilientImage
                      src={photo.src}
                      alt={photo.title}
                      fallbackTitle={photo.title}
                      className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-ve-blue-dark">
                      {photo.categoryLabel}
                    </p>
                    <h2 className="font-display text-base font-bold text-ve-ink">{photo.title}</h2>
                    <p className="text-xs text-ve-ink-muted line-clamp-2">{photo.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Lightbox Modal */}
        {activePhoto && lightboxIdx !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl border border-slate-700 bg-ve-navy text-white overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800">
                <p className="text-xs font-semibold text-sky-300 tabular-nums">
                  {activePhoto.title} · {lightboxIdx + 1} / {visiblePhotos.length}
                </p>
                <button
                  type="button"
                  aria-label="Close image viewer"
                  onClick={() => setLightboxIdx(null)}
                  className="rounded-lg bg-slate-800 p-1.5 text-slate-200 hover:bg-slate-700 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative bg-black flex items-center justify-center max-h-[68vh]">
                <ResilientImage
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  fallbackTitle={activePhoto.title}
                  className="max-h-[68vh] w-auto object-contain"
                />
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx - 1 + visiblePhotos.length) % visiblePhotos.length)
                  }
                  className="absolute left-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 text-white border border-white/20 hover:bg-ve-blue-dark cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % visiblePhotos.length)}
                  className="absolute right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 text-white border border-white/20 hover:bg-ve-blue-dark cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="px-5 py-4 text-xs sm:text-sm text-slate-300 bg-ve-navy-soft">
                {activePhoto.caption}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ---------------- BLOG ARTICLE DETAIL VIEW ---------------- */
  if (route.startsWith('/blog/')) {
    const slug = route.replace('/blog/', '');
    const articleIdx = BLOG_ARTICLES.findIndex((a) => a.slug === slug);
    const article = articleIdx >= 0 ? BLOG_ARTICLES[articleIdx] : BLOG_ARTICLES[0];
    const prevArticle = BLOG_ARTICLES[(articleIdx - 1 + BLOG_ARTICLES.length) % BLOG_ARTICLES.length];
    const nextArticle = BLOG_ARTICLES[(articleIdx + 1) % BLOG_ARTICLES.length];

    const handleCopy = () => {
      try {
        navigator.clipboard?.writeText(window.location.href);
      } catch {
        // ignore clipboard unavailability
      }
      setCopiedSlug(true);
      setTimeout(() => setCopiedSlug(false), 2000);
    };

    return (
      <div>
        <section className="bg-ve-navy text-white border-b border-slate-800">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <button type="button" onClick={() => onNavigate('/blogs')} className="hover:text-white cursor-pointer">
                Clinical Blog
              </button>
              <span>/</span>
              <span className="text-sky-300 font-semibold">{article.category}</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <span>{article.author}</span>
              <span>·</span>
              <span>{article.publishedDate}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href={buildWhatsAppUrl(`Read this Visual Eyez India clinical guide: ${article.title}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-ve-green px-3.5 py-1.5 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Share on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                {copiedSlug ? <Check className="h-3.5 w-3.5 text-ve-green" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedSlug ? 'Link Copied' : 'Copy Link'}</span>
              </button>
            </div>
          </div>
        </section>

        <section className="py-10 lg:py-14 bg-ve-surface">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <article className="lg:col-span-8 space-y-6">
              <div className="overflow-hidden rounded-2xl border border-ve-border bg-white aspect-[16/9]">
                <ResilientImage
                  src={article.image}
                  alt={article.title}
                  fallbackTitle={article.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="rounded-2xl border border-ve-blue/30 bg-white p-6 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
                  Key Takeaways
                </p>
                <ul className="space-y-1.5 text-sm text-ve-ink">
                  {article.keyTakeaways.map((k) => (
                    <li key={k} className="flex items-start gap-2">
                      <span className="text-ve-green font-bold">✓</span>
                      <span>{k}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-ve-border bg-white p-6 sm:p-8 space-y-6">
                {article.sections.map((sec, i) => (
                  <div key={sec.heading} id={`sec-${i}`} className="space-y-2 scroll-mt-28">
                    <h2 className="font-editorial text-2xl font-bold text-ve-ink">
                      {sec.heading}
                    </h2>
                    <p className="text-sm sm:text-base text-ve-ink-muted leading-relaxed">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-ve-border bg-white p-5 space-y-1">
                <p className="text-xs font-bold text-ve-blue-dark">Clinical Author</p>
                <p className="font-display text-base font-bold text-ve-ink">
                  {DR_RAJEEV_CREDENTIALS.name} ({DR_RAJEEV_CREDENTIALS.credentials})
                </p>
                <p className="text-xs text-ve-ink-muted">{DR_RAJEEV_CREDENTIALS.role}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate(`/blog/${prevArticle.slug}`)}
                  className="rounded-xl border border-ve-border bg-white p-4 text-left hover:border-ve-blue cursor-pointer"
                >
                  <p className="text-[11px] font-bold text-slate-500 inline-flex items-center gap-1">
                    <ArrowLeft className="h-3 w-3" /> Previous Article
                  </p>
                  <p className="text-sm font-bold text-ve-ink mt-1 line-clamp-2">
                    {prevArticle.title}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(`/blog/${nextArticle.slug}`)}
                  className="rounded-xl border border-ve-border bg-white p-4 text-right hover:border-ve-blue cursor-pointer"
                >
                  <p className="text-[11px] font-bold text-slate-500 inline-flex items-center gap-1">
                    Next Article <ArrowRight className="h-3 w-3" />
                  </p>
                  <p className="text-sm font-bold text-ve-ink mt-1 line-clamp-2">
                    {nextArticle.title}
                  </p>
                </button>
              </div>

              <CallMeBar
                contextLabel={`Blog: ${article.title}`}
                whatsappText={`Hello Visual Eyez India, I read "${article.title}" and would like to book an evaluation.`}
                onOpenCallback={onOpenCallback}
                onBookAppointment={() => onNavigate('/appointment')}
              />
            </article>

            {/* Sticky Sidebar TOC */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <div className="rounded-2xl border border-ve-border bg-white p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
                  In This Article
                </p>
                <ul className="space-y-2 text-xs sm:text-sm">
                  {article.sections.map((sec, i) => (
                    <li key={sec.heading}>
                      <a
                        href={`#sec-${i}`}
                        className="text-ve-ink-muted hover:text-ve-blue-dark font-medium"
                      >
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-ve-border bg-ve-navy text-white p-5 space-y-3">
                <p className="text-xs font-bold text-sky-300">Related Program</p>
                <p className="font-display text-lg font-bold">{article.relatedLabel}</p>
                <ShimmerButton
                  variant="secondary"
                  onClick={() => onNavigate(article.relatedRoute)}
                  className="w-full rounded-full text-xs"
                >
                  Open Hub →
                </ShimmerButton>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/blogs')}
                className="w-full rounded-xl border border-ve-border bg-white py-2.5 text-xs font-semibold text-ve-ink hover:bg-ve-blue-soft cursor-pointer"
              >
                ← Back to All Articles
              </button>
            </aside>
          </div>
        </section>
      </div>
    );
  }

  /* ---------------- BLOG INDEX VIEW (/blogs) ---------------- */
  const categories = ['All Articles', ...Array.from(new Set(BLOG_ARTICLES.map((b) => b.category)))];
  const filteredPosts =
    blogCategory === 'All Articles'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((b) => b.category === blogCategory);

  return (
    <div>
      <section className="bg-ve-navy text-white border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
            Evidence-Based Patient &amp; Parent Guides
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight">
            Visual Eyez Clinical Blog &amp; Research Notes
          </h1>
          <p className="text-base text-slate-300 max-w-2xl">
            Plain-language guides by Dr. Rajeev Prasad’s team on Amblyopia, Orthokeratology, Post-Stroke Neuro-Optometry, Low Vision optics, and Keratoconus.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setBlogCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  blogCategory === cat
                    ? 'bg-ve-blue text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-ve-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                onClick={() => onNavigate(`/blog/${post.slug}`)}
                className="group overflow-hidden rounded-2xl border border-ve-border bg-white flex flex-col justify-between cursor-pointer hover:border-ve-blue transition-all"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-ve-surface">
                    <ResilientImage
                      src={post.image}
                      alt={post.title}
                      fallbackTitle={post.title}
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-bold text-ve-blue-dark">{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-ve-ink group-hover:text-ve-blue-dark">
                      {post.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-ve-ink-muted line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 text-xs font-semibold text-ve-blue-dark">
                  Read full guide →
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
