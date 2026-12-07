import type { Metadata } from 'next';
import ScrollReveal from '@/components/ui/ScrollReveal';
import PageHeader from '@/components/ui/PageHeader';
import Icon from '@/components/ui/Icon';
import {
  bundles, interiorPackages, exteriorPackages, SITE, GIFT_VOUCHER,
  voucherWhatsAppUrl, voucherMailUrl,
} from '@/lib/data';
import { generateBreadcrumbSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'Gutscheine ▸ Fahrzeugaufbereitung verschenken',
  description: 'Fahrzeugaufbereitung als Gutschein verschenken ► Pflegepakete von STEINEGGER in Grafing ✓ Als PDF per Mail ✓ Ideal zu Weihnachten & Geburtstag ► Jetzt Gutschein anfragen!',
  alternates: {
    canonical: 'https://steinegger-fahrzeugaufbereitung.de/gutscheine',
  },
  openGraph: {
    title: 'Gutscheine ▸ Fahrzeugaufbereitung verschenken | STEINEGGER Grafing',
    description: 'Verschenk ein Auto wie neu: unsere Pflegepakete als Gutschein, bequem als PDF per Mail.',
  },
};

const steps = [
  { icon: 'redeem' as const, title: 'Paket aussuchen', text: 'Wähle das Pflegepaket, das zum Auto und zur beschenkten Person passt.' },
  { icon: 'chat' as const, title: 'Gutschein anfragen', text: 'Schreib uns kurz per WhatsApp oder e-mail, welches Paket es sein soll.' },
  { icon: 'mail' as const, title: GIFT_VOUCHER.delivery, text: GIFT_VOUCHER.deliveryLong },
];

export default function GutscheinePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Startseite', url: SITE.url },
    { name: 'Gutscheine', url: `${SITE.url}/gutscheine` },
  ]);

  const singlePackages = [
    ...interiorPackages.map((p) => ({ name: `Innenraum ${p.name}`, price: `ab ${p.prices.klein}` })),
    ...exteriorPackages.map((p) => ({ name: `Exterieur ${p.name}`, price: `ab ${p.prices.klein}` })),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <PageHeader
        label="Gutscheine"
        title="Verschenk ein Auto wie neu."
        description="Unsere Pflegepakete gibt es auch als Gutschein – das perfekte Geschenk für alle, die ihr Auto lieben. Bequem als PDF per Mail oder WhatsApp."
      />

      {/* ═══ SO FUNKTIONIERT'S ═══ */}
      <section className="section" style={{ paddingTop: 'var(--space-16)' }}>
        <div className="container">
          <div className="voucher-steps">
            {steps.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.1}>
                <div className="voucher-step">
                  <div className="voucher-step__icon"><Icon name={s.icon} /></div>
                  <span className="voucher-step__num">0{i + 1}</span>
                  <h2 className="voucher-step__title" style={{ fontFamily: 'var(--font-headline)' }}>{s.title}</h2>
                  <p className="voucher-step__text">{s.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <p className="voucher-steps__after">
            <Icon name="calendar_today" />
            Die beschenkte Person vereinbart danach einfach einen Termin mit uns.
          </p>
        </div>
      </section>

      {/* ═══ GUTSCHEIN-PAKETE ═══ */}
      <section className="section section--alt">
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', maxWidth: '40rem', margin: '0 auto var(--space-16)' }}>
              <h2 style={{ fontFamily: 'var(--font-headline)', fontSize: 'var(--text-5xl)', marginBottom: 'var(--space-4)' }}>Beliebte Geschenk-Pakete</h2>
              <p style={{ color: 'var(--color-on-surface-variant)' }}>{GIFT_VOUCHER.priceNote}</p>
            </div>
          </ScrollReveal>
          <div className="voucher-grid">
            {bundles.map((b, i) => (
              <ScrollReveal key={b.name} delay={i * 0.08}>
                <article className={`voucher-card${b.bestseller ? ' voucher-card--featured' : ''}`}>
                  <div className="voucher-card__ribbon" aria-hidden="true" />
                  <span className="voucher-card__label"><Icon name="redeem" /> Gutschein</span>
                  <h3 className="voucher-card__title" style={{ fontFamily: 'var(--font-headline)' }}>{b.name}</h3>
                  <p className="voucher-card__desc">{b.description}</p>
                  <div className="voucher-card__price" style={{ fontFamily: 'var(--font-headline)' }}>{b.price}</div>
                  <a href={voucherWhatsAppUrl(b.name)} target="_blank" rel="noopener noreferrer" className={`btn btn--full ${b.bestseller ? 'btn--primary' : 'btn--outline'}`}>
                    Gutschein anfragen
                  </a>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="voucher-singles">
              <h3 style={{ fontFamily: 'var(--font-headline)', fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-2)' }}>Oder ein einzelnes Paket verschenken</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-on-surface-variant)', marginBottom: 'var(--space-6)' }}>
                Auch alle Innen- und Außenpakete gibt es als Gutschein.
              </p>
              <ul className="voucher-singles__list">
                {singlePackages.map((p) => (
                  <li key={p.name}>
                    <a href={voucherWhatsAppUrl(p.name)} target="_blank" rel="noopener noreferrer" className="voucher-singles__item">
                      <span>{p.name}</span>
                      <span className="voucher-singles__price">{p.price}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="section">
        <div className="container bottom-cta">
          <ScrollReveal>
            <h2 className="bottom-cta__title" style={{ fontFamily: 'var(--font-headline)' }}>Nicht sicher, welches Paket passt?</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="bottom-cta__desc">Schreib uns einfach – wir helfen dir, das passende Geschenk zu finden.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', justifyContent: 'center' }}>
              <a href={voucherWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                <Icon name="chat" />
                Per WhatsApp anfragen
              </a>
              <a href={voucherMailUrl()} className="btn btn--secondary">
                <Icon name="mail" />
                Per e-mail anfragen
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
