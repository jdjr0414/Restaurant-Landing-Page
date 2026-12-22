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

const PATH = '/texas-liquor-license-cost';
const H1 = 'How Much Is a Liquor License in Texas?';

/**
 * Every figure on this page comes from the Texas Alcoholic Beverage Commission (two-year fee
 * chart, fees effective 2021-09-01; maximum local fees chart; bonds, new license, renewal,
 * permit types, FAQ and local government pages), the Texas Alcoholic Beverage Code
 * (ss. 11.03, 11.08, 11.09, 11.11, 11.38, 11.39, 11.391), Texas Health and Safety Code
 * s. 437.01235, the Texas Comptroller mixed beverage tax pages, and the Bexar County permit
 * fee page. Computed totals are sums of those figures. Sources checked 2026-12-22.
 */
const faqItems = [
  {
    q: 'How much is a liquor license in Texas?',
    a: 'TABC fees run $1,100 to $5,300 for a two-year term, depending on the permit. A full bar Mixed Beverage Permit (MB) is $5,300 for the first two years and $2,650 for each renewal. A Wine and Malt Beverage Retailer\'s Permit (BG) is $1,900, and a beer-only Retail Dealer\'s On-Premise License (BE) is $1,100. Restaurants that qualify can add the $1,100 Food and Beverage Certificate (FB), which removes the conduct bond.',
  },
  {
    q: 'How long does it take to get a liquor license in Texas?',
    a: 'TABC says it takes about 30 to 35 days from the date it receives a complete application to issue a new license. If your location has not been licensed for on-premises sales recently, an outdoor sign must be posted for 60 days before the permit is issued, so the sign can set the real timeline. Start early and answer any TABC request for information within 10 business days.',
  },
  {
    q: 'What are the requirements for a liquor license in Texas?',
    a: 'You apply through TABC\'s AIMS system and get certifications from your city, your county, the Texas Secretary of State and the Texas Comptroller. The Comptroller will only sign off if you hold an active sales tax permit at the location and are not behind on state taxes. Depending on the permit and location, you may also need a 60-day sign, a newspaper notice and a surety bond.',
  },
  {
    q: 'Is it hard to get a liquor license in Texas?',
    a: 'Texas issues permits by application, so you do not need to win a drawing or buy a permit from someone else. The location has to be wet for the type of sale, the city and county must certify that, and the public or local officials can protest an application. The work is in the paperwork, the certifications and the timeline, not in finding a permit to buy.',
  },
  {
    q: 'Can I buy an existing liquor license in Texas?',
    a: 'No. The Texas Alcoholic Beverage Code calls a permit a purely personal privilege and says it is not property. If you buy a restaurant that serves alcohol, plan on applying for your own permit and budgeting the TABC fee, bonds and timeline as a new applicant.',
  },
  {
    q: 'Do restaurants pay a city or county liquor fee in Texas?',
    a: 'Often not. Since September 1, 2023, Texas law bars a city, county or public health district from charging the local alcohol permit fee to a food service establishment that has already paid a fee to operate. Cities and counties also cannot charge a local fee on a Mixed Beverage Permit for its first three years. A bar without a food permit can be charged up to half of the 2021 state fee.',
  },
];

