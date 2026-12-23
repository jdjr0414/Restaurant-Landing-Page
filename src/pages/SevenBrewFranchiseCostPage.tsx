import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { BreadcrumbSchema } from '../components/BreadcrumbSchema';
import { WebPageSchema } from '../components/WebPageSchema';
import { BlogFaqSchema } from '../components/BlogFaqSchema';
import { CTA } from '../components/CTA';
import { PageHero } from '../components/PageHero';
import { FIND_MATCH_URL, AXIANT_LINK_REL, PHONE_NUMBER, PHONE_HREF } from '../config';
import { getMeta } from '../staticMeta';
import '../styles/globals.css';
import '../styles/landing.css';
import '../styles/layout.css';
import '../styles/blog.css';

const PATH = '/7-brew-franchise-cost';
const H1 = 'How Much Does a 7 Brew Franchise Cost?';

/**
 * Every figure on this page comes from the Brew Culture Franchise, LLC (7 BREW) Franchise Disclosure
 * Document issued May 11, 2026 (cover page, Items 5, 6 and 7, and the franchise agreement term),
 * filed with the Minnesota Department of Commerce (CARDS file 36618-202605-03, fetched 2026-12-22).
 * 7brew.com has no franchise page we could fetch on 2026-12-22 (/franchise returned 404).
 */
const faqItems = [
  {
    q: 'How much does a 7 Brew franchise cost?',
    a: '7 Brew\'s 2026 Franchise Disclosure Document (FDD) estimates $940,500 to $2,283,500 to open a new traditional 7 Brew store, assuming a 10-store development commitment. That includes the $125,000 development fee, the building, site work, equipment and three months of working funds. It does not include buying real estate.',
  },
  {
    q: 'What is the 7 Brew franchise fee?',
    a: 'The initial franchise fee is $35,000 for your first store and $25,000 for the second and each later store. New franchisees pay a $125,000 development fee when they sign: the $35,000 fee for store 1 plus $10,000 for each of stores 2 through 10. The $10,000 payments are not credited toward the later $25,000 fees.',
  },
  {
    q: 'Can you open just one 7 Brew?',
    a: 'Not as a new franchisee. The FDD says you must commit to develop at least 10 traditional 7 Brew stores by signing a Development Rights Rider. The development fee is non-refundable, even if you cannot find sites.',
  },
  {
    q: 'What royalty does 7 Brew charge?',
    a: 'It depends on the store\'s sales the week before: 4.5% of weekly gross sales if the prior week was under $20,000, 5.5% if it was $20,000 to $25,000, and 7% if it was over $25,000. You also pay a 2% brand fund contribution and a 0.25% technology fee, all due weekly.',
  },
  {
    q: 'How much is the 7 Brew building?',
    a: 'The store is a 510-square-foot modular building on a lot of 8,000 to 50,000 square feet. A 7 Brew affiliate is an approved, but not the only, supplier of the building and currently charges $310,000 to $600,000 plus shipping, freight, insurance and installation. Actual 2025 charges were $310,000 to $400,000.',
  },
  {
    q: 'How long is a 7 Brew franchise agreement?',
    a: 'The franchise agreement in the 2026 FDD runs 15 years from its effective date.',
  },
];

