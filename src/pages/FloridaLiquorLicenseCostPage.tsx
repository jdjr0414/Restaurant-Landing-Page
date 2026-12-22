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

const PATH = '/florida-liquor-license-cost';
const H1 = 'How Much Is a Liquor License in Florida?';

/**
 * Every figure on this page comes from the Florida DBPR Division of Alcoholic Beverages and
 * Tobacco (fee chart effective 2026-10-01, license types chart, FAQ, 2026 quota drawing notice)
 * or Florida Statutes ss. 561.19, 561.20, 561.32 (2026). Quota resale prices are third-party
 * asking prices, dated and labeled as such. Sources checked 2026-12-22.
 */
const faqItems = [
  {
    q: 'How much is a liquor license in Florida?',
    a: 'State fees run $28 to $1,820 a year, based on what you sell and your county population. A restaurant beer and wine license (2COP) is $168 to $392 a year. A full liquor license is $624 to $1,820 a year. If you buy a quota license from a current holder, the purchase price is set by the market, not the state, and is often six figures.',
  },
  {
    q: 'How much is a 4COP license in Florida?',
    a: 'The annual state fee for a 4COP is $1,820, the rate for counties over 100,000 people. Smaller counties pay $624 to $1,560 for the same full liquor license under other series numbers. Getting the license is the expensive part: you either win the state drawing and pay a one-time $10,750 fee, or buy one from a current holder at a market price.',
  },
  {
    q: 'Is it hard to get a liquor license in Florida?',
    a: 'Beer and wine licenses are not limited, so most restaurants can get one if they qualify. Full liquor quota licenses are capped at one per 7,500 residents in each county, so they are scarce. Restaurants with at least 2,000 square feet of service area and 120 seats can apply for a special food service license instead of buying a quota license.',
  },
  {
    q: 'What are the types of liquor licenses in Florida?',
    a: 'For restaurants and bars, the main ones are 1COP (beer only), 2COP (beer and wine), quota licenses such as 4COP (beer, wine and liquor), and the special food service (SFS) license for larger restaurants. COP means consumption on premises. Package licenses (APS and PS) are for stores that sell sealed containers to go.',
  },
  {
    q: 'How long does it take to get a liquor license in Florida?',
    a: 'The Division must process a completed application within 90 days of receiving and accepting it. A complete, accurate application moves faster. Once the Division has a completed new application with no apparent reason to deny it, you can buy a temporary license for $100 or one quarter of the annual fee, whichever is greater.',
  },
  {
    q: 'Can a restaurant get a one-day liquor license in Florida?',
    a: 'Not as a business. The $25 temporary permit is for nonprofit civic or charitable groups, cities and counties, lasts up to 3 days, and is limited to 12 a year. A licensed restaurant that wants to serve on a sidewalk or outside area for a special event can apply for a $100 temporary extension of premises with written local approval.',
  },
];

