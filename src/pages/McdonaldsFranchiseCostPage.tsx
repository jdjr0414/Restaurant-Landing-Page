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

const PATH = '/mcdonalds-franchise-cost';
const H1 = "How Much Does a McDonald's Franchise Cost?";

/**
 * Every figure on this page comes from the McDonald's USA, LLC Franchise Disclosure Document issued
 * May 1, 2026 as amended July 1, 2026 (cover page and Items 1, 5, 6, 7 and 10), filed with the
 * Minnesota Department of Commerce (CARDS file 36863-202606-02, fetched 2026-12-22). mcdonalds.com
 * franchising pages returned HTTP 403 to our fetch on 2026-12-22, so no figure is taken from them.
 */
const faqItems = [
  {
    q: "How much does a McDonald's franchise cost?",
    a: "McDonald's 2026 Franchise Disclosure Document (FDD) estimates $1,472,000 to $2,807,000 to begin operating a traditional McDonald's restaurant. That includes the $45,000 initial franchise fee. McDonald's acquires the land and building, so the total does not include buying real estate; you pay McDonald's rent instead.",
  },
  {
    q: "What is the McDonald's franchise fee?",
    a: "The initial franchise fee is $45,000, paid in a lump sum when the restaurant opens. Small town oil (STO) and small town retail (STR) locations pay $22,500. Satellite locations pay $500, and Walmart Satellite locations pay no initial fee. The full fee is refunded if construction is not finished within one year of signing the franchise agreement.",
  },
  {
    q: "What royalty does McDonald's charge?",
    a: "5% of gross sales for a new restaurant, for a restaurant bought from McDonald's, or for one McDonald's buys under its right of first refusal and resells. The 4% royalty still applies to certain existing restaurants of franchisees who were operating before January 1, 2024. On top of the royalty you pay rent and spend at least 4% of gross sales on advertising.",
  },
  {
    q: "Does McDonald's finance new franchisees?",
    a: "Not directly. The FDD says McDonald's typically offers no financing arrangements. McDonald's predecessor company may, at its discretion, guarantee Bank of America loans to franchisees for remodels, buying restaurant businesses and other approved purposes. Those loans typically run 3 to 5 years, are secured by the equipment, seating, signs, decor and inventory, require a personal guarantee from the franchisee and spouse, and carried a 6.76% APR as of March 30, 2026.",
  },
  {
    q: "Do you own the land and building with a McDonald's franchise?",
    a: "Usually not. The FDD says McDonald's acquires the real estate and building and franchises you the right to operate there. Your monthly rent is based on what McDonald's invested in the land and building, plus a percentage of sales.",
  },
  {
    q: "How long is a McDonald's franchise term?",
    a: "Usually 20 years. Shorter terms can apply, for example where McDonald's has 10 years or less of real estate tenure, and in those cases the initial fee is prorated.",
  },
];

