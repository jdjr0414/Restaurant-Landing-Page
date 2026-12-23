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

const PATH = '/california-liquor-license-cost';
const H1 = 'How Much Is a Liquor License in California?';

/**
 * Every fee on this page comes from the California Department of Alcoholic Beverage Control (ABC):
 * License Fees page, Application Fee Schedules and Annual Fee Schedule (both effective 2026-01-01),
 * Upcoming License Fee Schedules (effective 2027-01-01, +3.31%), Priority Registration Drawings page
 * and the licensing FAQ (Bus. & Prof. Code sections cited there). Computed totals are sums of those
 * figures. ABC does not publish open-market sale prices for existing licenses, so none are quoted.
 * Sources checked 2026-12-22.
 */
const faqItems = [
  {
    q: 'How much is a liquor license in California?',
    a: 'In 2026, a new Type 41 beer and wine license for a restaurant costs $1,700 in ABC fees ($1,135 application plus a $565 annual fee). A new Type 47 full liquor license for a restaurant costs $19,840 to apply plus an annual fee of $985 to $1,545, but new Type 47s are only issued to winners of the yearly priority drawing. Most owners buy an existing Type 47 from another licensee instead, and that price is set by the seller, not the state.',
  },
  {
    q: 'Are California liquor license fees going up in 2027?',
    a: 'Yes. ABC says all application and annual fees rise 3.31% on January 1, 2027. The Type 41 application fee goes from $1,135 to $1,170 and its annual fee from $565 to $580. The priority Type 47 application fee goes from $19,840 to $20,495, and the top Type 47 annual fee goes from $1,545 to $1,595.',
  },
  {
    q: 'What is the difference between a Type 41 and a Type 47 license?',
    a: 'A Type 41 lets a bona fide eating place sell beer and wine. A Type 47 is an on-sale general license for a bona fide eating place, so it adds distilled spirits. Both require a real restaurant with a suitable kitchen that serves meals. General licenses like the Type 47 are limited by county population; beer and wine licenses are available year-round.',
  },
  {
    q: 'How long does it take to get a liquor license in California?',
    a: 'ABC says most investigations take about 55 to 65 days, and by law a license cannot be issued in less than 30 days. You must post a public notice at the premises for 30 days, and local officials can add conditions or protest. ABC warns applicants not to make big financial commitments or plan a grand opening before the license is approved.',
  },
  {
    q: 'Can I buy an existing liquor license in California?',
    a: 'Yes. The current holder and the buyer both sign a transfer application, and ABC reviews the buyer as if it were a new application. In 2026 the transfer fee is $1,565 when a general license is involved, or $420 for a beer and wine license, plus the annual fee. ABC may deny the transfer, so the license is not yours until ABC approves it.',
  },
  {
    q: 'Can I use a California liquor license as collateral for a loan?',
    a: 'No. California law (Business and Professions Code section 24076) bars a licensee from pledging the license as security for a loan. Lenders who finance a license purchase look at the rest of the business instead: sales history, equipment, and the owners\' credit.',
  },
];

