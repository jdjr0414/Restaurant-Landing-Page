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

const PATH = '/taco-bell-franchise-cost';
const H1 = "How Much Does a Taco Bell Franchise Cost?";

/**
 * Figures come from the Taco Bell Franchisor, LLC Traditional Franchise Disclosure Document issued
 * March 26, 2026 (cover page, Items 5, 6, 7, 17, 19 and 20; Minnesota CARDS file 35608-202603-07) and the
 * Taco Bell Express FDD issued March 26, 2026 (cover, Items 5 and 6; CARDS file 35630-202603-10), both fetched
 * 2026-12-27, plus the net worth, liquidity and experience requirements on tacobell.com/franchise, fetched 2026-12-27.
 */
const faqItems = [
  {
    q: "How much does a Taco Bell franchise cost?",
    a: "Taco Bell's 2026 Franchise Disclosure Document estimates $1,859,750 to $4,312,200 for a new freestanding unit, including buying the land, and $934,750 to $1,817,200 for an in-line or end-cap unit. An existing unit runs $175,000 to $1,800,000 or more, excluding real property.",
  },
  {
    q: "What is the Taco Bell franchise fee?",
    a: "The initial franchise fee is $45,000 for a new freestanding Traditional Unit and $25,000 for an in-line or end-cap unit. A Taco Bell Express unit has a $22,500 initial license fee.",
  },
  {
    q: "How much net worth do you need for a Taco Bell franchise?",
    a: "Taco Bell's franchise page lists minimums of $5,000,000 in personal net worth and $2,000,000 in personal liquidity. It says requirements can be significantly higher depending on the size of the deal.",
  },
  {
    q: "What royalty does Taco Bell charge?",
    a: "The period franchise fee is 5.5% of gross sales, and the period marketing fee is 4.25% of gross sales. Both are due by the 5th business day after each accounting period.",
  },
  {
    q: "Can a first-time owner buy a Taco Bell?",
    a: "It is hard. Taco Bell says it wants multi-unit operators with restaurant operations experience, preferably in quick service, and a track record of business ownership, on top of the net worth and liquidity minimums.",
  },
  {
    q: "How much does a Taco Bell Express cost?",
    a: "The 2026 Taco Bell Express FDD estimates $287,950 to $857,700 to open an Express unit. It has a $22,500 initial license fee and a period license fee of 10% of gross sales.",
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

export function TacoBellFranchiseCostPage() {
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
          { name: "Taco Bell Franchise Cost", path: PATH },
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
            Taco Bell publishes two cost ranges for a new restaurant: a freestanding Traditional Unit and a smaller in-line or end-cap unit. These figures come from Taco Bell's Franchise Disclosure Document issued March 26, 2026, and the franchise page on tacobell.com.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A new freestanding Taco Bell costs $1,859,750 to $4,312,200 to open, according to Taco Bell's 2026 Franchise Disclosure Document (FDD). An in-line or end-cap unit costs $934,750 to $1,817,200. The franchise fee is $45,000 for a freestanding unit and $25,000 for an in-line or end-cap. After opening you pay 5.5% of gross sales as a franchise fee and 4.25% for marketing. Taco Bell's site lists $5 million net worth and $2 million liquidity as minimums.
            </p>
          </div>
          <p>
            Funding a Taco Bell build? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Is in the Taco Bell Initial Investment?</h2>
            <p>
              Item 7 of the FDD gives these estimates. The freestanding range includes buying the land:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>Cost</th><th>Traditional (freestanding)</th><th>In-line or end-cap</th></tr>
                </thead>
                <tbody>
                  <tr><td>Background check (per person)</td><td>$500 to $700</td><td>$500 to $700</td></tr>
                  <tr><td>Initial franchise fee</td><td>$45,000</td><td>$25,000</td></tr>
                  <tr><td>First unit construction services</td><td>$27,250</td><td>$27,250</td></tr>
                  <tr><td>Optional real estate services</td><td>$10,000 to $37,250</td><td>$10,000 to $37,250</td></tr>
                  <tr><td>Permits, licenses, security deposits</td><td>$75,000 to $150,000</td><td>$75,000 to $150,000</td></tr>
                  <tr><td>Real property</td><td>$250,000 to $1,400,000</td><td>$45,000 to $150,000</td></tr>
                  <tr><td>Building and site construction</td><td>$1,000,000 to $2,000,000</td><td>$450,000 to $900,000</td></tr>
                  <tr><td>Equipment, signage, decor, POS</td><td>$400,000 to $577,000</td><td>$250,000 to $452,000</td></tr>
                  <tr><td>Initial inventory</td><td>$7,000 to $10,000</td><td>$7,000 to $10,000</td></tr>
                  <tr><td>Grand opening expense</td><td>$5,000</td><td>$5,000</td></tr>
                  <tr><td>Additional funds, 3 months</td><td>$40,000 to $60,000</td><td>$40,000 to $60,000</td></tr>
                  <tr><td><strong>Total</strong></td><td><strong>$1,859,750 to $4,312,200</strong></td><td><strong>$934,750 to $1,817,200</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Building, site and equipment estimates are based on building in the Dallas, Texas market, so your numbers will move with local construction costs. For a freestanding unit, the real property line assumes you buy the site. If you ground lease instead, the FDD puts base rent at $45,000 to $200,000 or more a year, before taxes and insurance. The $27,250 construction services line is a $25,000 fee to a Taco Bell affiliate plus about $2,250 for ADA inspection, which Taco Bell may require for your first unit.
            </p>
          </section>

          <section className="prose-block">
            <h2>Who Can Buy a Taco Bell Franchise?</h2>
            <p>
              Taco Bell's franchise page lists these minimums, and says they can be significantly higher depending on the size of the deal:
            </p>
            <ul><li>$5,000,000 in personal net worth.</li><li>$2,000,000 in personal liquidity, meaning cash or assets you can turn into cash within 10 business days.</li><li>Multi-unit operations experience, preferably in quick service restaurants.</li><li>A track record of successful business ownership.</li></ul>
            <p>
              The page says Taco Bell is looking for multi-unit operators who want to buy and build. In the FDD, franchisees approved as eligible register a site online and pay a $10,000 deposit toward the franchise fee, with the balance due at ground break. Taco Bell can waive the fee through incentive programs; fees actually paid in 2025 ranged from $0 to $45,000 per unit.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does Taco Bell Charge After Opening?</h2>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>Fee</th><th>Amount</th></tr>
                </thead>
                <tbody>
                  <tr><td>Period franchise fee (royalty)</td><td>5.5% of gross sales</td></tr>
                  <tr><td>Period marketing fee</td><td>4.25% of gross sales</td></tr>
                  <tr><td>All Access Fee</td><td>$750 a year</td></tr>
                  <tr><td>Digital transaction fee (mobile, web, kiosk, delivery)</td><td>$0.19 per transaction</td></tr>
                  <tr><td>Gift card transaction fee</td><td>$0.19 per transaction</td></tr>
                  <tr><td>Grand opening advertising</td><td>$5,000 spent within 6 months (reimbursed up to $5,000 with invoices)</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The franchise and marketing fees are due by the 5th business day after each accounting period. Together they take 9.75% of gross sales, or $97,500 on every $1 million in sales (our math).
            </p>
          </section>

          <section className="prose-block">
            <h2>Can You Buy an Existing Taco Bell or a Taco Bell Express?</h2>
            <p>
              Yes, and both cost less than building new. The Traditional FDD puts an existing unit at $175,000 to $1,800,000 or more, excluding real property, with the price typically based on a multiple of cash flow and a deposit of generally 2%. Taco Bell Express units go in spots too small or awkward for a full restaurant and are sold under a license agreement with its own FDD. An Express unit costs $287,950 to $857,700, with a $22,500 initial license fee and a period license fee of 10% of gross sales.
            </p>
          </section>

          <section className="prose-block">
            <h2>Does Taco Bell Publish Restaurant Sales?</h2>
            <p>
              No. Item 19 of the 2026 FDD does not give average sales for Taco Bell restaurants. It describes forecasting tools, including one called Bell Point, that franchisees developing freestanding drive-thru units can use. The FDD warns that Bell Point's sales projections are off by more than 20% about 35% of the time, so treat any forecast as a starting point.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Long Is a Taco Bell Franchise?</h2>
            <p>
              A new Traditional Unit gets a 25-year franchise agreement. A new in-line or end-cap unit gets 10 years, or 20 years if you convert an existing non-Taco Bell quick service building. Item 20 shows 7,335 franchised and 663 company-owned units at the end of 2025.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Taco Bell Franchisees Pay for a New Unit?</h2>
            <p>
              With $1 million or more in building and site costs alone, most freestanding projects use a mix of owner cash, real estate or construction loans, and equipment financing. A ground lease lowers the up-front real property line but adds rent. See <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>, <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link> and <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link>, and test a payment against expected sales with the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link>.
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
              <li>Taco Bell Franchisor, LLC, Traditional Franchise Disclosure Document, issued March 26, 2026: cover page and Items 5, 6, 7, 17, 19 and 20. Filed with the Minnesota Department of Commerce; search "Taco Bell" in the <a href="https://cards.web.commerce.state.mn.us/franchise-registrations?doSearch=true&amp;franchisor=Taco%20Bell" target="_blank" rel="noopener noreferrer">Minnesota CARDS franchise registrations database</a> (Clean FDD, file 35608-202603-07).</li>
              <li>Taco Bell Franchisor, LLC, Taco Bell Express Franchise Disclosure Document, issued March 26, 2026: cover page and Items 5 and 6 (Minnesota CARDS Clean FDD, file 35630-202603-10).</li>
              <li><a href="https://www.tacobell.com/franchise" target="_blank" rel="noopener noreferrer">Taco Bell, Franchise</a>: $5,000,000 net worth, $2,000,000 liquidity and experience requirements.</li>
              <li>All sources checked December 27, 2026. Computed figures are labeled "our math." Ask Taco Bell for the FDD that applies to you; terms change each year.</li>
            </ul>
            <p>
              This site is not affiliated with, endorsed by or sponsored by Taco Bell. Brand names are trademarks of their owners.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Check the net worth and experience bar first, then read the full FDD and price sites in your market. If you qualify, line up financing before you register a site. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
