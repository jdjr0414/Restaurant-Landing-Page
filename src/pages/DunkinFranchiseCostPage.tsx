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

const PATH = '/dunkin-franchise-cost';
const H1 = "How Much Does a Dunkin' Franchise Cost?";

/**
 * Every figure on this page comes from the Dunkin' Donuts Franchising LLC Franchise Disclosure
 * Document issued March 26, 2026 as amended December 10, 2026 (cover page, Items 5, 6 and 7),
 * filed with the Minnesota Department of Commerce (CARDS file 37636-202612-02, fetched 2026-12-22).
 * No figure is estimated by us.
 */
const faqItems = [
  {
    q: "How much does a Dunkin' franchise cost?",
    a: "Dunkin's 2026 Franchise Disclosure Document (FDD) estimates $532,400 to $1,832,500 to open a freestanding Dunkin', $443,000 to $1,333,500 for a shopping center or storefront unit, $216,400 to $1,065,500 at a gas station or convenience store, and $142,000 to $862,500 for a non-traditional site. Real estate costs are extra and vary by site.",
  },
  {
    q: "What is the Dunkin' franchise fee?",
    a: "For a standard Dunkin' restaurant the initial franchise fee is $40,000 to $90,000, set by the market (Designated Market Area) where the restaurant will be. It is $90,000 in markets such as New York, Boston and Philadelphia, and $40,000 in areas not listed in the FDD. Gas station, convenience store and non-traditional units pay a prorated or reduced fee.",
  },
  {
    q: "What royalty does Dunkin' charge?",
    a: "The continuing franchise fee is 5.9% of gross sales, paid weekly. The continuing advertising fee is another 5.0% of gross sales (2.5% for non-traditional SDO locations), so most restaurants pay 10.9% of gross sales before any incentive.",
  },
  {
    q: "Are there Dunkin' franchise incentives?",
    a: "Yes. The FDD describes Standard and Strategic incentive programs that lower the advertising fee for qualifying new restaurants. Under the Standard program it starts at 2% through year 1 and steps up to 5% from year 4. Under the Strategic program it is 2.4% through year 5, 3.4% in years 6 to 8, and 5.0% after that. Item 5 of the FDD sets out who qualifies.",
  },
  {
    q: "Is real estate included in the Dunkin' investment estimate?",
    a: "No. Item 7 lists real estate costs as variable and does not put a number on them. The totals cover the franchise fee, building and site work, equipment and signs, technology, permits, opening inventory, insurance, training and up to three months of additional funds.",
  },
  {
    q: "What did Dunkin' franchisees actually pay in franchise fees in 2025?",
    a: "The FDD says the initial franchise fees franchisees paid during Dunkin's 2025 fiscal year ranged from $0 to $90,000.",
  },
];