export function CaliforniaLiquorLicenseCostPage() {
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
          { name: 'California Liquor License Cost', path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-22" dateModified="2026-12-22" />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            California has two very different answers. A beer and wine license costs a couple thousand dollars in state fees. A full liquor license is capped by county population, so most restaurants buy one from an existing holder. Here are the ABC fees for 2026, the increase that starts January 1, 2027, and what a restaurant actually pays.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> In 2026, a new Type 41 beer and wine license for a restaurant costs $1,700 in California ABC fees ($1,135 application plus $565 annual fee). A new Type 47 full liquor license costs $19,840 to apply plus a $985 to $1,545 annual fee, but it is only available to priority drawing winners. Buying an existing Type 47 costs $1,565 to transfer plus the annual fee and the seller's price. All ABC fees rise 3.31% on January 1, 2027.
            </p>
          </div>
          <p>
            Buying a license, a bar build-out and opening inventory at once? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-22">Updated: December 22, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are the California ABC Liquor License Fees?</h2>
            <p>
              The Department of Alcoholic Beverage Control (ABC) charges two kinds of fees. The application fee is paid once when you apply for a new license or a transfer and is generally not refundable. The annual fee keeps the license active each year; the first year's annual fee is due with the application and is refunded if the application is withdrawn or denied. These are the restaurant license fees on ABC's schedules (2026 fees effective January 1, 2026; 2027 fees effective January 1, 2027; checked December 22, 2026):
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Fee</th>
                    <th>2026</th>
                    <th>From Jan. 1, 2027</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Type 41 (beer and wine) application</td>
                    <td>$1,135</td>
                    <td>$1,170</td>
                  </tr>
                  <tr>
                    <td>Type 41 annual fee</td>
                    <td>$565</td>
                    <td>$580</td>
                  </tr>
                  <tr>
                    <td>Type 47 application (priority drawing)</td>
                    <td>$19,840</td>
                    <td>$20,495</td>
                  </tr>
                  <tr>
                    <td>Type 47 annual, city over 40,000</td>
                    <td>$1,545</td>
                    <td>$1,595</td>
                  </tr>
                  <tr>
                    <td>Type 47 annual, city 20,000 to 40,000</td>
                    <td>$1,260</td>
                    <td>$1,305</td>
                  </tr>
                  <tr>
                    <td>Type 47 annual, under 20,000 or unincorporated</td>
                    <td>$985</td>
                    <td>$1,015</td>
                  </tr>
                  <tr>
                    <td>Transfer to a buyer, general license</td>
                    <td>$1,565</td>
                    <td>$1,620</td>
                  </tr>
                  <tr>
                    <td>Transfer to a buyer, beer and wine</td>
                    <td>$420</td>
                    <td>$435</td>
                  </tr>
                  <tr>
                    <td>Moving a license to new premises</td>
                    <td>$975</td>
                    <td>$1,010</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The Type 48 (a bar where minors may not enter) and the Type 75 brewpub-restaurant pay the same annual fees as the Type 47. If one application covers more than one license type for the same premises, ABC charges only the highest application fee.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Is a Type 47 License So Hard to Get?</h2>
            <p>
              ABC calls licenses that allow beer, wine and distilled spirits "general" licenses. Their number is limited based on each county's population, and new ones are offered only once a year through a public lottery ABC calls the priority process. For 2026, ABC accepted priority applications from September 14 to 25 and held drawings in late October in counties with more applicants than licenses.
            </p>
            <p>
              If you do not win a drawing, or your county has no new licenses, the other route is to buy an existing general license from a current holder and transfer it to your restaurant. A general license can also move into a different county only through an intercounty priority drawing, which carries a $7,515 application fee in 2026 ($7,765 from January 1, 2027).
            </p>
            <p>
              Beer and wine licenses are different. ABC accepts applications for them year-round, so a restaurant that can live without spirits can usually skip the drawing and the purchase price.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Much Does It Cost to Buy a Type 47 License?</h2>
            <p>
              The state fees for a transfer are small: $1,565 in 2026 plus the first annual fee. The purchase price is not. The seller sets it, and ABC's fee schedules list only state fees, not sale prices, so this guide does not quote a market price. Ask a licensing broker or attorney for recent sales in your county, and get the price in writing before you sign a lease that depends on it.
            </p>
            <p>
              A few rules shape the deal:
            </p>
            <ul>
              <li><strong>ABC must approve it.</strong> Both parties sign the transfer application, and ABC reviews the buyer like a new applicant. Filing the application does not transfer the license.</li>
              <li><strong>Escrow may be required.</strong> ABC says some applicants must open an escrow, or get a certified copy of a Notice of Intended Transfer from the County Recorder, before filing.</li>
              <li><strong>You can operate during the transfer</strong> with a 120-day temporary permit, if the premises is currently licensed and has operated within the 30 days before you apply.</li>
              <li><strong>The license cannot secure a loan.</strong> Under Business and Professions Code section 24076, a licensee cannot pledge the license as security for a loan.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>What Would a California Restaurant Pay?</h2>
            <p>
              Here is the first-year ABC cost for three common setups in a city of more than 40,000 people, using ABC's application and annual fees:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Setup</th>
                    <th>ABC fees, 2026</th>
                    <th>From Jan. 1, 2027</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>New Type 41, beer and wine</td>
                    <td>$1,700</td>
                    <td>$1,750</td>
                  </tr>
                  <tr>
                    <td>New Type 47 won in the priority drawing</td>
                    <td>$21,385</td>
                    <td>$22,090</td>
                  </tr>
                  <tr>
                    <td>Existing Type 47 bought from an owner</td>
                    <td>$3,110 + price</td>
                    <td>$3,215 + price</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              After the first year, the beer and wine restaurant pays $565 a year ($580 from 2027) and the Type 47 restaurant pays $1,545 ($1,595 from 2027). In a smaller city the Type 47 annual fee drops to $1,260 or $985. On top of ABC's fees come local permits, any newspaper notice ABC requires, and the bar build-out itself.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Long Does It Take to Get a Liquor License in California?</h2>
            <p>
              ABC says most investigations take about 55 to 65 days, and by law a license cannot be issued in less than 30 days. The steps:
            </p>
            <ol>
              <li>Meet with your local ABC district office, which tells you the license type, forms and fees you need.</li>
              <li>Get zoning approval, open an escrow, or get a certified copy of a Notice of Intended Transfer from the County Recorder if your application needs one.</li>
              <li>File the application and pay the application fee and first annual fee. All parties generally appear in person.</li>
              <li>Post the Public Notice of Application at the premises for 30 days. ABC may also require a newspaper notice or mailed notice to residents within 500 feet.</li>
              <li>ABC sends the application to local police and the city council or county board, who can ask for conditions or protest.</li>
              <li>Once issued, the license must be in use within 30 days unless ABC approves a delay for construction.</li>
            </ol>
            <p>
              If your area already has too many licenses, the city council or board of supervisors has 90 days to decide whether a new one would serve public convenience or necessity. If it does not decide in time, ABC can still issue the license if you show that it would.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Happens If You Renew Late?</h2>
            <p>
              ABC sends a renewal notice each year, but paying on time is your job. If the annual fee is paid within 60 days after the deadline, ABC adds a penalty of 50% of the license fee. Between 60 and 90 days late, the penalty is 100%. After 90 days the license is automatically revoked, which for a Type 47 can mean losing a license you paid a premium to buy.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Owners Pay for a California Liquor License?</h2>
            <p>
              A Type 41 is usually paid from operating cash. Buying a Type 47 is a different scale of purchase, and because California law bars pledging the license itself, financing comes from the business: savings, a <Link to="/restaurant-term-loans">restaurant term loan</Link>, an <Link to="/sba-loans-for-restaurants">SBA loan for restaurants</Link> when the license is part of buying or building out a location, or working capital for the bar build-out and opening inventory. Lenders look at your sales history, so an open restaurant with steady deposits has more options.
            </p>
            <p>
              See <Link to="/restaurant-liquor-license-financing">restaurant liquor license financing</Link> for how each option works and <Link to="/bar-financing">bar financing</Link> if alcohol is your main business. Comparing states? See the <Link to="/texas-liquor-license-cost">Texas</Link> and <Link to="/florida-liquor-license-cost">Florida</Link> liquor license cost guides.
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
              <li><a href="https://www.abc.ca.gov/licensing/license-fees/" target="_blank" rel="noopener noreferrer">California ABC, License Fees</a> (fee types, population tiers, late-payment penalties, January 1, 2027 increase of 3.31%)</li>
              <li><a href="https://www.abc.ca.gov/licensing/license-fees/application-fee-schedules/" target="_blank" rel="noopener noreferrer">California ABC, Application Fee Schedules, effective January 1, 2026</a></li>
              <li><a href="https://www.abc.ca.gov/licensing/license-fees/annual-fee-schedule/" target="_blank" rel="noopener noreferrer">California ABC, Annual Fee Schedule, effective January 1, 2026</a></li>
              <li><a href="https://www.abc.ca.gov/licensing/license-fees/upcoming-license-fees/application-fee-schedules/" target="_blank" rel="noopener noreferrer">California ABC, upcoming application fees</a> and <a href="https://www.abc.ca.gov/licensing/license-fees/upcoming-license-fees/annual-fee-schedule/" target="_blank" rel="noopener noreferrer">upcoming annual fees</a>, effective January 1, 2027</li>
              <li><a href="https://www.abc.ca.gov/licensing/priority-registration-drawings/" target="_blank" rel="noopener noreferrer">California ABC, Priority Registration Drawings</a></li>
              <li><a href="https://www.abc.ca.gov/licensing/frequently-asked-questions/" target="_blank" rel="noopener noreferrer">California ABC, Frequently Asked Questions</a> (license types, transfers, timeline, notices; Bus. &amp; Prof. Code ss. 23038, 23787, 23958, 23985, 24040, 24070, 24076)</li>
              <li>All sources checked December 22, 2026.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Decide whether beer and wine is enough. If you need spirits, check whether your county has a priority drawing, and price existing Type 47 licenses before you commit to a lease. If the license, build-out and opening inventory add up to more than your cash on hand, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
