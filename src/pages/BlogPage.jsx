import { useState, useEffect } from 'react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import { Search, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { getBlogPosts } from '../data/blogPosts';

const API_URL = import.meta.env.VITE_PANEL_API_URL || '';

export default function BlogPage() {
  const [posts, setPosts] = useState(() => getBlogPosts());
  const [loading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleLocalUpdate = (e) => {
      if (e.detail) {
        setPosts(e.detail);
      } else {
        setPosts(getBlogPosts());
      }
    };
    window.addEventListener('nev_blog_updated', handleLocalUpdate);

    const fetchApiPosts = async () => {
      if (!API_URL) return;
      try {
        const res = await fetch(`${API_URL}/blog.php`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setPosts(data);
          }
        }
      } catch (err) {
        // API fallback
      }
    };

    fetchApiPosts();

    return () => window.removeEventListener('nev_blog_updated', handleLocalUpdate);
  }, []);

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (post.excerpt && post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] dark:bg-[#090D14] text-[#0F172A] dark:text-slate-100 selection:bg-[#FFD23F] selection:text-[#0F172A] transition-colors duration-300">
      <SEO
        title="Blog & Dijital Dönüşüm Rehberleri | NEV DİJİTAL"
        description="Yapay zekâ ajanları, CRM ve ERP API entegrasyonları, özel B2B yazılımlar ve n8n iş akışı otomasyonları hakkında teknik makaleler."
      />

      <Header />

      <main className="flex-1">
        {/* Intro */}
        <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 border-b border-[#E2E8F0] dark:border-white/10 bg-white dark:bg-[#0B1528] transition-colors duration-300">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F9FA] dark:bg-white/10 border border-[#E2E8F0] dark:border-white/15 text-slate-700 dark:text-slate-200 font-mono text-[11px] font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#FFD23F]" />
                <span>BİLGİ MERKEZİ // TEKNİK REHBERLER</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-[#0F172A] dark:text-white">
                Dijital Dönüşüm &amp; <span className="hl-yellow">Otomasyon Notları</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                İşletmenizin verimliliğini artıran yapay zekâ ajanları, ERP/CRM entegrasyon mimarileri ve webhook otomasyon senaryoları.
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Konu veya anahtar kelime ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#F8F9FA] dark:bg-white/[0.05] border border-[#E2E8F0] dark:border-white/10 rounded-xl text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FFD23F] transition-colors shadow-xs"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-[#FFD23F] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-20 text-xs font-mono text-slate-500 dark:text-slate-400">
              Arama kriterlerine uygun makale bulunamadı.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => {
                const imageSrc = post.featured_image || '/resimler/hizmetler/ai-otomasyon-sistemleri-chat.webp';
                const dateStr = new Date(post.published_at).toLocaleDateString('tr-TR', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                });

                return (
                  <article
                    key={post.id}
                    className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-white/10 hover:border-[#FFD23F] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-4 group"
                  >
                    <div className="space-y-3">
                      {imageSrc && (
                        <div className="h-48 w-full rounded-2xl bg-slate-100 dark:bg-[#0B1528] border border-[#E2E8F0] dark:border-white/10 overflow-hidden">
                          <img
                            src={imageSrc}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}

                      <div className="flex items-center gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                        <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                          <Calendar className="w-3 h-3" />
                          <span>{dateStr}</span>
                        </span>
                        <span>•</span>
                        <span className="font-semibold uppercase tracking-wider text-[#0F172A] dark:text-[#FFD23F]">
                          {post.category || 'AI & Otomasyon'}
                        </span>
                      </div>

                      <h2 className="text-lg font-display font-bold text-[#0F172A] dark:text-white leading-snug group-hover:text-amber-600 dark:group-hover:text-[#FFD23F] transition-colors">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 font-light">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E2E8F0] dark:border-white/5 flex items-center justify-between text-xs">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="text-[#0F172A] dark:text-[#FFD23F] font-bold hover:underline flex items-center gap-1 font-mono text-xs"
                      >
                        <span>İncele</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {post.read_time || '4 dk okuma'}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