export function DunkinFranchiseCostPage() {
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
          { name: "Dunkin' Franchise Cost", path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-22" dateModified="2026-12-22" />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            What a Dunkin' costs depends on the kind of site and the market it sits in. These figures come from Dunkin's current Franchise Disclosure Document, issued March 26, 2026 and amended December 10, 2026.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A freestanding Dunkin' costs $532,400 to $1,832,500 to open, according to Dunkin's 2026 Franchise Disclosure Document (FDD). A shopping center or storefront unit is $443,000 to $1,333,500, and a gas station or convenience store unit is $216,400 to $1,065,500. Real estate is extra. The franchise fee for a standard restaurant is $40,000 to $90,000 depending on the market. After opening you pay 5.9% of gross sales in royalty plus 5.0% for advertising.
            </p>
          </div>
          <p>
            Pricing a Dunkin' build-out and need to know what it would take to fund it? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-22">Updated: December 22, 2026</time>
          </div>

          <section className="prose-block">
            <h2>How Much Does Each Type of Dunkin' Cost?</h2>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Restaurant type</th>
                    <th>Total initial investment</th>
                    <th>Paid to Dunkin' or affiliates</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Freestanding</td>
                    <td>$532,400 to $1,832,500</td>
                    <td>$40,340 to $112,740</td>
                  </tr>
                  <tr>
                    <td>Shopping center or storefront</td>
                    <td>$443,000 to $1,333,500</td>
                    <td>$40,340 to $112,740</td>
                  </tr>
                  <tr>
                    <td>Gas station or convenience store</td>
                    <td>$216,400 to $1,065,500</td>
                    <td>$10,340 to $112,740</td>
                  </tr>
                  <tr>
                    <td>Non-traditional (Special Distribution Opportunity)</td>
                    <td>$142,000 to $862,500</td>
                    <td>$10,340 to $62,740</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              A freestanding restaurant is a new or retrofitted building with no shared walls. A shopping center or storefront unit shares at least one wall, such as an endcap, inline or downtown office building space. None of these totals include real estate.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Is in a Freestanding Dunkin' Investment?</h2>
            <p>
              Item 7, Table A of the FDD breaks the freestanding estimate into these lines:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Cost</th>
                    <th>FDD estimate</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Initial franchise fee</td><td>$40,000 to $90,000</td></tr>
                  <tr><td>Building costs</td><td>$180,000 to $600,000</td></tr>
                  <tr><td>Site development</td><td>$13,000 to $350,000</td></tr>
                  <tr><td>Additional development costs</td><td>$12,000 to $90,000</td></tr>
                  <tr><td>Equipment, fixtures and signs</td><td>$189,000 to $300,000</td></tr>
                  <tr><td>Restaurant technology system</td><td>$65,000 to $118,000</td></tr>
                  <tr><td>Licenses, permits, fees and deposits</td><td>$3,500 to $7,500</td></tr>
                  <tr><td>Real estate</td><td>Variable, not estimated</td></tr>
                  <tr><td>Opening inventory</td><td>$8,000 to $20,000</td></tr>
                  <tr><td>Miscellaneous opening costs</td><td>$9,500 to $70,000</td></tr>
                  <tr><td>Uniforms</td><td>$400 to $3,000</td></tr>
                  <tr><td>Insurance</td><td>$10,000 to $16,000</td></tr>
                  <tr><td>Training-related expenses</td><td>$2,000 to $50,000</td></tr>
                  <tr><td>Marketing start-up fee</td><td>$0 to $10,000</td></tr>
                  <tr><td>Additional funds for the first 3 months</td><td>$0 to $108,000</td></tr>
                  <tr><td><strong>Total</strong></td><td><strong>$532,400 to $1,832,500</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The building, site, equipment and technology lines are marked "lump sum or financed" in the FDD, which is where most franchisees borrow.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Does the Dunkin' Franchise Fee Change by Market?</h2>
            <p>
              Dunkin' sets the fee for a standard restaurant by Development Area Type, based on Nielsen Designated Market Areas (DMAs). Examples from the FDD:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Development Area Type</th>
                    <th>Initial franchise fee</th>
                    <th>Example markets</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Type 1</td><td>$90,000</td><td>Boston, New York, Philadelphia, Providence, Hartford/New Haven</td></tr>
                  <tr><td>Type 2</td><td>$80,000</td><td>Chicago, Baltimore, Tampa/St. Pete/Sarasota, Ft. Myers</td></tr>
                  <tr><td>Type 3</td><td>$70,000</td><td>Cleveland, Pittsburgh, Jacksonville, Greenville NC</td></tr>
                  <tr><td>Type 4</td><td>$60,000</td><td>Atlanta, Charlotte, Nashville, Columbus OH, Las Vegas</td></tr>
                  <tr><td>Type 5</td><td>$50,000</td><td>Denver, Seattle-Tacoma, Portland OR, Salt Lake City, Boise</td></tr>
                  <tr><td>Type 6</td><td>$40,000</td><td>All other U.S. areas not listed</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Gas station and convenience store units pay the standard fee prorated by the length of the term. Self-service gas station units and non-traditional SDO locations pay 50% of the standard fee, also prorated. A combo restaurant with Baskin-Robbins adds Baskin-Robbins' $10,000 initial fee. Dunkin' can change which DMAs fall in each type.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does a Dunkin' Franchisee Pay Every Week?</h2>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Fee</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Continuing franchise fee (royalty)</td><td>5.9% of gross sales, weekly</td></tr>
                  <tr><td>Continuing advertising fee</td><td>5.0% of gross sales (2.5% for SDO locations), weekly, unless you qualify for an incentive</td></tr>
                  <tr><td>Loyalty program contribution</td><td>Up to 1.4% of loyalty program sales through 2027; up to 1.2% from 2028</td></tr>
                  <tr><td>The Center subscription</td><td>Currently $340 per restaurant per year</td></tr>
                  <tr><td>Additional training</td><td>Currently $4,000 per person if you or staff must take or retake initial training</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              At $20,000 a week in gross sales, the 5.9% royalty and 5.0% advertising fee come to $2,180 a week. Dunkin's Standard incentive lowers the advertising fee to 2% through year 1, 3% in year 2 and 4% in year 3, and its Strategic incentive sets it at 2.4% through year 5. Ask Dunkin' which programs a site qualifies for before you build the budget.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Dunkin' Franchisees Pay for the Build-Out?</h2>
            <p>
              With building, site and equipment lines that can reach well over $1 million for a freestanding unit, most franchisees combine cash with a loan. Compare <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link>, <Link to="/restaurant-term-loans">restaurant term loans</Link>, <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link> and <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>, and check the payment against weekly sales with the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link>.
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
              <li>Dunkin' Donuts Franchising LLC, Franchise Disclosure Document, issued March 26, 2026 as amended December 10, 2026: cover page and Items 5, 6 and 7. Filed with the Minnesota Department of Commerce; search "Dunkin" in the <a href="https://cards.web.commerce.state.mn.us/franchise-registrations?doSearch=true&amp;franchiseName=Dunkin" target="_blank" rel="noopener noreferrer">Minnesota CARDS franchise registrations database</a> (Clean FDD, file 37636-202612-02).</li>
              <li>All figures checked December 22, 2026. Ask Dunkin' for the FDD that applies to your market.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Find your market's Development Area Type, price the site, and ask about incentives before you commit. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
