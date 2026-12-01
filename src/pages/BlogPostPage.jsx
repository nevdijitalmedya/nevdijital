import { useState, useEffect } from 'react';
import SEO from '../components/SEO';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { getBlogPostBySlug } from '../data/blogPosts';

const API_URL = import.meta.env.VITE_PANEL_API_URL || '';

export default function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(() => getBlogPostBySlug(slug));
  const [loading] = useState(false);

  useEffect(() => {
    const handleLocalUpdate = () => {
      setPost(getBlogPostBySlug(slug));
    };
    window.addEventListener('nev_blog_updated', handleLocalUpdate);

    const fetchApiPost = async () => {
      if (!API_URL) return;
      try {
        const res = await fetch(`${API_URL}/blog.php?slug=${encodeURIComponent(slug)}`);
        if (res.ok) {
          const data = await res.json();
          if (data && !data.status && data.title) {
            setPost(data);
          }
        }
      } catch (err) {
        // Fallback
      }
    };

    fetchApiPost();

    return () => window.removeEventListener('nev_blog_updated', handleLocalUpdate);
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-[#F8F9FA] dark:bg-[#090D14] text-[#0F172A] dark:text-slate-100">
        <Header />
        <div className="flex justify-center items-center py-40">
          <div className="w-8 h-8 border-2 border-[#FFD23F] border-t-transparent rounded-full animate-spin"></div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-[#F8F9FA] dark:bg-[#090D14] text-[#0F172A] dark:text-slate-100">
        <Header />
        <div className="max-w-xl mx-auto text-center py-40 space-y-4 px-4">
          <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#FFD23F]/20 text-[#0F172A] dark:text-[#FFD23F] border border-[#FFD23F]/40">
            [404 // BULUNAMADI]
          </span>
          <h2 className="text-2xl font-display font-bold text-[#0F172A] dark:text-white">Yazı Bulunamadı</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">Aradığınız makale mevcut değil veya yayından kaldırılmış olabilir.</p>
          <div className="pt-2">
            <Link
              to="/blog"
              className="btn-ghost text-xs py-2.5 px-5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Tüm Makalelere Dön</span>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const imageSrc = post.featured_image || '/resimler/hizmetler/ai-otomasyon-sistemleri-chat.webp';
  const dateStr = new Date(post.published_at).toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] dark:bg-[#090D14] text-[#0F172A] dark:text-slate-100 selection:bg-[#FFD23F] selection:text-[#0F172A] transition-colors duration-300">
      <SEO
        title={`${post.seo_title || post.title} | NEV DİJİTAL Blog`}
        description={post.seo_description || post.excerpt}
      />

      <Header />

      <main className="flex-1 pt-28 sm:pt-36 pb-16">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link to="/blog" className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-[#FFD23F] transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>[GERİ // BLOG DİZİNİ]</span>
          </Link>

          <div className="space-y-4">
            <h1 className="text-2xl sm:text-4xl font-display font-bold text-[#0F172A] dark:text-white tracking-tight leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400 border-y border-[#E2E8F0] dark:border-white/10 py-3">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#FFD23F]" />
                <span>{dateStr}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#FFD23F]" />
                <span>{post.author_name || 'NEV DİJİTAL Teknik Ekip'}</span>
              </div>
              {post.category && (
                <>
                  <span>•</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFD23F]/20 text-[#0F172A] dark:text-[#FFD23F] border border-[#FFD23F]/40 text-[10px] uppercase font-bold">
                    {post.category}
                  </span>
                </>
              )}
            </div>
          </div>

          {imageSrc && (
            <div className="rounded-3xl overflow-hidden bg-slate-100 dark:bg-[#0B1528] border border-[#E2E8F0] dark:border-white/10 shadow-sm">
              <img
                src={imageSrc}
                alt={post.title}
                className="w-full h-auto max-h-[460px] object-cover"
              />
            </div>
          )}

          <div
            className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed space-y-4 text-sm sm:text-base pt-4"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="pt-8 border-t border-[#E2E8F0] dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-600 dark:text-slate-400 font-light">
              Özel yazılım, CRM/ERP API entegrasyonu ve yapay zekâ otomasyonları hakkında bilgi almak için ücretsiz sistem analizi talep edebilirsiniz.
            </div>
            <Link
              to="/on-analiz"
              className="btn-yellow text-xs py-2.5 px-5 shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ücretsiz Sistem Analizi</span>
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