export function TexasLiquorLicenseCostPage() {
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
          { name: 'Liquor License Financing', path: '/restaurant-liquor-license-financing' },
          { name: 'Texas Liquor License Cost', path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-22" dateModified="2026-12-22" />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            In Texas the TABC fee is the same in every county; there is no population tier. What changes the total is which permit you pick, whether you add a Food and Beverage Certificate, and whether you need a bond. This guide covers the current TABC fees, the extra costs, and what a restaurant actually pays.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A Texas liquor license costs $1,100 to $5,300 in TABC fees for a two-year term, depending on the permit. A full bar Mixed Beverage Permit (MB) is $5,300 for the first two years and $2,650 per renewal. A Wine and Malt Beverage Retailer's Permit (BG) is $1,900, and a beer-only BE license is $1,100. Restaurants that qualify can add a $1,100 Food and Beverage Certificate, which removes the $5,000 conduct bond. Texas permits are issued by application, not bought from another owner.
            </p>
          </div>
          <p>
            Paying for permits, a bar build-out and opening inventory at once? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-22">Updated: December 22, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are the TABC Liquor License Fees?</h2>
            <p>
              The Texas Alcoholic Beverage Commission (TABC) charges one fee per two-year term. A permit expires on the second anniversary of the date it is issued. These are the retail fees on TABC's current fee chart (fees effective September 1, 2021, checked December 22, 2026):
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Permit or license</th>
                    <th>What it allows</th>
                    <th>TABC fee (2 years)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Mixed Beverage Permit (MB)</td>
                    <td>Liquor, wine and beer for on-premise consumption (a full bar)</td>
                    <td>$5,300 original; $2,650 renewal</td>
                  </tr>
                  <tr>
                    <td>Wine and Malt Beverage Retailer's Permit (BG)</td>
                    <td>Wine and beer for on- and off-premise consumption</td>
                    <td>$1,900</td>
                  </tr>
                  <tr>
                    <td>Retail Dealer's On-Premise License (BE)</td>
                    <td>Beer for on-premise consumption; needs adequate customer seating</td>
                    <td>$1,100</td>
                  </tr>
                  <tr>
                    <td>Food and Beverage Certificate (FB)</td>
                    <td>Add-on for MB, BG or BE holders that qualify as a restaurant</td>
                    <td>$1,100</td>
                  </tr>
                  <tr>
                    <td>Late Hours Certificate (LH)</td>
                    <td>Add-on to sell and serve from midnight to 2 a.m.</td>
                    <td>$1,100</td>
                  </tr>
                  <tr>
                    <td>Brewpub License (BP)</td>
                    <td>Add-on to brew beer and sell it at the brewpub</td>
                    <td>$1,100</td>
                  </tr>
                  <tr>
                    <td>Package Store Permit (P)</td>
                    <td>Liquor, wine and beer to go (a liquor store)</td>
                    <td>$1,800</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The MB is the only retail permit with a lower renewal fee. The others cost the same at each renewal, according to TABC's chart, which lists the total fee you pay when you apply or renew.
            </p>
          </section>

          <section className="prose-block">
            <h2>Which Permit Does a Restaurant Need?</h2>
            <p>
              Pick the permit by what you plan to pour:
            </p>
            <ul>
              <li><strong>Cocktails and spirits:</strong> a Mixed Beverage Permit (MB). TABC notes that in some cases an MB holder must also hold a Food and Beverage Certificate, and it labels that combination "MB with FB required."</li>
              <li><strong>Beer and wine only:</strong> a Wine and Malt Beverage Retailer's Permit (BG). It also lets you sell wine and beer to go.</li>
              <li><strong>Beer only:</strong> a Retail Dealer's On-Premise License (BE).</li>
              <li><strong>Open past midnight:</strong> add a Late Hours Certificate (LH) to an MB, BG or BE.</li>
              <li><strong>Delivering wine and beer:</strong> a BG holder can get a Local Cartage Permit (E) to deliver to customers in the same county. TABC's fee chart does not list a fee for it, so ask your local TABC office.</li>
            </ul>
            <p>
              Food trucks are a special case. TABC only issues permits to a permanent physical address certified by local authorities, and a truck that moves around a city does not have one.
            </p>
          </section>

          <section className="prose-block">
            <h2>Is the $1,100 Food and Beverage Certificate Worth It?</h2>
            <p>
              For most restaurants, yes. The FB certificate is available to MB, BG and BE holders. To qualify, the business must meet the legal definition of a restaurant or keep alcohol sales at 60% or less of total sales, along with other requirements in TABC Rule 33.5.
            </p>
            <p>
              The main payoff is the bond. TABC requires a conduct surety bond only from retailers that do not hold an FB certificate, and the extra performance bond in the four largest counties also applies only to BE and BG holders without one. Holding an FB certificate does not shrink the TABC fee itself; it is an extra $1,100 every two years.
            </p>
          </section>

          <section className="prose-block">
            <h2>Do You Need a Surety Bond for a Texas Liquor License?</h2>
            <p>
              Only if you do not hold an FB certificate. TABC lists these bonds for retailers:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Bond</th>
                    <th>Who needs it</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Conduct surety bond</td>
                    <td>Retailers without an FB certificate, more than 1,000 feet from a public school</td>
                    <td>$5,000</td>
                  </tr>
                  <tr>
                    <td>Conduct surety bond</td>
                    <td>Retailers without an FB certificate, within 1,000 feet of a public school</td>
                    <td>$10,000</td>
                  </tr>
                  <tr>
                    <td>Performance bond</td>
                    <td>BE or BG holders without an FB certificate in Bexar, Harris, Dallas or Tarrant County</td>
                    <td>$2,000 (can rise after violations)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The amount is what the bond guarantees, not what you pay. You can post a surety bond, a letter of credit or an assigned certificate of deposit. A surety company charges a premium to issue a bond; the state does not set that price, so get quotes. Under the Alcoholic Beverage Code, a permit holder who has held its permit for three years, has had no revocation in five years and has operated continuously at the location for three years does not have to furnish the conduct bond at renewal.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Do Texas Cities and Counties Charge?</h2>
            <p>
              Cities and counties may charge their own fee when TABC issues or renews a permit, but the law limits it:
            </p>
            <ul>
              <li>The local fee cannot exceed half of the fee set in the Alcoholic Beverage Code as of August 31, 2021.</li>
              <li>No local fee is allowed on a Mixed Beverage Permit during the three years after it is first issued, or on local cartage permits.</li>
              <li>Since September 1, 2023, no local alcohol fee can be charged to a food service establishment that has already paid a fee to operate to the state or to a county, city or public health district (Health and Safety Code s. 437.01235).</li>
              <li>The FB and Late Hours certificates are not permits, so no local fee is authorized on them.</li>
            </ul>
            <p>
              Here are TABC's maximum local fees for a two-year period on the restaurant permits:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Permit</th>
                    <th>Most counties</th>
                    <th>Bexar, Dallas, Harris, Tarrant</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>BG (wine and beer)</td>
                    <td>$175</td>
                    <td>$1,000 original; $750 renewal</td>
                  </tr>
                  <tr>
                    <td>BE (beer)</td>
                    <td>$150</td>
                    <td>$1,000 original; $750 renewal</td>
                  </tr>
                  <tr>
                    <td>MB (full bar)</td>
                    <td colSpan={2}>None at original issue; then up to $1,125 at the 1st renewal (exempt in its first year), $1,500 at the 2nd, and $750 at the 3rd and later</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Bexar County, for example, publishes a county fee of $1,000 for an original BG, $750 for a BG renewal, and $1,125, $1,500 and $750 for an MB's first three renewals. The state fee columns on that county page are older than TABC's current chart, so use TABC's chart for the state part. Ask your city and county tax office what applies to you, because you cannot renew a TABC permit until local fees and taxes are paid.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Taxes Come With a Mixed Beverage Permit?</h2>
            <p>
              This is the cost owners miss. The Texas Comptroller collects two taxes on alcohol sold by an MB holder:
            </p>
            <ul>
              <li><strong>Mixed beverage gross receipts tax:</strong> 6.7% of alcohol sales, paid by the business and due monthly by the 20th.</li>
              <li><strong>Mixed beverage sales tax:</strong> 8.25% on mixed beverage sales, charged to the customer.</li>
            </ul>
            <p>
              A restaurant selling $20,000 of alcohol a month owes about $1,340 a month in gross receipts tax ($20,000 x 6.7%), or about $16,080 a year. BG and BE holders do not pay these two taxes; only regular sales tax applies to their beer and wine sales. Every MB holder also needs a sales tax permit.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Would a Dallas County Restaurant Pay?</h2>
            <p>
              Dallas County is one of the four counties with the higher local fee caps and the performance bond rule. Here is the first two-year term for four common setups, using TABC's fee chart, bond rules and maximum local fees:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Setup</th>
                    <th>TABC fees (first 2 years)</th>
                    <th>Bonds to post</th>
                    <th>Local fee</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Restaurant, full bar (MB + FB)</td>
                    <td>$6,400</td>
                    <td>None</td>
                    <td>None for the first 3 years</td>
                  </tr>
                  <tr>
                    <td>Restaurant, beer and wine (BG + FB)</td>
                    <td>$3,000</td>
                    <td>None</td>
                    <td>None if you pay a food permit fee</td>
                  </tr>
                  <tr>
                    <td>Bar, full liquor, no FB (MB)</td>
                    <td>$5,300</td>
                    <td>$5,000 conduct ($10,000 near a school)</td>
                    <td>None for the first 3 years</td>
                  </tr>
                  <tr>
                    <td>Bar, beer and wine, no FB (BG)</td>
                    <td>$1,900</td>
                    <td>$5,000 conduct + $2,000 performance</td>
                    <td>Up to $1,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The full-bar restaurant renews for $3,750 ($2,650 MB plus $1,100 FB), so its TABC fees over four years total $10,150. Adding late hours is another $1,100 per term. On top of that come the bond premiums if you need a bond, the mixed beverage gross receipts tax, and the cost of the sign and newspaper notice.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Long Does It Take to Get a Liquor License in Texas?</h2>
            <p>
              TABC says to expect about 30 to 35 days from the date it receives a complete application. The steps:
            </p>
            <ol>
              <li>Register the business with the Texas Secretary of State and the Comptroller, and get a sales tax permit for the location.</li>
              <li>Apply in TABC's AIMS system. Paper applications are allowed but take longer.</li>
              <li>Get the city and county to certify that the location is wet for the sale you want. They have 30 days to certify or refuse.</li>
              <li>If the location has not been licensed for on-premises sales in the past two years, post the 60-day outdoor sign. It must be up for 60 days before the permit is issued.</li>
              <li>For a Mixed Beverage Permit, publish notice in two consecutive issues of a local newspaper at your own expense. Renewals do not need a notice.</li>
              <li>Answer any TABC request within 10 business days, or TABC removes the application and refunds the application fee.</li>
            </ol>
            <p>
              Once you have the permit, you can renew up to 30 days before it expires, or up to 30 days after with a late fee. After that you have to file a new application and pay new-permit fees. A permit can be moved to a new location only by applying for a change of location, which can be protested like a new application.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Owners Pay for a Texas Liquor License?</h2>
            <p>
              The TABC fee itself is a few thousand dollars and usually comes out of operating cash. The bigger bill is everything around it: the bar build-out, coolers and glassware, opening inventory, and a few months of the 6.7% gross receipts tax before the bar pays for itself. Owners cover those with savings, a <Link to="/restaurant-term-loans">restaurant term loan</Link>, an <Link to="/sba-loans-for-restaurants">SBA loan for restaurants</Link> when buying or building out a location, or short-term working capital. Lenders look at your sales history, so an open restaurant with steady deposits has more options.
            </p>
            <p>
              See <Link to="/restaurant-liquor-license-financing">restaurant liquor license financing</Link> for how each option works, <Link to="/bar-financing">bar financing</Link> if alcohol is your main business, and the <Link to="/blog/restaurant-liquor-license-renewal">liquor license renewal guide</Link> for keeping the permit current.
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
              <li><a href="https://www.tabc.texas.gov/static/sites/default/files/2021-08/tabc-sept-2021-two-year-licensing-fees.pdf" target="_blank" rel="noopener noreferrer">TABC licensing fees, two-year fees effective September 1, 2021</a> (linked from the <a href="https://www.tabc.texas.gov/services/tabc-licenses-permits/new-tabc-licenses-permits/tabc-license-permit-fees-chart/" target="_blank" rel="noopener noreferrer">TABC License and Permit Fees Chart page</a>)</li>
              <li><a href="https://www.tabc.texas.gov/static/sites/default/files/2021-08/tabc-sept-2021-maximum-local-fees.pdf" target="_blank" rel="noopener noreferrer">TABC maximum local fees, effective September 1, 2021</a> and the <a href="https://www.tabc.texas.gov/public-information/local-government-officials/" target="_blank" rel="noopener noreferrer">TABC local government officials page</a></li>
              <li><a href="https://www.tabc.texas.gov/services/tabc-licenses-permits/bonds/" target="_blank" rel="noopener noreferrer">TABC bonds</a></li>
              <li><a href="https://www.tabc.texas.gov/services/tabc-licenses-permits/tabc-license-permit-types/" target="_blank" rel="noopener noreferrer">TABC license and permit types</a></li>
              <li><a href="https://www.tabc.texas.gov/services/tabc-licenses-permits/new-tabc-licenses-permits/" target="_blank" rel="noopener noreferrer">TABC new licenses and permits</a>, <a href="https://www.tabc.texas.gov/faqs/tabc-license-permit-faqs/" target="_blank" rel="noopener noreferrer">TABC license and permit FAQs</a> and <a href="https://www.tabc.texas.gov/services/tabc-licenses-permits/tabc-license-permit-renewals/" target="_blank" rel="noopener noreferrer">TABC renewals</a></li>
              <li><a href="https://statutes.capitol.texas.gov/Docs/AL/htm/AL.11.htm" target="_blank" rel="noopener noreferrer">Texas Alcoholic Beverage Code chapter 11</a> (ss. 11.03, 11.08, 11.09, 11.11, 11.38, 11.39, 11.391)</li>
              <li><a href="https://statutes.capitol.texas.gov/Docs/HS/htm/HS.437.htm" target="_blank" rel="noopener noreferrer">Texas Health and Safety Code s. 437.01235</a></li>
              <li><a href="https://comptroller.texas.gov/taxes/mixed-beverage/" target="_blank" rel="noopener noreferrer">Texas Comptroller mixed beverage taxes</a>, <a href="https://comptroller.texas.gov/taxes/mixed-beverage/receipts.php" target="_blank" rel="noopener noreferrer">gross receipts tax</a> and <a href="https://comptroller.texas.gov/taxes/mixed-beverage/sales.php" target="_blank" rel="noopener noreferrer">sales tax</a></li>
              <li><a href="https://www.bexar.org/1523/Permit-Fees" target="_blank" rel="noopener noreferrer">Bexar County permit fees</a></li>
              <li>All sources checked December 22, 2026.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Choose your permit, decide on the FB certificate, and price the bond and local fee for your county. If the bar build-out and opening inventory are more than your cash on hand, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
