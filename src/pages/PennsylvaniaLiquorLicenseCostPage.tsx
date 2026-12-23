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

const PATH = '/pennsylvania-liquor-license-cost';
const H1 = 'How Much Is a PA Liquor License?';

/**
 * Fees come from the Pennsylvania Liquor Control Board (PLCB) "License and Permit Fees, effective
 * September 2026" schedule. Quota rules come from the PLCB Quota System page. Auction terms come from
 * the PLCB "Submit a Bid for an Expired Pennsylvania Restaurant Liquor License" page, and prices from
 * the PLCB's "16th Restaurant License Auction Top Bidders, October 2026" list. The PLCB says private
 * license sales are not tracked, so no private-sale price is quoted. Sources checked 2026-12-22.
 */
const faqItems = [
  {
    q: 'How much is a PA liquor license?',
    a: 'PLCB fees for a Restaurant Liquor (R) license are a $700 filing fee for a new application plus a yearly license fee of $250 to $700, depending on the municipality\'s population. The license itself is the expensive part. Most counties are over their quota, so owners buy an existing license privately or bid at a PLCB auction. In the October 2026 auction, winning bids ran from $30,000 to $350,000.',
  },
  {
    q: 'Why are Pennsylvania liquor licenses so expensive?',
    a: 'Pennsylvania generally allows one retail liquor license for every 3,000 people in a county, and most counties have more licenses than that because many date back to before the quota began in 1939. The PLCB cannot issue new licenses in a county over its quota, so new owners have to buy an existing license or win an expired one at auction.',
  },
  {
    q: 'How do PLCB liquor license auctions work?',
    a: 'The PLCB auctions expired restaurant liquor licenses, usually three or four times a year. Each license has a minimum bid of $25,000, and each bid needs a surety of $5,000 or 5% of the bid, whichever is higher. The highest bidder has 30 days to pay and up to six months to apply for the license.',
  },
  {
    q: 'How much does it cost to transfer a liquor license in Pennsylvania?',
    a: 'The PLCB fee is $650 for a person-to-person transfer, $550 for a place-to-place transfer, and $700 when both the owner and the location change. A surcharge of $5,000 or $15,000, depending on the county class, may apply if the license was approved through prior approval but never operated.',
  },
  {
    q: 'Can I move a Pennsylvania liquor license to another county?',
    a: 'As a general rule, no. The exception is the PLCB\'s excess auctions under Act 56 of 2025, where a winning bidder can ask to move the license to another county for an extra fee of $50,000 (first- through fourth-class counties) or $25,000 (fifth- through eighth-class counties). No more than two licenses can move into any one county per year this way.',
  },
  {
    q: 'What is the difference between an R license and an E license?',
    a: 'A Restaurant Liquor (R) license covers liquor, wine and beer. An Eating Place Retail Dispenser (E) license is for places selling beer only. Both are subject to the quota. The E license fee is $200 to $400 a year, compared with $250 to $700 for an R license, and both have a $700 filing fee for a new application.',
  },
];

