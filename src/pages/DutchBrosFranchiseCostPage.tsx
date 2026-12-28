import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { BreadcrumbSchema } from '../components/BreadcrumbSchema';
import { WebPageSchema } from '../components/WebPageSchema';
import { BlogFaqSchema } from '../components/BlogFaqSchema';
import { CTA } from '../components/CTA';
import { PageHero } from '../components/PageHero';
import { FIND_MATCH_URL, AXIANT_LINK_REL, PHONE_NUMBER, PHONE_HREF, SITE_URL, SITE_NAME, SITE_LOGO } from '../config';
import { getMeta } from '../staticMeta';
import '../styles/globals.css';
import '../styles/landing.css';
import '../styles/layout.css';
import '../styles/blog.css';

const PATH = '/dutch-bros-franchise-cost';
const H1 = "How Much Does a Dutch Bros Franchise Cost?";

/**
 * Facts come from Dutch Bros' support article "How do I franchise?" (dutchbros.com, fetched 2026-12-27),
 * the Dutch Bros Inc. Form 10-K for fiscal 2025 (filed 2026-02-13) and Form 10-Q for the quarter ended
 * September 30, 2026 (filed 2026-11-05), both fetched from sec.gov 2026-12-27. No franchise fee is quoted
 * because none is offered.
 */
const faqItems = [
  {
    q: "Can you buy a Dutch Bros franchise?",
    a: "No. Dutch Bros' support site says it no longer offers the option to franchise and that locations going forward are company-owned.",
  },
  {
    q: "How much does a Dutch Bros franchise cost?",
    a: "There is no Dutch Bros franchise for sale, so there is no franchise fee or startup cost to quote. Existing franchise partners from earlier years still run some shops.",
  },
  {
    q: "When did Dutch Bros stop franchising?",
    a: "Dutch Bros' fiscal 2025 Form 10-K says that since 2017 its focus has been a company-operated strategy, with all operators recruited from within the company.",
  },
  {
    q: "Are any Dutch Bros shops franchised?",
    a: "Yes. As of September 30, 2026, franchise partners ran 313 of 1,273 Dutch Bros shops, and the company ran the other 960.",
  },
  {
    q: "How do you become a Dutch Bros operator?",
    a: "Dutch Bros says regional operator positions go only to people inside the company with outstanding employment history who fit its culture. The path starts with a job at a shop.",
  },
  {
    q: "What drive-thru coffee franchises can I buy?",
    a: "Look for brands that sell franchises and publish a Franchise Disclosure Document. We cover 7 Brew and Dunkin' franchise costs from their current FDDs.",
  },
];

const articleLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: H1,
  datePublished: '2026-12-27',
  dateModified: '2026-12-27',
  url: `${SITE_URL}${PATH}`,
  mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${PATH}` },
  author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: { '@type': 'ImageObject', url: SITE_LOGO } },
};

export function DutchBrosFranchiseCostPage() {
  const meta = getMeta(PATH)!;
  return (
    <>
      <SeoHead
        title={meta.title}
        description={meta.description}
        canonicalPath={meta.canonicalPath}
        image={meta.image}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', path: '/' },
          { name: 'Franchise Financing', path: '/restaurant-franchise-financing' },
          { name: "Dutch Bros Franchise Cost", path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-27" dateModified="2026-12-27" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...articleLd, description: meta.description }) }} />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            Dutch Bros still has franchised shops, but it no longer sells new franchises. Here is what the company says, how many shops franchisees still run, and the real paths into a Dutch Bros job or a drive-thru coffee business of your own.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> You cannot buy a Dutch Bros franchise, so there is no franchise cost to quote. The company's support site says Dutch Bros no longer offers the option to franchise and that locations going forward are company-owned. Its 2025 annual report says it has focused on company-operated shops since 2017, with operators recruited from within. Long-time franchise partners still ran 313 of 1,273 shops as of September 30, 2026.
            </p>
          </div>
          <p>
            Opening a drive-thru coffee shop of your own? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>Does Dutch Bros Still Franchise?</h2>
            <p>
              No. Dutch Bros' support article on franchising says: "Dutch Bros no longer offers the option to franchise. Moving forward, all locations are company-owned." The company's fiscal 2025 Form 10-K says the same in investor terms: since 2017 its focus has been a company-operated strategy, with all operators recruited from within. Existing franchise partners can still open shops in their own markets, but the company expects most new shops each year to be company-operated.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Many Dutch Bros Shops Are Franchised?</h2>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>Date</th><th>Company-operated</th><th>Franchised</th><th>Total</th></tr>
                </thead>
                <tbody>
                  <tr><td>December 31, 2025</td><td>811</td><td>325</td><td>1,136 (25 states)</td></tr>
                  <tr><td>September 30, 2026</td><td>960</td><td>313</td><td>1,273 (27 states)</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Franchise partners opened 13 new shops in 2025, compared with 141 company-operated openings, according to the 10-K. The franchised share keeps shrinking as the company builds its own shops and sometimes buys back franchised ones.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do You Run a Dutch Bros Without Franchising?</h2>
            <p>
              Through a job. The support article says regional operator positions are offered only to people inside the company who have shown outstanding employment history and fit the culture. The 10-K adds that many franchise partners started as broistas. If owning a Dutch Bros is the goal, the path starts with a job at a shop.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Are Your Options for a Drive-Thru Coffee Business?</h2>
            <ul><li>Buy a drive-thru coffee franchise that is for sale. Brands that franchise must give you a Franchise Disclosure Document with their fees and startup costs. See our pages on <Link to="/7-brew-franchise-cost">7 Brew franchise cost</Link> and <Link to="/dunkin-franchise-cost">Dunkin' franchise cost</Link>.</li><li>Open an independent drive-thru or kiosk. See <Link to="/cost-to-open-a-coffee-shop">how much it costs to open a coffee shop</Link>, which includes drive-thru and kiosk ranges.</li><li>Build a career at Dutch Bros, since operators are picked from inside the company.</li></ul>
            <p>
              Still deciding? Our guide to <Link to="/blog/restaurant-franchise-vs-independent">franchise vs. independent restaurants</Link> walks through the trade-offs.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do You Pay for a Drive-Thru Coffee Shop?</h2>
            <p>
              The build-out, espresso equipment and site work are the big costs, and drive-thru pads often need site development too. See <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>, <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link> and <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link>, and test a payment against expected sales with the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link>.
            </p>
          </section>

          <section className="prose-block" id="faq">
            <h2>Frequently Asked Questions</h2>
            {faqItems.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </section>

          <section className="prose-block">
            <h2>Sources</h2>
            <ul>
              <li><a href="https://www.dutchbros.com/support/articles/how-do-i-franchise/" target="_blank" rel="noopener noreferrer">Dutch Bros, "How do I franchise?"</a>: no longer offers franchising; locations company-owned; regional operator roles offered within the company.</li>
              <li><a href="https://www.sec.gov/Archives/edgar/data/1866581/000186658126000006/bros-20251231.htm" target="_blank" rel="noopener noreferrer">Dutch Bros Inc., Form 10-K for fiscal 2025</a> (filed February 13, 2026): company-operated focus since 2017; existing franchise partners still opening shops; 811 company-operated and 325 franchised shops at December 31, 2025; 2025 openings.</li>
              <li><a href="https://www.sec.gov/Archives/edgar/data/1866581/000186658126000180/bros-20260930.htm" target="_blank" rel="noopener noreferrer">Dutch Bros Inc., Form 10-Q for the quarter ended September 30, 2026</a> (filed November 5, 2026): 1,273 shops in 27 states, 960 company-operated and 313 franchised.</li>
              <li>All sources checked December 27, 2026. Shop counts are as of the dates shown.</li>
            </ul>
            <p>
              This site is not affiliated with, endorsed by or sponsored by Dutch Bros. Brand names are trademarks of their owners.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Pick your path: a coffee franchise that publishes an FDD, your own drive-thru, or a career at Dutch Bros. Then price the site, building and equipment. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