export function McdonaldsFranchiseCostPage() {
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
          { name: "McDonald's Franchise Cost", path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-22" dateModified="2026-12-22" />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            McDonald's publishes its costs in a Franchise Disclosure Document that it updates every year. This page uses the current one, issued May 1, 2026 and amended July 1, 2026, to show what you pay before opening, what you pay every month after, and what the totals leave out.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A new traditional McDonald's costs $1,472,000 to $2,807,000 to open, according to McDonald's 2026 Franchise Disclosure Document (FDD). That includes the $45,000 initial franchise fee. The biggest line is equipment, signs, seating and decor at $1,100,000 to $1,850,000. McDonald's buys or leases the land and building and charges you rent. After opening you also pay a 5% royalty and spend at least 4% of sales on advertising.
            </p>
          </div>
          <p>
            Pricing a franchise and need to know what a lender would look at? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-22">Updated: December 22, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Is in the McDonald's Initial Investment?</h2>
            <p>
              Item 7 of the FDD breaks down the estimated initial investment for a traditional restaurant:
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
                    <td>Initial franchise fee</td>
                    <td>$45,000</td>
                    <td>McDonald's, on opening</td>
                  </tr>
                  <tr>
                    <td>Real estate and building: 3 months' base rent</td>
                    <td>$0 to $310,000</td>
                    <td>McDonald's</td>
                  </tr>
                  <tr>
                    <td>Signs, seating, equipment and decor</td>
                    <td>$1,100,000 to $1,850,000</td>
                    <td>Vendors, before opening</td>
                  </tr>
                  <tr>
                    <td>Opening inventory</td>
                    <td>$20,000 to $39,000</td>
                    <td>Vendors, before opening</td>
                  </tr>
                  <tr>
                    <td>Miscellaneous opening expenses</td>
                    <td>$55,000 to $68,000</td>
                    <td>Utilities and vendors</td>
                  </tr>
                  <tr>
                    <td>Travel and living expenses while training</td>
                    <td>$2,000 to $43,000</td>
                    <td>Airlines, hotels, restaurants</td>
                  </tr>
                  <tr>
                    <td>Additional funds for 3 months</td>
                    <td>$250,000 to $452,000</td>
                    <td>Employees, suppliers, utilities</td>
                  </tr>
                  <tr>
                    <td><strong>Total</strong></td>
                    <td><strong>$1,472,000 to $2,807,000</strong></td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The equipment line includes McDonald's current technology platform, which the FDD prices at $165,000 to $265,000. The FDD also says the totals do not include percentage rent or royalty, so those come on top once you open.
            </p>
          </section>

          <section className="prose-block">
            <h2>Does It Cost Less for a Smaller McDonald's?</h2>
            <p>
              Yes. The FDD gives separate ranges for small town oil (STO) and small town retail (STR) locations and for Satellites:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Location type</th>
                    <th>Total initial investment</th>
                    <th>Initial franchise fee</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Traditional restaurant</td>
                    <td>$1,472,000 to $2,807,000</td>
                    <td>$45,000</td>
                  </tr>
                  <tr>
                    <td>STO and STR locations</td>
                    <td>$1,015,500 to $1,864,500</td>
                    <td>$22,500</td>
                  </tr>
                  <tr>
                    <td>Satellite locations</td>
                    <td>$701,000 to $1,411,500</td>
                    <td>$0 to $500</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Satellites also pay an annual fee of $500 to $2,500.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does a McDonald's Franchisee Pay Every Month?</h2>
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
                    <td>Royalty</td>
                    <td>5% of gross sales for new restaurants and restaurants bought from McDonald's; 4% in certain cases for franchisees operating before 2024</td>
                  </tr>
                  <tr>
                    <td>Base rent</td>
                    <td>Monthly, based on McDonald's investment in the land and building</td>
                  </tr>
                  <tr>
                    <td>Percentage rent</td>
                    <td>0% to 29% of gross sales in the FDD's estimate</td>
                  </tr>
                  <tr>
                    <td>Advertising and promotion</td>
                    <td>At least 4% of gross sales each year</td>
                  </tr>
                  <tr>
                    <td>Point of sale software (Sesame)</td>
                    <td>$1,133 a year, plus $2,600 one time</td>
                  </tr>
                  <tr>
                    <td>Mobile app and digital</td>
                    <td>$664 a year</td>
                  </tr>
                  <tr>
                    <td>McDelivery POS integration</td>
                    <td>$620 a year</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Rent is where McDonald's differs most from other brands. For a site where McDonald's owns the land and building, base rent is set by applying a finance factor to what McDonald's invested. Where McDonald's leases the site, rent increases it pays to the landlord are passed through to you. Most franchisees join local advertising co-ops and the national advertising fund, and the rate they set may be above the 4% minimum.
            </p>
          </section>

          <section className="prose-block">
            <h2>Can You Buy an Existing McDonald's Instead?</h2>
            <p>
              Yes. McDonald's sells restaurants it owns (McOpCo restaurants), and franchisees sell to each other. The FDD warns these can cost more than a new build: of 35 McOpCo sales in 2025, 9 went above the high end of the investment range, by $53,000 up to $1,500,000. A restaurant bought from McDonald's pays the 5% royalty.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do McDonald's Franchisees Pay for It?</h2>
            <p>
              The FDD says McDonald's typically offers no financing arrangements. Its predecessor company may, at its discretion, guarantee loans from Bank of America for remodeling, buying restaurant businesses and other approved purposes, priced at Term SOFR plus a 0.10% adjustment plus 3.00% (a 6.76% APR as of March 30, 2026), usually for 3 to 5 years, secured by the restaurant's equipment, seating, signs, decor and inventory, with a personal guarantee from you and your spouse. A default on that loan is also a default under the franchise agreement. Outside that program, the money for the equipment package, opening costs and working funds comes from your own cash and your own lender. With $1.1 million or more in equipment alone, the monthly payment matters. Run the numbers in the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link> against your projected sales, and compare <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link>, <Link to="/restaurant-term-loans">restaurant term loans</Link> and <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>.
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
              <li>McDonald's USA, LLC, Franchise Disclosure Document, issued May 1, 2026 as amended July 1, 2026: cover page and Items 1, 5, 6, 7 and 10. Filed with the Minnesota Department of Commerce; search "McDonald's USA" in the <a href="https://cards.web.commerce.state.mn.us/franchise-registrations?doSearch=true&amp;franchiseName=McDonald" target="_blank" rel="noopener noreferrer">Minnesota CARDS franchise registrations database</a> (FDD filed June 2026, file 36863-202606-02).</li>
              <li>All figures checked December 22, 2026. McDonald's updates its FDD every year; ask McDonald's for the version that applies to you.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Get the current FDD, decide between a new build and an existing restaurant, and price the equipment package with a lender before you commit. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