export function SevenBrewFranchiseCostPage() {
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
          { name: '7 Brew Franchise Cost', path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-22" dateModified="2026-12-22" />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            7 Brew sells franchises in blocks of stores, not one at a time, so the first check is bigger than the franchise fee suggests. These figures come from the company's current Franchise Disclosure Document, issued May 11, 2026.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A new 7 Brew drive-thru costs $940,500 to $2,283,500 to open, according to 7 Brew's 2026 Franchise Disclosure Document (FDD). New franchisees must commit to at least 10 stores and pay a $125,000 development fee up front: the $35,000 franchise fee for store 1 plus $10,000 for each of stores 2 through 10. Each later store has a $25,000 franchise fee. Ongoing fees are a 4.5% to 7% weekly royalty (based on sales), a 2% brand fund and a 0.25% technology fee.
            </p>
          </div>
          <p>
            Funding a multi-unit build-out? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-22">Updated: December 22, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Is in the 7 Brew Initial Investment?</h2>
            <p>
              Item 7 of the FDD lists the estimated cost to open your first new traditional store under a 10-store commitment:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Cost</th>
                    <th>FDD estimate</th>
                    <th>Paid to</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Development fee and first franchise fee</td>
                    <td>$125,000</td>
                    <td>7 Brew, at signing</td>
                  </tr>
                  <tr>
                    <td>Rent and security deposit</td>
                    <td>$5,000 to $20,000</td>
                    <td>Landlord (can be a 7 Brew affiliate)</td>
                  </tr>
                  <tr>
                    <td>Building and build-out</td>
                    <td>$305,000 to $650,000</td>
                    <td>7 Brew affiliate or third parties</td>
                  </tr>
                  <tr>
                    <td>Site development</td>
                    <td>$200,000 to $800,000</td>
                    <td>Landlord or contractor</td>
                  </tr>
                  <tr>
                    <td>Architectural and engineering</td>
                    <td>$10,000 to $60,000</td>
                    <td>Third parties</td>
                  </tr>
                  <tr>
                    <td>Equipment, fixtures and furniture</td>
                    <td>$185,000 to $250,000</td>
                    <td>Approved suppliers and 7 Brew affiliate</td>
                  </tr>
                  <tr>
                    <td>Signs</td>
                    <td>$10,000 to $40,000</td>
                    <td>Approved suppliers</td>
                  </tr>
                  <tr>
                    <td>Point-of-sale system</td>
                    <td>$25,000 to $30,000</td>
                    <td>Approved suppliers</td>
                  </tr>
                  <tr>
                    <td>Opening inventory, supplies and uniforms</td>
                    <td>$15,000 to $50,000</td>
                    <td>Approved suppliers</td>
                  </tr>
                  <tr>
                    <td>Business and operating permits</td>
                    <td>$2,500 to $25,000</td>
                    <td>Licensing authorities</td>
                  </tr>
                  <tr>
                    <td>Initial training travel and living</td>
                    <td>$10,000 to $75,000</td>
                    <td>Employees and vendors</td>
                  </tr>
                  <tr>
                    <td>Utilities</td>
                    <td>$500 to $2,500</td>
                    <td>Licensing authorities (as listed in the FDD)</td>
                  </tr>
                  <tr>
                    <td>Insurance</td>
                    <td>$2,500 to $6,000</td>
                    <td>Insurer or broker</td>
                  </tr>
                  <tr>
                    <td>Marketing start-up</td>
                    <td>$20,000 to $75,000</td>
                    <td>Third parties and suppliers</td>
                  </tr>
                  <tr>
                    <td>Additional funds for 3 months</td>
                    <td>$25,000 to $75,000</td>
                    <td>Third parties and employees</td>
                  </tr>
                  <tr>
                    <td><strong>Total</strong></td>
                    <td><strong>$940,500 to $2,283,500</strong></td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The FDD's cover page says $185,000 to $785,000 of the total goes to 7 Brew or its affiliates. The table does not include buying land. If a 7 Brew affiliate owns the site, you sign a ground lease with that affiliate, with first month's rent estimated at $5,000 to $20,000.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Does the 10-Store Development Fee Work?</h2>
            <p>
              New franchisees sign a franchise agreement for store 1 and a Development Rights Rider for the rest. At signing you pay:
            </p>
            <ul>
              <li>$35,000, the full initial franchise fee for store 1.</li>
              <li>$10,000 for each of stores 2 through 10, or $90,000 for nine stores.</li>
            </ul>
            <p>
              That is the $125,000 development fee. When you later open store 2 and each store after it, you pay a $25,000 initial franchise fee within 5 days of opening. The $10,000 per-store payments are not deposits toward those fees. So the franchise and development fees for a full 10-store commitment come to $350,000: the $125,000 at signing plus nine $25,000 fees. Adding stores to your territory later can cost another $10,000 each. The development fee is not refundable, even if you cannot find sites.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does 7 Brew Charge Every Week?</h2>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Fee</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Royalty, prior week under $20,000 in sales</td>
                    <td>4.5% of weekly gross sales</td>
                  </tr>
                  <tr>
                    <td>Royalty, prior week $20,000 to $25,000</td>
                    <td>5.5% of weekly gross sales</td>
                  </tr>
                  <tr>
                    <td>Royalty, prior week over $25,000</td>
                    <td>7% of weekly gross sales</td>
                  </tr>
                  <tr>
                    <td>Brand fund</td>
                    <td>2% of weekly gross sales (the current maximum)</td>
                  </tr>
                  <tr>
                    <td>Technology fee</td>
                    <td>0.25% of weekly gross sales (the current maximum)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              All three are due by the Friday after each Monday-to-Sunday sales week. A busy store pays the higher royalty rate, so a store doing $30,000 a week pays 7% royalty plus 2.25% in brand fund and technology fees, or $2,775 for that week.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Do You Buy From 7 Brew's Affiliate?</h2>
            <ul>
              <li><strong>Modular building:</strong> the affiliate is an approved, but not the only, supplier. It charges $310,000 to $600,000 plus shipping, freight, insurance and installation (2025 actual: $310,000 to $400,000). A deposit of 25% to 50% is due when you sign the manufacturing agreement.</li>
              <li><strong>Coffee equipment package:</strong> the affiliate is the designated source, at about $60,000 plus shipping, freight and insurance (2025 actual: about $43,000 to $61,000).</li>
            </ul>
            <p>
              Buying an open store costs more. The FDD says 5 of the 7 affiliate-owned stores sold to franchisees in 2025 went above the high end of the investment range, the largest by about $4.5 million.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do 7 Brew Franchisees Pay for the Build-Out?</h2>
            <p>
              The FDD marks the building, site work, equipment, signs and POS as "lump sum or financed," so most of the investment can be borrowed if you qualify. With a 10-store commitment, lenders will look at both the first store and your plan for the rest. See <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>, <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link> and <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link>, and test the payment against weekly sales with the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link>.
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
              <li>Brew Culture Franchise, LLC (7 BREW), Franchise Disclosure Document, issued May 11, 2026: cover page, Items 5, 6 and 7, and the franchise agreement. Filed with the Minnesota Department of Commerce; search "7 Brew" in the <a href="https://cards.web.commerce.state.mn.us/franchise-registrations?doSearch=true&amp;franchiseName=7%20Brew" target="_blank" rel="noopener noreferrer">Minnesota CARDS franchise registrations database</a> (Clean FDD, file 36618-202605-03).</li>
              <li>All figures checked December 22, 2026. Ask 7 Brew for the FDD that applies to you; terms change each year.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Read the full FDD, price sites in your territory, and line up financing for the first store before you sign the 10-store commitment. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
