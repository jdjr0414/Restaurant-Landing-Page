import { SeoHead } from '../components/SeoHead';
import { BreadcrumbSchema } from '../components/BreadcrumbSchema';
import { WebPageSchema } from '../components/WebPageSchema';
import { PageHero } from '../components/PageHero';
import { getMeta } from '../staticMeta';
import { LEGAL_DATE_ISO, LEGAL_LAST_UPDATED, PRIVACY_BLOCKS, PRIVACY_PATH, TERMS_BLOCKS, TERMS_PATH, type LegalBlock } from '../data/legalContent';
import '../styles/globals.css';
import '../styles/landing.css';
import '../styles/layout.css';

function LegalBody({ blocks }: { blocks: LegalBlock[] }) {
  return (
    <div className="legal-prose">
      {blocks.map((b, i) => {
        if (b.type === 'h2') return <h2 key={i}>{b.html}</h2>;
        if (b.type === 'p') return <p key={i} dangerouslySetInnerHTML={{ __html: b.html }} />;
        return (
          <ul key={i}>
            {b.items.map((li, j) => (
              <li key={j} dangerouslySetInnerHTML={{ __html: li }} />
            ))}
          </ul>
        );
      })}
    </div>
  );
}

function LegalPage({ path, h1, lede, blocks }: { path: string; h1: string; lede: string; blocks: LegalBlock[] }) {
  const meta = getMeta(path)!;
  return (
    <>
      <SeoHead title={meta.title} description={meta.description} canonicalPath={meta.canonicalPath} noindex={meta.noindex} />
      <BreadcrumbSchema items={[{ name: 'Home', path: '/' }, { name: h1, path }]} />
      <WebPageSchema name={h1} description={meta.description} urlPath={path} dateModified={LEGAL_DATE_ISO} />
      <PageHero />
      <main className="page-main">
        <div className="page-content">
          <h1 className="page-title">{h1}</h1>
          <p className="page-lead">{lede}</p>
          <p className="page-lead">Last updated: {LEGAL_LAST_UPDATED}</p>
          <LegalBody blocks={blocks} />
        </div>
      </main>
    </>
  );
}

export function PrivacyPolicyPage() {
  return <LegalPage path={PRIVACY_PATH} h1="Privacy Policy" lede="Your privacy is important to us" blocks={PRIVACY_BLOCKS} />;
}

export function TermsPage() {
  return <LegalPage path={TERMS_PATH} h1="Terms and Conditions" lede="Please read these terms carefully" blocks={TERMS_BLOCKS} />;
}
