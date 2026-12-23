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

const PATH = '/new-york-liquor-license-cost';
const H1 = 'How Much Is a Liquor License in New York?';

/**
 * Fees come from the New York State Liquor Authority (SLA) Schedule of Retail License Fees
 * (revised 2026-06-12) and N.Y. Alcoholic Beverage Control Law s. 66 (current text revised
 * 2025-12-26). Rules come from the SLA Restaurant License Quick Reference and "What You Need to Know
 * to Become a Licensed Retailer" pages. Computed totals are sums of those figures. Sources checked
 * 2026-12-22.
 */
const faqItems = [
  {
    q: 'How much is a liquor license in New York?',
    a: 'A New York On-Premises Liquor license, the license a restaurant or bar needs to serve spirits, costs $1,792 to $4,352 for a two-year term depending on location, plus a $200 filing fee. Beer and wine licenses cost less: a Restaurant Wine license is $480 to $960 for two years and an Eating Place Beer license is $480 to $960 for three years, each with a $100 filing fee.',
  },
  {
    q: 'How much is a liquor license in NYC?',
    a: 'In Manhattan, Brooklyn, the Bronx and Queens, an On-Premises Liquor license is $4,352 for two years plus a $200 filing fee, or $4,552 to start. Staten Island (Richmond County) is in a lower fee column at $3,072. A Restaurant Wine license anywhere in New York City is $960 for two years plus a $100 filing fee.',
  },
  {
    q: 'What is the 500-foot rule in New York?',
    a: 'In a city, town or village of 20,000 or more people, the SLA cannot issue an on-premises liquor license within 500 feet of three establishments that already hold on-premises liquor licenses unless it finds the new license is in the public interest. The SLA holds a "500 Foot Hearing," and the applicant has to provide the evidence. The rule does not apply to beer and wine licenses.',
  },
  {
    q: 'How long does it take to get a liquor license in New York?',
    a: 'The SLA does not publish a fixed timeline and suggests emailing it for current processing times. You must notify your municipality, or your Community Board in New York City, at least 30 days before you file. If the SLA sends a deficiency letter, you have 10 business days to respond. A temporary operating permit may be granted at the SLA\'s discretion for 180 days, renewable for 30 more.',
  },
  {
    q: 'Do I need a separate license for a second bar?',
    a: 'Yes. Each additional customer bar is licensed separately and generally pays the same basic license fee as the main license, plus a $20 filing fee. A premises is limited to two additional bars unless its maximum occupancy is 1,000 people or more.',
  },
  {
    q: 'Can a restaurant near a school or church get a liquor license in New York?',
    a: 'Not for liquor if the building is within 200 feet of, and on the same street as, a building used exclusively as a school or place of worship. That restriction does not apply to beer or wine licenses, so a restaurant in that spot can still apply for a Restaurant Wine or Eating Place Beer license.',
  },
];

