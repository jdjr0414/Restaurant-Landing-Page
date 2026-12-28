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

const PATH = '/jersey-mikes-franchise-cost';
const H1 = "How Much Does a Jersey Mike's Franchise Cost?";

/**
 * Every figure on this page comes from the A Sub Above, LLC (Jersey Mike's) Franchise Disclosure
 * Document dated April 10, 2026, as amended August 26, 2026 (cover page, Items 5, 6, 7, 17, 19 and 20),
 * filed with the Minnesota Department of Commerce (CARDS file 37192-202608-03, Clean FDD, fetched 2026-12-27).
 * Computed figures (fees on a sample week, fees at the Item 19 average) are labeled on the page.
 */
const faqItems = [
  {
    q: "How much does a Jersey Mike's franchise cost?",
    a: "The 2026 Jersey Mike's Franchise Disclosure Document estimates $436,176 to $1,162,228 to open one restaurant. That includes $40,000 in development, franchise and grand opening fees, the build-out, equipment and three months of operating funds.",
  },
  {
    q: "What is the Jersey Mike's franchise fee?",
    a: "The initial franchise fee is $20,000 per restaurant. You also pay a $10,000 development fee per restaurant when you sign the Area Development Agreement, and a $10,000 grand opening advertising fee when you sign the Franchise Agreement.",
  },
  {
    q: "What royalty does Jersey Mike's charge?",
    a: "The continuing royalty is 6.5% of gross receipts, paid weekly. Advertising funds currently add 5% more: 1% to the Corporate Advertising and Development Fund and 4% to the National Media Fund.",
  },
  {
    q: "How much does a Jersey Mike's make a year?",
    a: "Item 19 of the FDD says 2,606 traditional franchised restaurants averaged $1,367,578 in 2025 unit volume, with a median of $1,305,850. That is sales, not profit. The FDD does not report profit.",
  },
  {
    q: "Can you open just one Jersey Mike's?",
    a: "Yes. You sign an Area Development Agreement even for one restaurant, paying the $10,000 development fee, and then a Franchise Agreement for that location once the company accepts your signed lease.",
  },
  {
    q: "How long is a Jersey Mike's franchise agreement?",
    a: "The term is 10 years from the restaurant's opening date, with the option to renew for one more 10-year term if you have complied with the agreement.",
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

export function JerseyMikesFranchiseCostPage() {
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
          { name: "Jersey Mike's Franchise Cost", path: PATH },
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
            Jersey Mike's franchisees sign an area development agreement first, then a franchise agreement for each shop. These figures come from the company's Franchise Disclosure Document dated April 10, 2026, as amended August 26, 2026.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A new Jersey Mike's costs $436,176 to $1,162,228 to open, according to the 2026 Franchise Disclosure Document (FDD) from franchisor A Sub Above, LLC. That covers a $10,000 development fee, a $20,000 franchise fee, a $10,000 grand opening advertising fee, the build-out, equipment and three months of operating funds. After opening you pay a 6.5% royalty plus 5% to two advertising funds. Franchised shops averaged $1,367,578 in 2025 sales.
            </p>
          </div>
          <p>
            Funding a Jersey Mike's build-out? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Is in the Jersey Mike's Initial Investment?</h2>
            <p>
              Item 7 of the FDD lists the estimated cost to open one franchised restaurant:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>Cost</th><th>FDD estimate</th><th>Paid to</th></tr>
                </thead>
                <tbody>
                  <tr><td>Development fee</td><td>$10,000</td><td>Company, at signing</td></tr>
                  <tr><td>Initial franchise fee</td><td>$20,000</td><td>Company, at signing</td></tr>
                  <tr><td>Rent, CAM, taxes and deposits (first 3 months)</td><td>$10,579 to $19,848</td><td>Landlord</td></tr>
                  <tr><td>Architectural fees</td><td>$8,412 to $29,827</td><td>Approved suppliers</td></tr>
                  <tr><td>Leasehold improvements</td><td>$147,495 to $658,581</td><td>Landlord or contractors</td></tr>
                  <tr><td>Equipment, furniture and smallwares</td><td>$138,434 to $159,872</td><td>Designated and approved suppliers</td></tr>
                  <tr><td>Initial inventory</td><td>$13,805 to $25,797</td><td>Approved suppliers</td></tr>
                  <tr><td>Insurance</td><td>$4,125 to $21,670</td><td>Your insurer</td></tr>
                  <tr><td>Training (travel, lodging, wages)</td><td>$14,299 to $27,879</td><td>Various</td></tr>
                  <tr><td>Grand opening advertising</td><td>$10,000</td><td>Company, at signing</td></tr>
                  <tr><td>Exterior signage</td><td>$12,087 to $38,838</td><td>Approved suppliers</td></tr>
                  <tr><td>Interior branding and graphics</td><td>$3,507 to $10,419</td><td>Approved suppliers</td></tr>
                  <tr><td>Uniforms, office, TV, sound and security</td><td>$6,116 to $19,458</td><td>Approved suppliers</td></tr>
                  <tr><td>POS system</td><td>$7,500 to $15,000</td><td>Designated suppliers</td></tr>
                  <tr><td>POS connection to private network</td><td>$4,500</td><td>Company</td></tr>
                  <tr><td>POS license fee</td><td>$2,000 to $4,000</td><td>Company</td></tr>
                  <tr><td>Credit card processing software fee</td><td>$750</td><td>Company</td></tr>
                  <tr><td>Professional fees</td><td>$4,577 to $28,234</td><td>Accountant, lawyer</td></tr>
                  <tr><td>Business licenses and permits</td><td>$500 to $25,000</td><td>Local and state agencies</td></tr>
                  <tr><td>Additional funds, 3 months</td><td>$17,490 to $32,555</td><td>Suppliers, employees</td></tr>
                  <tr><td><strong>Total</strong></td><td><strong>$436,176 to $1,162,228</strong></td><td></td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The FDD says a typical Jersey Mike's runs from 1,000 to 2,000 square feet in a retail shopping center. Leasehold improvements can be lower with a landlord construction allowance, and higher if the space needs more HVAC, a hood system or a grease trap, or if you build a freestanding building. Of the total, $47,250 to $49,250 is paid to the company.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Are the Jersey Mike's Franchise Fees?</h2>
            <ul><li>Development fee: $10,000 times the number of restaurants in your Area Development Agreement. You sign this agreement even for one shop. It is fully earned at signing and not refundable, even if you never open.</li><li>Initial franchise fee: $20,000 each time you sign a Franchise Agreement. It is not refundable. No part of the development fee is credited toward it.</li><li>Grand opening advertising fee: $10,000, paid when you sign the Franchise Agreement. The company runs the grand opening program.</li><li>Technology: $4,500 to connect your POS to the company network, a POS license of $2,000 for one register or $4,000 for two, and a $750 card processing software fee.</li></ul>
            <p>
              You sign each Franchise Agreement only after the company accepts a signed lease for that location. The FDD notes that in 2025 the company charged some existing franchisees a reduced $8,500 franchise fee for additional shops. It also describes the Coach Rod Smith Program, under which certain qualified managers of existing Jersey Mike's restaurants may receive financing from a company affiliate to open their own shop.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does Jersey Mike's Charge Every Week?</h2>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>Fee</th><th>Amount</th></tr>
                </thead>
                <tbody>
                  <tr><td>Continuing royalty</td><td>6.5% of gross receipts, paid weekly</td></tr>
                  <tr><td>Corporate Advertising and Development Fund</td><td>Currently 1% of gross receipts</td></tr>
                  <tr><td>National Media Fund</td><td>4% of gross receipts</td></tr>
                  <tr><td>POS software license and support</td><td>Currently $395 a month (may rise to $795)</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The two advertising funds together cannot exceed 6% of gross receipts. Today they total 5%, so royalty and advertising come to 11.5% of sales. On a $25,000 week, that is $2,875 (our math).
            </p>
          </section>

          <section className="prose-block">
            <h2>How Much Does a Jersey Mike's Make?</h2>
            <p>
              Item 19 reports 2025 unit volume (sales less taxes, refunds, discounts and coupons) for 2,606 traditional franchised restaurants open more than 360 days of the January 1 to December 28, 2025 period:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>Measure</th><th>2025 unit volume</th></tr>
                </thead>
                <tbody>
                  <tr><td>Average</td><td>$1,367,578</td></tr>
                  <tr><td>Median</td><td>$1,305,850</td></tr>
                  <tr><td>Highest</td><td>$3,228,616</td></tr>
                  <tr><td>Lowest</td><td>$512,332</td></tr>
                  <tr><td>Met or beat the average</td><td>1,148 restaurants (44%)</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              These are sales, not profit. The FDD does not report profit, and newer shops, non-traditional sites and company-run shops were left out. At the average, the 6.5% royalty and 5% advertising would come to about $157,271 a year (our math), before food, labor and rent.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Long Is a Jersey Mike's Franchise?</h2>
            <p>
              The Franchise Agreement runs 10 years from your restaurant's opening date, and you can renew for one more 10-year term if you have complied with the agreement. Item 20 shows 3,201 franchised and 26 company-owned Jersey Mike's restaurants at the end of 2025, up from 2,955 franchised a year earlier.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Jersey Mike's Franchisees Pay for the Build-Out?</h2>
            <p>
              Leasehold improvements and equipment make up most of the budget. The FDD notes that equipment can be bought or leased from approved suppliers, and that the cost depends on financing terms. Most owners combine cash with an SBA or bank loan and equipment financing. See <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>, <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link> and <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link>, and test a payment against expected sales with the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link>.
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
              <li>A Sub Above, LLC (Jersey Mike's), Franchise Disclosure Document dated April 10, 2026, as amended August 26, 2026: cover page and Items 5, 6, 7, 17, 19 and 20. Filed with the Minnesota Department of Commerce; search "A Sub Above" in the <a href="https://cards.web.commerce.state.mn.us/franchise-registrations?doSearch=true&amp;franchisor=A%20Sub%20Above" target="_blank" rel="noopener noreferrer">Minnesota CARDS franchise registrations database</a> (Clean FDD, file 37192-202608-03).</li>
              <li>All sources checked December 27, 2026. Computed figures are labeled "our math." Ask Jersey Mike's for the FDD that applies to you; terms change each year.</li>
            </ul>
            <p>
              This site is not affiliated with, endorsed by or sponsored by Jersey Mike's. Brand names are trademarks of their owners.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Read the full FDD, get a lease quote and a contractor bid for your space, and line up financing before you sign the area development agreement. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
