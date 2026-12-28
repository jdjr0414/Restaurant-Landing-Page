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

const PATH = '/liquor-license-cost';
const H1 = 'How Much Is a Liquor License? Costs by State';

/**
 * National overview. Every state figure comes from that state's alcohol agency or statute,
 * fetched 2026-12-27: California ABC application and annual fee schedules (eff. Jan. 1, 2026);
 * Florida ABT annual license fees (eff. Oct. 1, 2026), license types list and FAQ; TABC two-year
 * licensing fees (eff. Sept. 1, 2021) and fee chart page; NY SLA schedule of retail license fees
 * (rev. 6/12/26); PLCB license and permit fees (eff. Sept. 2026), quota page and 16th auction
 * results (Oct. 2026); N.J.S.A. 33:1-12 and the NJ ABC Handbook for Retail Licensees (Oct. 2026).
 * Each state has its own page on this site; this page keeps to a summary.
 */
const faqItems = [
  {
    q: 'How much does a liquor license cost?',
    a: 'State fees for a restaurant or bar liquor license run from a few hundred dollars to a few thousand dollars a year in most states we track. A Florida full liquor license is $624 to $1,820 a year, and a New York On-Premises Liquor license is $1,792 to $4,352 for two years. In quota states such as Pennsylvania and New Jersey, the real cost is buying an existing license, which can run into six figures.',
  },
  {
    q: 'Why are liquor licenses so expensive in some states?',
    a: 'Some states cap the number of licenses by population. Pennsylvania allows one retail liquor license for every 3,000 residents in a county, and most counties are already over that number, so new owners buy an existing license. In the PLCB\'s October 2026 auction, winning bids ran from $30,000 to $350,000.',
  },
  {
    q: 'Is a beer and wine license cheaper than a full liquor license?',
    a: 'Usually, yes. In California a new Type 41 beer and wine license for a restaurant costs $1,135 to apply plus $565 a year, while a new Type 47 full license costs $19,840 to apply. In Florida a beer and wine 2COP license is $168 to $392 a year, compared with $624 to $1,820 for a full liquor license.',
  },
  {
    q: 'Can you buy a liquor license from another business?',
    a: 'In some states that is the main way to get one. Pennsylvania, New Jersey and Florida cap licenses by population, and California gives new full licenses only to priority drawing winners, so owners often buy from a current holder, with the state or town approving the transfer. The price is set by the buyer and seller, not the state.',
  },
  {
    q: 'Do you pay liquor license fees every year?',
    a: 'Yes, licenses must be renewed, but the term varies. Florida and Pennsylvania charge a yearly license fee, while Texas and New York licenses run for two years and a New York Eating Place Beer license runs for three. Local city or county fees can be added on top in some states.',
  },
  {
    q: 'How do I find out what a liquor license costs in my state?',
    a: 'Start with your state alcohol agency\'s fee schedule, then ask your city or county about local fees and whether licenses in your area are capped. Our state pages cover California, Florida, New Jersey, New York, Pennsylvania and Texas in detail.',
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

export function LiquorLicenseCostPage() {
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
          { name: 'Liquor License Cost', path: PATH },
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
            There is no national liquor license. Each state sets its own fees and rules, and some cap how many licenses exist. Here is what restaurant and bar licenses cost in six states, straight from each state's alcohol agency.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A liquor license costs a few hundred to a few thousand dollars a year in state fees in most states we track, but can cost six figures where licenses are capped. A Texas full bar Mixed Beverage Permit is $5,300 for two years, a New York On-Premises Liquor license is $1,792 to $4,352 for two years, and a Florida full liquor license is $624 to $1,820 a year. In Pennsylvania, where most counties are over quota, licenses sold at the October 2026 state auction for $30,000 to $350,000.
            </p>
          </div>
          <p>
            Need to buy an existing license? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>How Much Does a Liquor License Cost by State?</h2>
            <p>
              State agency fees for a full liquor license at a restaurant or bar. Local fees and the price of buying an existing license are extra. Click a state for the full breakdown.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>State</th>
                    <th>Full liquor license, state fees</th>
                    <th>Can you get a new one?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><Link to="/california-liquor-license-cost">California</Link></td>
                    <td>Type 47: $19,840 to apply (new licenses go to priority drawing winners) plus $985 to $1,545 a year</td>
                    <td>Only through the priority drawing; otherwise buy an existing one ($1,565 transfer fee plus the seller's price)</td>
                  </tr>
                  <tr>
                    <td><Link to="/florida-liquor-license-cost">Florida</Link></td>
                    <td>Quota license: $624 to $1,820 a year, based on county population</td>
                    <td>Capped: one new quota license per 7,500 new county residents; buy one or enter the drawing</td>
                  </tr>
                  <tr>
                    <td><Link to="/new-jersey-liquor-license-cost">New Jersey</Link></td>
                    <td>Plenary retail consumption: $250 to $2,500 a year, set by the town</td>
                    <td>Capped at one per 3,000 residents per town; otherwise buy an existing license</td>
                  </tr>
                  <tr>
                    <td><Link to="/new-york-liquor-license-cost">New York</Link></td>
                    <td>On-Premises Liquor: $1,792 to $4,352 for two years plus a $200 filing fee</td>
                    <td>See the state page</td>
                  </tr>
                  <tr>
                    <td><Link to="/pennsylvania-liquor-license-cost">Pennsylvania</Link></td>
                    <td>Restaurant Liquor (R): $700 filing fee plus $250 to $700 a year</td>
                    <td>Capped at one per 3,000 residents per county; most counties are over quota, so buy one or bid at auction</td>
                  </tr>
                  <tr>
                    <td><Link to="/texas-liquor-license-cost">Texas</Link></td>
                    <td>Mixed Beverage Permit: $5,300 for the first two years, $2,650 per renewal</td>
                    <td>See the state page</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Fee dates: California effective January 1, 2026; Florida effective October 1, 2026; Pennsylvania effective September 2026; New York schedule revised June 12, 2026; Texas fees effective September 1, 2021. New Jersey's range is set by statute and each town picks its fee inside it.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Do Some Liquor Licenses Cost Six Figures?</h2>
            <p>
              The state fee is rarely the expensive part. The expensive part is the cap. When a state limits licenses by population and the limit is already reached, the only way in is to buy a license from someone who has one.
            </p>
            <ul>
              <li><strong>Pennsylvania:</strong> the Liquor Code allows one license for every 3,000 inhabitants in a county, and the PLCB says most counties have more licenses than the quota allows. Businesses there must get an existing license transferred to them, often bought privately, or bid on expired licenses at a PLCB auction. In the October 2026 auction, winning bids ran from $30,000 to $350,000.</li>
              <li><strong>New Jersey:</strong> the ABC Handbook says a town can issue one retail consumption license for every 3,000 people. The yearly fee is $250 to $2,500, but the license itself trades at whatever buyers will pay. A transfer also costs 10% of the annual fee to the town plus a state filing fee.</li>
              <li><strong>Florida:</strong> a new quota license is created for every 7,500-resident increase in a county's population. To get one, you buy an existing license or enter the quota drawing.</li>
              <li><strong>California:</strong> the $19,840 Type 47 application fee applies only to priority drawing winners. Otherwise you buy an existing license, paying a $1,565 person-to-person transfer fee plus the seller's price.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>How Much Is a Beer and Wine License?</h2>
            <p>
              If you can run your concept on beer and wine, the license is often much cheaper and easier to get.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>State</th>
                    <th>Beer and wine license</th>
                    <th>State fees</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>California</td><td>Type 41, eating place</td><td>$1,135 to apply plus $565 a year</td></tr>
                  <tr><td>Florida</td><td>2COP</td><td>$168 to $392 a year</td></tr>
                  <tr><td>New York</td><td>Restaurant Wine (includes beer)</td><td>$480 to $960 for two years plus $100 filing</td></tr>
                  <tr><td>Texas</td><td>Wine and Malt Beverage Retailer's Permit (BG)</td><td>$1,900 for two years</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Texas also has a beer-only Retail Dealer's On-Premise License (BE) for $1,100 for two years, and New York has an Eating Place Beer license for $480 to $960 for three years plus a $100 filing fee.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Other Costs Come With a Liquor License?</h2>
            <ul>
              <li><strong>Local fees.</strong> TABC says its two-year fees are only what businesses pay to the state, and cities and counties can charge their own fees up to state limits.</li>
              <li><strong>Background checks.</strong> Pennsylvania's PLCB fee schedule adds $22 per individual for a criminal history record check.</li>
              <li><strong>Filing fees.</strong> New York adds a $200 filing fee to a liquor license and $100 to wine and beer licenses. Pennsylvania charges $700 to file a new Restaurant Liquor application.</li>
              <li><strong>Food sales rules.</strong> Some licenses require a food business. Florida, for example, has a restaurant license that requires 51% of revenue from food and non-alcoholic beverages.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>How Do Restaurant Owners Pay for a Liquor License?</h2>
            <p>
              The state fees fit in an opening budget. A quota license priced like a kitchen build-out does not. If you are buying an existing license, work out how you will pay for it before you sign. See <Link to="/restaurant-liquor-license-financing">restaurant liquor license financing</Link>, <Link to="/bar-financing">bar financing</Link> and the full <Link to="/cost-to-open-a-bar">cost to open a bar</Link>.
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
              <li><a href="https://www.abc.ca.gov/licensing/license-fees/application-fee-schedules/" target="_blank" rel="noopener noreferrer">California ABC, application fee schedules</a> (effective January 1, 2026): Type 41 $1,135, Type 47 $19,840 for priority drawing winners, $1,565 person-to-person transfer with a general license</li>
              <li><a href="https://www.abc.ca.gov/licensing/license-fees/annual-fee-schedule/" target="_blank" rel="noopener noreferrer">California ABC, annual fee schedule</a> (effective January 1, 2026): Type 41 $565, Type 47 $985 to $1,545 by city population</li>
              <li><a href="https://www2.myfloridalicense.com/abt/rules_statutes/fee_chart.pdf" target="_blank" rel="noopener noreferrer">Florida ABT, annual license fees</a> (effective October 1, 2026) and <a href="https://www2.myfloridalicense.com/abt/documents/license_types_000.pdf" target="_blank" rel="noopener noreferrer">license types</a>: 2COP beer and wine $168 to $392, quota and SFS liquor licenses $624 to $1,820 by county population</li>
              <li><a href="https://www2.myfloridalicense.com/alcoholic-beverages-and-tobacco/faqs/" target="_blank" rel="noopener noreferrer">Florida ABT, FAQs</a>: one new quota license per 7,500-resident county increase, buy or enter the drawing, 51% food revenue restaurant license</li>
              <li><a href="https://www.tabc.texas.gov/static/sites/default/files/2021-08/tabc-sept-2021-two-year-licensing-fees.pdf" target="_blank" rel="noopener noreferrer">TABC, two-year licensing fees</a> (effective September 1, 2021): MB $5,300 original and $2,650 renewal, BG $1,900, BE $1,100; and the <a href="https://www.tabc.texas.gov/services/tabc-licenses-permits/new-tabc-licenses-permits/tabc-license-permit-fees-chart/" target="_blank" rel="noopener noreferrer">TABC fee chart page</a>: two-year term, local fees are separate</li>
              <li><a href="https://sla.ny.gov/retail-license-fee-chart" target="_blank" rel="noopener noreferrer">New York SLA, schedule of retail license fees</a> (revised June 12, 2026): On-Premises Liquor $1,792 to $4,352 for two years plus $200, Restaurant Wine $480 to $960 for two years plus $100, Eating Place Beer $480 to $960 for three years plus $100</li>
              <li><a href="https://www.pa.gov/content/dam/copapwp-pagov/en/lcb/documents/licensing/resources-for-licensees/documents/plcb_licensing_and_permit_fees_sept_2026.pdf" target="_blank" rel="noopener noreferrer">PLCB, license and permit fees</a> (effective September 2026): Restaurant Liquor $700 filing, $250 to $700 license fee, $22 per individual background check</li>
              <li><a href="https://www.pa.gov/agencies/lcb/licensing/resources-for-licensees/quota-system" target="_blank" rel="noopener noreferrer">PLCB, quota system</a>: one license per 3,000 inhabitants per county, most counties over quota, transfers and auctions</li>
              <li><a href="https://www.pa.gov/content/dam/copapwp-pagov/en/lcb/documents/licensing/license-auctions/auction%2016%20bid%20results.pdf" target="_blank" rel="noopener noreferrer">PLCB, 16th Restaurant License Auction top bidders</a> (October 2026): winning bids $30,000 to $350,000</li>
              <li><a href="https://codes.findlaw.com/nj/title-33-intoxicating-liquors/nj-st-sect-33-1-12/" target="_blank" rel="noopener noreferrer">N.J.S.A. 33:1-12</a>: plenary retail consumption fee set by the municipality at $250 to $2,500</li>
              <li><a href="https://www.njoag.gov/wp-content/uploads/2026/11/NJ-ABC-Handbook-10_2026-1.pdf" target="_blank" rel="noopener noreferrer">NJ ABC Handbook for Retail Licensees</a> (October 2026): one consumption license per 3,000 residents, transfer fee of 10% of the annual fee</li>
              <li>All sources checked December 27, 2026.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Check your state agency's fee schedule, ask your town whether licenses are capped, and price an existing license if you need one. If the license price is the gap in your budget, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