export function NewYorkLiquorLicenseCostPage() {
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
          { name: 'New York Liquor License Cost', path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-22" dateModified="2026-12-22" />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            New York's liquor license fee depends on two things: what you pour and where you are. A full liquor license in New York City costs more than twice what it costs in most of the state, and beer and wine licenses cost a fraction of either. Here are the State Liquor Authority's current fees and the rules that decide whether you can get a license at all.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A New York On-Premises Liquor license for a restaurant or bar costs $1,792 to $4,352 for a two-year term, plus a $200 filing fee, under the SLA fee schedule revised June 12, 2026. In Manhattan, Brooklyn, the Bronx and Queens it is $4,352, so $4,552 to start. A Restaurant Wine license is $480 to $960 for two years and an Eating Place Beer license is $480 to $960 for three years, each plus a $100 filing fee.
            </p>
          </div>
          <p>
            Paying for the license, a bar build-out and opening inventory at once? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-22">Updated: December 22, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are the New York Liquor License Fees?</h2>
            <p>
              The New York State Liquor Authority (SLA) charges a basic license fee for the full license term plus a non-refundable filing fee. These are the restaurant license fees on the SLA's Schedule of Retail License Fees (revised June 12, 2026; checked December 22, 2026). Liquor is the On-Premises Liquor license, wine is Restaurant Wine, and beer is Eating Place Beer. The location columns are explained below the table.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Location</th>
                    <th>Liquor (2 yrs)</th>
                    <th>Wine (2 yrs)</th>
                    <th>Beer (3 yrs)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Column A</td>
                    <td>$4,352</td>
                    <td>$960</td>
                    <td>$960</td>
                  </tr>
                  <tr>
                    <td>Column B</td>
                    <td>$3,072</td>
                    <td>$960</td>
                    <td>$960</td>
                  </tr>
                  <tr>
                    <td>Column C</td>
                    <td>$2,432</td>
                    <td>$480</td>
                    <td>$480</td>
                  </tr>
                  <tr>
                    <td>Column D</td>
                    <td>$1,792</td>
                    <td>$480</td>
                    <td>$480</td>
                  </tr>
                  <tr>
                    <td>Filing fee</td>
                    <td>$200</td>
                    <td>$100</td>
                    <td>$100</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><strong>Column A:</strong> New York, Kings, Bronx and Queens counties (Manhattan, Brooklyn, the Bronx, Queens).</li>
              <li><strong>Column B:</strong> Richmond County (Staten Island) and the cities of Buffalo, Rochester, Syracuse and Yonkers.</li>
              <li><strong>Column C:</strong> the cities of Albany, Mount Vernon, New Rochelle, Niagara Falls, Schenectady, White Plains and Utica.</li>
              <li><strong>Column D:</strong> everywhere else in the state.</li>
            </ul>
            <p>
              The liquor fee matches the state's Alcoholic Beverage Control Law, section 66, which sets the yearly on-premises fee at $2,176 in New York, Kings, Bronx and Queens counties. Two years at that rate is the $4,352 on the SLA chart. A Restaurant Wine license also allows beer and cider; an On-Premises Liquor license covers liquor, wine, beer and cider.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Much Is a Liquor License in NYC?</h2>
            <p>
              In four of the five boroughs, an On-Premises Liquor license is $4,352 for two years plus the $200 filing fee, so $4,552 when you apply. Staten Island is in column B, so its liquor license is $3,072 plus $200, or $3,272. Here is what a new restaurant would pay up front in Manhattan, Brooklyn, the Bronx or Queens, compared with most of the state (column D):
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Setup</th>
                    <th>NYC, 4 boroughs</th>
                    <th>Column D</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Full liquor</td>
                    <td>$4,552 (2 yrs)</td>
                    <td>$1,992 (2 yrs)</td>
                  </tr>
                  <tr>
                    <td>Wine and beer</td>
                    <td>$1,060 (2 yrs)</td>
                    <td>$580 (2 yrs)</td>
                  </tr>
                  <tr>
                    <td>Beer only</td>
                    <td>$1,060 (3 yrs)</td>
                    <td>$580 (3 yrs)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Each total is the license fee plus the filing fee. A second customer bar generally adds the same basic license fee again plus a $20 filing fee, and a premises can have at most two additional bars unless its maximum occupancy is 1,000 or more. In New York City, the 500-foot rule below is often the bigger hurdle than the fee.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Is the 500-Foot Rule?</h2>
            <p>
              In any city, town or village with 20,000 or more people, the SLA cannot issue an on-premises liquor license within 500 feet of three establishments that already hold on-premises liquor licenses unless it finds that the new license is in the public interest. To decide, the SLA holds a "500 Foot Hearing," and the burden is on you to show why your restaurant serves the public interest.
            </p>
            <p>
              A second distance rule applies too. The SLA cannot issue an on-premises liquor license within 200 feet of, and on the same street as, a building used only as a school or place of worship. Neither rule applies to beer-only or wine-and-beer licenses, which is one reason some restaurants start with a Restaurant Wine license.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do You Get a Liquor License in New York?</h2>
            <p>
              The SLA's retailer guidance lays out these steps:
            </p>
            <ol>
              <li>Send a 30-day advance notice, on an SLA-approved form, to the village, town or city clerk, or in New York City to your Community Board. It must go out at least 30 days before you file.</li>
              <li>File the application with the SLA and pay the license and filing fees.</li>
              <li>If the 500-foot rule applies, prepare for the 500 Foot Hearing.</li>
              <li>Answer any deficiency letter within 10 business days.</li>
            </ol>
            <p>
              The SLA does not publish a fixed processing time; it says review time varies by license type and suggests emailing it for current times before you apply. It may grant a temporary operating permit at its discretion for 180 days, renewable for 30 more. Also check the location's history: the SLA says a prior business's disciplinary record at the address can affect your application even if you had nothing to do with it.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Owners Pay for a New York Liquor License?</h2>
            <p>
              The SLA fee itself is a few thousand dollars at most and usually comes out of operating cash. The bigger costs are around it: the bar build-out, an attorney or expediter if you face a 500 Foot Hearing, opening inventory, and rent while the application is pending. Owners cover those with savings, a <Link to="/restaurant-term-loans">restaurant term loan</Link>, an <Link to="/sba-loans-for-restaurants">SBA loan for restaurants</Link> when buying or building out a location, or short-term working capital. Lenders look at your sales history, so an open restaurant with steady deposits has more options.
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
              <li><a href="https://sla.ny.gov/retail-license-fee-chart" target="_blank" rel="noopener noreferrer">New York SLA, Schedule of Retail License Fees</a> (revised June 12, 2026)</li>
              <li><a href="https://www.nysenate.gov/legislation/laws/ABC/66" target="_blank" rel="noopener noreferrer">N.Y. Alcoholic Beverage Control Law s. 66, License fees</a> (current text revised December 26, 2025)</li>
              <li><a href="https://sla.ny.gov/restaurant-license-quick-reference-0" target="_blank" rel="noopener noreferrer">New York SLA, Restaurant License Quick Reference</a> (license terms, 500-foot and 200-foot rules)</li>
              <li><a href="https://sla.ny.gov/what-you-need-know-become-licensed-retailer" target="_blank" rel="noopener noreferrer">New York SLA, What You Need to Know to Become a Licensed Retailer</a> (30-day notice, 500 Foot Hearing, temporary permits, deficiency letters)</li>
              <li>All sources checked December 22, 2026.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Find your fee column, decide whether you need spirits or can start with wine and beer, and count the licensed bars within 500 feet before you sign a lease. If the build-out and opening inventory add up to more than your cash on hand, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