export function PennsylvaniaLiquorLicenseCostPage() {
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
          { name: 'Pennsylvania Liquor License Cost', path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-22" dateModified="2026-12-22" />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            A Pennsylvania liquor license has two prices. The PLCB's fees are a few hundred dollars a year. The license itself costs tens or hundreds of thousands, because most counties are already over their quota. Here are the current PLCB fees, what licenses sold for at the latest state auction, and how the transfer works.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> PLCB fees for a Pennsylvania Restaurant Liquor (R) license are $700 to file a new application plus a yearly license fee of $250 to $700, based on municipal population (fees effective September 2026). Most counties are over quota, so owners buy an existing license privately or bid at a PLCB auction. In the October 2026 auction, the 16 licenses that drew bids sold for $30,000 to $350,000, and half went for $100,000 or less.
            </p>
          </div>
          <p>
            Buying a license and a bar build-out at once? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-22">Updated: December 22, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are the PLCB Liquor License Fees?</h2>
            <p>
              These are the fees on the PLCB's License and Permit Fees schedule, effective September 2026 (checked December 22, 2026). The PLCB notes that fees are subject to change.
            </p>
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
                    <td>R license, filing fee (new)</td>
                    <td>$700</td>
                  </tr>
                  <tr>
                    <td>R license, yearly fee</td>
                    <td>$250 to $700</td>
                  </tr>
                  <tr>
                    <td>E license (beer), yearly fee</td>
                    <td>$200 to $400</td>
                  </tr>
                  <tr>
                    <td>Renewal or validation filing fee</td>
                    <td>$30</td>
                  </tr>
                  <tr>
                    <td>Transfer, new owner</td>
                    <td>$650</td>
                  </tr>
                  <tr>
                    <td>Transfer, new location</td>
                    <td>$550</td>
                  </tr>
                  <tr>
                    <td>Transfer, owner and location</td>
                    <td>$700</td>
                  </tr>
                  <tr>
                    <td>Criminal history check</td>
                    <td>$22 a person</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The yearly license fee depends on the population of the municipality where the license sits. A $100 administration fee is deducted from the license fee, not added to it. Filing a renewal or validation less than 60 days before the license expires adds a $100 late fee, and filing within two years after it expires means a $250 total late fee. The schedule also lists surcharge columns, so ask the PLCB Bureau of Licensing whether one applies to your application.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Can't You Just Apply for a New PA Liquor License?</h2>
            <p>
              Because of the quota. The PLCB says there can generally be only one retail liquor license for every 3,000 people in a county, updated after each federal census. Restaurants, taverns, beer-only eating places and clubs count toward it. Most counties are over the quota because many licenses predate it, and the PLCB cannot issue new licenses in a county that is over. When a license in an over-quota county is revoked or not renewed, it ceases to exist.
            </p>
            <p>
              If your county is under its quota, you can apply to the PLCB directly. If it is at or over, you have two options:
            </p>
            <ul>
              <li><strong>Buy an existing license</strong> from a current holder and apply to transfer it. The PLCB approves or denies the transfer, but it says the sales themselves are private and not tracked.</li>
              <li><strong>Bid at a PLCB auction</strong> of expired restaurant licenses, created by Act 39 of 2016.</li>
            </ul>
            <p>
              A municipal quota of one license per 3,000 residents also applies. If your municipality is at or over it, the local government must approve a transfer into the municipality by a resolution passed at a public meeting. As a general rule, licenses cannot be moved between counties.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Do PA Liquor Licenses Sell For at Auction?</h2>
            <p>
              The PLCB publishes the top bid for every license in its auctions, so they are the best public price check. In the October 2026 auction (the 16th), 20 expired restaurant licenses were offered. Four drew no bids. The other 16 went for:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>October 2026 result</th>
                    <th>Winning bid</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Lowest (Minersville, Schuylkill)</td>
                    <td>$30,000</td>
                  </tr>
                  <tr>
                    <td>Reading, Berks</td>
                    <td>$31,344</td>
                  </tr>
                  <tr>
                    <td>Ephrata, Lancaster</td>
                    <td>$100,100</td>
                  </tr>
                  <tr>
                    <td>Lansdale, Montgomery</td>
                    <td>$175,000</td>
                  </tr>
                  <tr>
                    <td>Upper Saucon Twp., Lehigh</td>
                    <td>$185,000</td>
                  </tr>
                  <tr>
                    <td>Highest (Easton, Northampton)</td>
                    <td>$350,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Eight of the 16 winning bids were $100,000 or less, and six were $168,501 or more. Price depends heavily on the county and town where the license sits. Private sales are not reported, so ask a licensing attorney or broker what licenses have sold for in your county.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Does the PLCB Auction Work?</h2>
            <p>
              The current auction, the second in which winners can move licenses across county lines under Act 56 of 2025, offers 10 licenses in Armstrong, Carbon, Fayette, Forest, Indiana, Luzerne, Pike, Schuylkill, Somerset and Westmoreland counties. Sealed bids are due by noon on January 25, 2027. The rules:
            </p>
            <ul>
              <li>The minimum bid is $25,000 per license, and the highest bidder wins.</li>
              <li>Each bid needs a surety of $5,000 or 5% of the bid, whichever is higher.</li>
              <li>The winner has 30 days to pay and up to six months to apply for the license. If payment is late, the second-highest bidder gets the chance.</li>
              <li>A winner can list up to five other counties to move the license into. Moving it costs an extra $50,000 for a first- through fourth-class county or $25,000 for a fifth- through eighth-class county, and no county can take more than two such licenses a year.</li>
            </ul>
            <p>
              The PLCB says it generally runs three or four auctions a year, offering 25 to 35 licenses across the state.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Would a Pennsylvania Restaurant Pay?</h2>
            <p>
              Here are the PLCB fees for three common routes to an R license, not counting the purchase price or winning bid:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Route</th>
                    <th>PLCB fees to start</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>New R license, county under quota</td>
                    <td>$950 to $1,400</td>
                  </tr>
                  <tr>
                    <td>Buy a license, same location</td>
                    <td>$650</td>
                  </tr>
                  <tr>
                    <td>Buy a license, move it to you</td>
                    <td>$700</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The first row is the $700 filing fee plus a $250 to $700 license fee. After that, each renewal or validation is the $30 filing fee plus the $250 to $700 license fee. Add $22 per person for criminal history checks, and the price of the license itself, which is where nearly all of the money goes.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Owners Pay for a Pennsylvania Liquor License?</h2>
            <p>
              A $100,000 license is a real purchase, and the auction gives a winner only 30 days to pay. Owners combine savings, a <Link to="/restaurant-term-loans">restaurant term loan</Link>, an <Link to="/sba-loans-for-restaurants">SBA loan for restaurants</Link> when the license comes with buying or building out a location, or working capital for the build-out. Lenders look at your sales history, so an open restaurant with steady deposits has more options. Line up the money before you bid.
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
              <li><a href="https://www.pa.gov/content/dam/copapwp-pagov/en/lcb/documents/licensing/resources-for-licensees/documents/plcb_licensing_and_permit_fees_sept_2026.pdf" target="_blank" rel="noopener noreferrer">PLCB License and Permit Fees, effective September 2026</a>, linked from the <a href="https://www.pa.gov/agencies/lcb/licensing/resources-for-licensees/licensing-information---forms/fees" target="_blank" rel="noopener noreferrer">PLCB Fees page</a></li>
              <li><a href="https://www.pa.gov/agencies/lcb/licensing/resources-for-licensees/quota-system" target="_blank" rel="noopener noreferrer">PLCB, Retail Liquor License Quota</a></li>
              <li><a href="https://www.pa.gov/services/lcb/submit-a-bid-for-an-expired-pennsylvania-restaurant-liquor-license" target="_blank" rel="noopener noreferrer">PLCB, Submit a Bid for an Expired Pennsylvania Restaurant Liquor License</a> (current auction terms)</li>
              <li><a href="https://www.pa.gov/content/dam/copapwp-pagov/en/lcb/documents/licensing/license-auctions/auction%2016%20bid%20results.pdf" target="_blank" rel="noopener noreferrer">PLCB, 16th Restaurant License Auction Top Bidders, October 2026</a></li>
              <li><a href="https://www.pa.gov/agencies/lcb/about-us/reports-and-publications/licensee-fee-return" target="_blank" rel="noopener noreferrer">PLCB, License Fee Returns to Municipalities</a></li>
              <li>All sources checked December 22, 2026.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Ask the PLCB whether your county is under its quota, check the current auction list, and price existing licenses in your county before you sign a lease. If the license, build-out and opening inventory add up to more than your cash on hand, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
