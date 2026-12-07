import { useEffect } from 'react';

const SEO = ({ title, description }) => {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
    if (description) {
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      } else {
        const meta = document.createElement('meta');
        meta.name = 'description';
        meta.content = description;
        document.head.appendChild(meta);
      }
    }

    const schemaId = 'nev-digital-transformation-schema';
    let scriptTag = document.getElementById(schemaId);
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = schemaId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "NEV DİJİTAL",
      "url": "https://nevdijital.com",
      "logo": "https://nevdijital.com/resimler/nev-dijital-logo-v2.png",
      "telephone": "+905433619239",
      "email": "info@nevdijital.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "İstanbul",
        "addressCountry": "TR"
      },
      "description": "NEV DİJİTAL; CRM ve teklif takip sistemleri, ERP/muhasebe API entegrasyonları, şirkete özel yazılım, bayi portalları ve 7/24 AI iş akışı otomasyonları sunan dijital dönüşüm ve yazılım ajansıdır.",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "NEV DİJİTAL Dijital Dönüşüm & Özel Yazılım Hizmet Kataloğu",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "CRM & Teklif Takip Sistemleri" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "ERP / Muhasebe API Entegrasyonları" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Şirkete Özel Yazılım, Bayi Portalları & SaaS" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Yapay Zekâ Ajanları & İş Akışı Otomasyonları" } }
        ]
      }
    };

    scriptTag.textContent = JSON.stringify(structuredData);
  }, [title, description]);

  return null;
};

export default SEO;