export function FloridaLiquorLicenseCostPage() {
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
          { name: 'Florida Liquor License Cost', path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-22" dateModified="2026-12-22" />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            The state fee is the small part. A Florida liquor license costs a few hundred to $1,820 a year in state fees, but a full liquor license in a busy county can cost far more to get, because the number of those licenses is capped. This guide covers the 2026 fees, how the quota system works, and what owners actually pay.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A Florida liquor license costs $28 to $1,820 a year in state fees, depending on what you sell and your county's population. A restaurant beer and wine license (2COP) is $168 to $392 a year. A full liquor license is $624 to $1,820 a year. Full liquor quota licenses are capped, so most owners buy one from a current holder at a market price, enter the state drawing, or qualify for a special food service license with 2,000 square feet and 120 seats.
            </p>
          </div>
          <p>
            Buying a quota license or paying for a bar build-out? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-22">Updated: December 22, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are the Florida Liquor License Fees for 2026?</h2>
            <p>
              The Division of Alcoholic Beverages and Tobacco (part of DBPR) sets the annual fee by license type and county population. These are the fees on its chart effective October 1, 2026:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>License</th>
                    <th>What you can sell</th>
                    <th>Annual state fee</th>
                    <th>County over 100,000</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1COP</td>
                    <td>Beer, on or off premises</td>
                    <td>$56 to $280</td>
                    <td>$280</td>
                  </tr>
                  <tr>
                    <td>2COP</td>
                    <td>Beer and wine, on or off premises</td>
                    <td>$168 to $392</td>
                    <td>$392</td>
                  </tr>
                  <tr>
                    <td>Quota (4COP in large counties)</td>
                    <td>Beer, wine and liquor, on or off premises</td>
                    <td>$624 to $1,820</td>
                    <td>$1,820</td>
                  </tr>
                  <tr>
                    <td>Special food service (SFS)</td>
                    <td>Beer, wine and liquor for a qualifying restaurant</td>
                    <td>$624 to $1,820</td>
                    <td>$1,820</td>
                  </tr>
                  <tr>
                    <td>Caterer (13CT)</td>
                    <td>Beer, wine and liquor at catered events</td>
                    <td>$1,820</td>
                    <td>$1,820</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The full liquor license changes its series number with county size, but it is the same license. Here is the annual fee by tier, with example counties from the DBPR chart:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>County population</th>
                    <th>Full liquor license</th>
                    <th>Annual fee</th>
                    <th>Example counties</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Over 100,000</td>
                    <td>4COP</td>
                    <td>$1,820</td>
                    <td>Miami-Dade, Broward, Palm Beach, Orange, Hillsborough, Duval, Pinellas</td>
                  </tr>
                  <tr>
                    <td>75,001 to 100,000</td>
                    <td>5COP</td>
                    <td>$1,560</td>
                    <td>Monroe, Putnam, Walton</td>
                  </tr>
                  <tr>
                    <td>50,001 to 75,000</td>
                    <td>6COP</td>
                    <td>$1,300</td>
                    <td>Columbia</td>
                  </tr>
                  <tr>
                    <td>25,000 to 50,000</td>
                    <td>7COP</td>
                    <td>$858</td>
                    <td>Baker, DeSoto, Hendry, Okeechobee</td>
                  </tr>
                  <tr>
                    <td>Under 25,000</td>
                    <td>8COP</td>
                    <td>$624</td>
                    <td>Calhoun, Franklin, Glades, Hardee</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The license year runs October 1 to September 30 in some counties and April 1 to March 31 in others, and the chart lists half-year fees for licenses that start mid-year. Florida has two dry counties, Lafayette and Liberty.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Do Some Florida Liquor Licenses Cost Six Figures?</h2>
            <p>
              Florida caps full liquor licenses. State law allows one quota license for every 7,500 residents in a county. New ones open up mainly as a county grows, or when a license is canceled or revoked. That scarcity is what drives the price.
            </p>
            <p>
              DBPR says there are two ways to get a quota license: buy an existing license, or enter the yearly quota drawing. The state does not set the price of a license sold on the open market. Supply and demand does.
            </p>
            <p>
              Prices vary a lot by county and change over time. Here is what we found on December 22, 2026. These are asking prices, not closed sales:
            </p>
            <ul>
              <li>A 4COP listing in Miami on Weichert asked $245,000. It is now marked off market.</li>
              <li>LiquorLicenseCost.com (updated October 2, 2026) puts 2026 Miami-Dade listings at $240,000 to $400,000, Pinellas around $525,000, Orange County at $595,000 to $655,000, and Monroe County (the Keys) above $1,100,000. It says small rural counties can trade as low as $50,000 to $100,000. Other sections of the same site give different ranges, which shows how loose these numbers are.</li>
            </ul>
            <p>
              Before you budget, ask a Florida beverage license broker or attorney for recent sales in your county. A license from one county cannot be used in another.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Does the Florida Quota License Drawing Work?</h2>
            <p>
              When new quota licenses open up, DBPR holds a public drawing. Each person or company may enter once, and each entry costs $100. The 2026 entry period ran from August 17 to September 30, 2026, for 63 licenses in 30 counties, including 5 in Dade, 5 in Polk, 4 in Broward and 4 in Osceola. That period is now closed.
            </p>
            <p>
              If you win, you pay a one-time fee of $10,750 when the new license is issued, on top of the annual fee. In a county over 100,000, that is $10,750 plus $1,820, or $12,570, plus your $100 entry.
            </p>
            <p>
              A winner cannot flip the license cheaply. A new quota license transferred within its first 3 years carries an extra fee of 15 times the annual license fee. At $1,820 a year, that is $27,300, on top of the normal transfer fee.
            </p>
          </section>

          <section className="prose-block">
            <h2>Can a Restaurant Get a Full Liquor License Without Buying a Quota License?</h2>
            <p>
              Yes, if the restaurant is big enough. Florida's special food service (SFS) license lets a restaurant serve beer, wine and liquor without a quota license. To qualify, the restaurant must:
            </p>
            <ul>
              <li>Have at least 2,000 square feet of service area.</li>
              <li>Be equipped to serve meals to 120 people at one time, with at least 120 seats available during operating hours.</li>
              <li>Hold itself out as a restaurant.</li>
              <li>Earn at least 51% of its gross food and beverage revenue from food and nonalcoholic drinks.</li>
            </ul>
            <p>
              The annual fee is the same as the full liquor fee for your county ($1,820 in a county over 100,000). The trade-offs are real. The license cannot be moved to a new location, you cannot run a package store, and you cannot sell alcohol after food service hours end. The state audits the 51% food rule on a schedule based on your food share, and missing it can cost you the license.
            </p>
            <p>
              If you are a smaller restaurant, a 2COP beer and wine license at $392 a year or less is often the practical choice.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Other Costs Come With a Florida Liquor License?</h2>
            <ul>
              <li><strong>Transfer fee on a quota license.</strong> When a quota license changes hands, the state charges 4 mills (0.4%) of the average yearly gross alcohol sales over the prior 3 years, capped at $5,000. The seller can choose to pay a flat $5,000 instead.</li>
              <li><strong>Transfer fee on other licenses.</strong> For licenses outside the quota, the transfer fee is 10% of the annual license tax.</li>
              <li><strong>Temporary license.</strong> While a new application is pending, you can buy a temporary license for $100 or one quarter of the annual fee, whichever is greater. For a transfer, it is $100.</li>
              <li><strong>Paperwork.</strong> The application must include proof that you have the right to occupy the premises. For on-premises licenses, you also need a sanitation certificate from the right state agency or county health department.</li>
              <li><strong>Local approval.</strong> Your city or county zoning office has its own rules and fees. DBPR keeps a list of local zoning offices. Check with yours before you sign a lease.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>What Would a Miami-Dade Restaurant Pay?</h2>
            <p>
              Miami-Dade is in the over-100,000 tier. Using the 2026 state fees, here is the first-year cost of each path:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Path</th>
                    <th>First-year cost</th>
                    <th>What it includes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Beer and wine (2COP)</td>
                    <td>$392</td>
                    <td>Annual fee</td>
                  </tr>
                  <tr>
                    <td>Special food service (SFS)</td>
                    <td>$1,820</td>
                    <td>Annual fee; restaurant must meet the size and 51% food rules</td>
                  </tr>
                  <tr>
                    <td>Win the drawing</td>
                    <td>$12,670</td>
                    <td>$100 entry, $10,750 one-time fee, $1,820 annual fee</td>
                  </tr>
                  <tr>
                    <td>Buy a 4COP</td>
                    <td>Purchase price plus up to $6,820</td>
                    <td>Market price, up to $5,000 transfer fee, $1,820 annual fee</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              On the buy path, the $245,000 Miami listing above would put the first year near $251,820 before legal fees. That is a big number to pay from operating cash.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Owners Pay for a Quota License?</h2>
            <p>
              A license fee of a few hundred dollars comes out of operating cash. A six-figure quota license usually does not. Owners use savings, a partner's equity, a <Link to="/restaurant-term-loans">term loan</Link>, a larger loan to buy the whole restaurant (see <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link>), or working capital for the smaller pieces like transfer fees and the bar build-out. Lenders look at your sales history, so a restaurant that is already open and has steady deposits has more options.
            </p>
            <p>
              See <Link to="/restaurant-liquor-license-financing">restaurant liquor license financing</Link> for how each option works, <Link to="/bar-financing">bar financing</Link> if alcohol is your main business, and the <Link to="/blog/restaurant-liquor-license-renewal">liquor license renewal guide</Link> to keep the license once you have it.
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
              <li><a href="https://www2.myfloridalicense.com/abt/rules_statutes/fee_chart.pdf" target="_blank" rel="noopener noreferrer">DBPR ABT annual license fees, effective October 1, 2026</a></li>
              <li><a href="https://www2.myfloridalicense.com/abt/documents/license_types_000.pdf" target="_blank" rel="noopener noreferrer">DBPR ABT licenses and permits for alcoholic beverages (updated 2025)</a></li>
              <li><a href="https://www2.myfloridalicense.com/alcoholic-beverages-and-tobacco/faqs/" target="_blank" rel="noopener noreferrer">DBPR ABT alcoholic beverages FAQ</a></li>
              <li><a href="https://www2.myfloridalicense.com/abt/documents/ABT2026QuotaEntryPeriodAnnouncement.pdf" target="_blank" rel="noopener noreferrer">DBPR notice of 2026 quota beverage license drawing entry period</a></li>
              <li><a href="http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&amp;URL=0500-0599/0561/Sections/0561.20.html" target="_blank" rel="noopener noreferrer">Florida Statutes s. 561.20 (quota limit, special food service license)</a></li>
              <li><a href="http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&amp;URL=0500-0599/0561/Sections/0561.19.html" target="_blank" rel="noopener noreferrer">Florida Statutes s. 561.19 (quota drawing, $10,750 fee)</a></li>
              <li><a href="http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&amp;URL=0500-0599/0561/Sections/0561.32.html" target="_blank" rel="noopener noreferrer">Florida Statutes s. 561.32 (transfer fees)</a></li>
              <li><a href="http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&amp;URL=0500-0599/0561/Sections/0561.17.html" target="_blank" rel="noopener noreferrer">Florida Statutes s. 561.17 (application requirements)</a></li>
              <li>Market asking prices: Weichert listing 126512768 and LiquorLicenseCost.com Florida page, both checked December 22, 2026.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Price your license path first: beer and wine, special food service, the drawing, or a purchase. If buying a quota license or building out a bar is more than your cash on hand, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
