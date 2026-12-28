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

const PATH = '/wingstop-franchise-cost';
const H1 = "How Much Does a Wingstop Franchise Cost?";

/**
 * Every figure on this page comes from the Wingstop Franchising LLC Franchise Disclosure Document
 * issued April 21, 2026 (cover page, Items 5, 6, 7, 17, 19 and 20), filed with the Minnesota
 * Department of Commerce (CARDS file 36118-202604-03, Clean FDD, fetched 2026-12-27).
 * Computed figures (fees on a sample week, fees at the Item 19 average) are labeled on the page.
 */
const faqItems = [
  {
    q: "How much does a Wingstop franchise cost?",
    a: "Wingstop's 2026 Franchise Disclosure Document estimates $310,400 to $1,048,500 to open one restaurant. That includes $50,000 in development and franchise fees, the build-out, equipment and three months of operating funds. It does not include buying or leasing the real estate.",
  },
  {
    q: "What is the Wingstop franchise fee?",
    a: "The franchise fee is currently $25,000 per restaurant. You also pay a $25,000 development fee for each restaurant you commit to build. Both are paid at signing and neither is refundable.",
  },
  {
    q: "Can you open just one Wingstop?",
    a: "Yes. The FDD says you sign the Development Agreement even if you want only one restaurant. For one restaurant, that means a $25,000 development fee plus a $25,000 franchise fee.",
  },
  {
    q: "What royalty does Wingstop charge?",
    a: "The royalty is 6% of gross sales, paid weekly. You also pay an Ad Fund contribution of 5.5% of gross sales, so the two together are 11.5% of sales.",
  },
  {
    q: "How much does a Wingstop make a year?",
    a: "Item 19 of the 2026 FDD says the 2,116 franchised Wingstops open all of 2025 averaged $2,007,626 in net sales, with a median of $1,890,866. That is sales, not profit. The FDD does not report profit.",
  },
  {
    q: "How long is a Wingstop franchise agreement?",
    a: "The Franchise Agreement runs 10 years from the scheduled or actual opening date, whichever is earlier.",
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

export function WingstopFranchiseCostPage() {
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
          { name: "Wingstop Franchise Cost", path: PATH },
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
            Wingstop sells franchises through a development agreement first, even if you only want one restaurant. These figures come from Wingstop's current Franchise Disclosure Document, issued April 21, 2026.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A new Wingstop costs $310,400 to $1,048,500 to open, according to Wingstop's 2026 Franchise Disclosure Document (FDD). That range leaves out buying or leasing the real estate. You pay $50,000 to Wingstop up front: a $25,000 development fee and a $25,000 franchise fee. After opening you pay a 6% royalty and a 5.5% ad fund contribution on gross sales each week. Franchised Wingstops averaged $2,007,626 in net sales in 2025.
            </p>
          </div>
          <p>
            Funding a Wingstop build-out? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Is in the Wingstop Initial Investment?</h2>
            <p>
              Item 7 of the FDD lists the estimated cost to open one Wingstop restaurant:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>Cost</th><th>FDD estimate</th><th>Paid to</th></tr>
                </thead>
                <tbody>
                  <tr><td>Development fee</td><td>$25,000</td><td>Wingstop, at signing</td></tr>
                  <tr><td>Franchise fee</td><td>$25,000</td><td>Wingstop, at signing</td></tr>
                  <tr><td>Security deposits</td><td>$0 to $10,000</td><td>Landlord, utilities, insurers</td></tr>
                  <tr><td>Architectural and engineering</td><td>$7,300 to $30,000</td><td>Approved architect</td></tr>
                  <tr><td>Professional fees</td><td>$2,500 to $7,500</td><td>Your attorney and accountant</td></tr>
                  <tr><td>Leasehold improvements</td><td>$103,000 to $581,000</td><td>Approved general contractor</td></tr>
                  <tr><td>Business and operating permits</td><td>$4,500 to $8,500</td><td>Licensing authorities</td></tr>
                  <tr><td>Decor, furniture and fixtures</td><td>$11,300 to $39,400</td><td>Approved supplier</td></tr>
                  <tr><td>Audio/visual, equipment and smallwares</td><td>$59,400 to $179,300</td><td>Approved suppliers</td></tr>
                  <tr><td>POS, back office software and hardware</td><td>$28,000 to $40,000</td><td>Approved suppliers</td></tr>
                  <tr><td>Signs</td><td>$4,400 to $31,800</td><td>Approved suppliers</td></tr>
                  <tr><td>Opening inventory</td><td>$10,000 to $16,000</td><td>Approved suppliers and distributor</td></tr>
                  <tr><td>Opening publicity and promotions</td><td>$5,000 to $15,000</td><td>Third parties</td></tr>
                  <tr><td>Additional funds, 3 months</td><td>$25,000 to $40,000</td><td>Various</td></tr>
                  <tr><td><strong>Total (excluding real estate)</strong></td><td><strong>$310,400 to $1,048,500</strong></td><td></td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Rent is not in the table. The FDD says a Wingstop takes about 1,200 to 2,000 square feet of leased space, usually in a strip shopping center, and that buying property or leasing in a mall would raise the cost. The leasehold improvement range includes a 10% contingency and assumes no landlord allowance. For the 384 franchised restaurants that opened in 2025, tenant improvement allowances ranged from $0 to $60 per square foot.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do the Wingstop Development and Franchise Fees Work?</h2>
            <p>
              Every Wingstop franchisee signs two agreements. The Development Agreement gives you an option on a restaurant franchise, which you can use once you secure an approved site, usually within 180 days. The Franchise Agreement then covers each restaurant. The fees:
            </p>
            <ul><li>Development fee: $25,000 for each restaurant you commit to build, paid in full when you sign the Development Agreement. It is not refundable.</li><li>Franchise fee: currently $25,000 for each restaurant, paid when you sign that restaurant's Franchise Agreement. It is not refundable.</li><li>The two are separate. Development fees are not credited toward franchise fees.</li></ul>
            <p>
              So a three-restaurant commitment means $75,000 in development fees at signing and $25,000 more as each franchise agreement is signed, or $150,000 in fees in total (our math from the FDD figures). If you buy an existing Wingstop instead, there is no franchise fee; Wingstop charges a transfer fee of $10,000 or $15,000, depending on the seller's agreement. The FDD adds that Wingstop may waive or reduce some fees to encourage building in states with few or no Wingstops.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does Wingstop Charge Every Week?</h2>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>Fee</th><th>Amount</th></tr>
                </thead>
                <tbody>
                  <tr><td>Royalty</td><td>6% of gross sales, paid weekly</td></tr>
                  <tr><td>Ad Fund</td><td>5.5% of gross sales (can be set between 5% and 5.5% each year)</td></tr>
                  <tr><td>Local advertising</td><td>Currently 0% of quarterly gross sales</td></tr>
                  <tr><td>Grand opening marketing</td><td>$5,000, $10,000 or $15,000 depending on the market, spent in the first 3 months</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Royalty and Ad Fund payments are drafted from your account every Tuesday for the week that ended the prior Saturday. The Ad Fund rate can only go above 5.5% if franchisees owning 60% or more of US franchised restaurants vote for it. At $40,000 in weekly gross sales, the 6% royalty plus the 5.5% Ad Fund comes to $4,600 for that week (our math).
            </p>
          </section>

          <section className="prose-block">
            <h2>How Much Do Wingstop Restaurants Sell?</h2>
            <p>
              Item 19 of the FDD reports 2025 net sales for US restaurants open the whole year (December 29, 2024 to December 27, 2025):
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>Group</th><th>Average</th><th>Median</th><th>High</th><th>Low</th></tr>
                </thead>
                <tbody>
                  <tr><td>2,116 franchised restaurants</td><td>$2,007,626</td><td>$1,890,866</td><td>$5,042,476</td><td>$584,584</td></tr>
                  <tr><td>55 company-owned restaurants</td><td>$2,496,111</td><td>$2,411,495</td><td>$4,038,428</td><td>$1,126,897</td></tr>
                  <tr><td>All 2,171 restaurants</td><td>$2,020,001</td><td>$1,904,215</td><td>$5,042,476</td><td>$584,584</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              914 franchised restaurants, or 43%, beat the franchised average. These are net sales, not profit. The FDD says the figures do not reflect food, labor, rent or any other costs. At the franchised average, the 6% royalty and 5.5% Ad Fund would come to about $230,877 a year (our math), before any other expense.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Long Is a Wingstop Franchise?</h2>
            <p>
              The Franchise Agreement runs 10 years from the restaurant's scheduled opening date or its actual opening date, whichever comes first. Item 20 shows how fast the system is growing: 2,529 franchised and 57 company-owned Wingstops at the end of 2025, up from 2,154 franchised a year earlier.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Wingstop Franchisees Pay for the Build-Out?</h2>
            <p>
              Leasehold improvements and equipment are the two biggest lines, and both are paid on contractor or vendor terms. Most owners use some mix of cash, an SBA or bank loan, and equipment financing. Lenders will want to see your full Item 7 budget, your lease and your operating experience. See <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>, <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link> and <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link>, and test a payment against expected sales with the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link>.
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
              <li>Wingstop Franchising LLC, Franchise Disclosure Document, issued April 21, 2026: cover page and Items 5, 6, 7, 17, 19 and 20. Filed with the Minnesota Department of Commerce; search "Wingstop" in the <a href="https://cards.web.commerce.state.mn.us/franchise-registrations?doSearch=true&amp;franchisor=Wingstop" target="_blank" rel="noopener noreferrer">Minnesota CARDS franchise registrations database</a> (Clean FDD, file 36118-202604-03).</li>
              <li>All sources checked December 27, 2026. Computed figures are labeled "our math." Ask Wingstop for the FDD that applies to you; terms change each year.</li>
            </ul>
            <p>
              This site is not affiliated with, endorsed by or sponsored by Wingstop. Brand names are trademarks of their owners.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Read the full FDD, price leases in your market, and line up financing for the first restaurant before you sign a development agreement. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
