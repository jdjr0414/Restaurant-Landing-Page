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

const PATH = '/indiana-liquor-license-cost';
const H1 = 'How to Get a Liquor License in Indiana and What It Costs';

/**
 * Fees come from the Indiana Alcohol and Tobacco Commission (ATC) Fee Schedule (Exhibit A,
 * "2026 Fee Amount"). Steps, quota explanation and timeline come from the ATC "Obtaining an
 * Alcoholic Beverage Permit" page; the 90-day advice and food service rule come from the ATC
 * website FAQ. The quota number comes from IC 7.1-3-22-3 (2026 Indiana Code, iga.in.gov).
 * Permit labels (210, 210-1, 209) come from the ATC's August 4, 2026 meeting agenda. Computed
 * totals are sums of those figures. All sources fetched 2026-12-28.
 */
const faqItems = [
  {
    q: 'How do I get a liquor license in Indiana?',
    a: 'Pick the permit type, check that your city or town has a permit available under the quota, then file the application, fees and documents with the Alcohol and Tobacco Commission. You appear before the county\'s local alcoholic beverage board, the Commission considers the board\'s recommendation, and the Indiana State Excise Police do a final floor plan inspection.',
  },
  {
    q: 'How much is a liquor license in Indiana?',
    a: 'The state fee for a beer, wine and liquor restaurant permit (types 210, 210-1 and 209) is $1,000 under the ATC\'s 2026 fee schedule. A beer and wine restaurant permit is $750 and a beer-only restaurant permit is $500. If your city\'s quota is full, you may have to buy a permit from a current holder, and that price is set by the seller, not the state.',
  },
  {
    q: 'How long does it take to get a liquor license in Indiana?',
    a: 'The ATC says a new permit can take up to 10 to 12 weeks. It cannot issue a permit until every document is in and the Commission approves it, and it will not work around your opening date, so it recommends applying at least 90 days before you plan to open.',
  },
  {
    q: 'What is the liquor license quota in Indiana?',
    a: 'Under IC 7.1-3-22-3, the Commission may grant one three-way (beer, wine and liquor) permit, one two-way permit and one one-way permit for each 1,500 people, or fraction of 1,500, living in an incorporated city or town or an unincorporated town. The ATC says quotas are recalculated every ten years and are often full inside city limits.',
  },
  {
    q: 'What if there are no liquor permits available in my city?',
    a: 'The ATC lists two options when a quota is full: win a new permit at an ATC permit auction, or buy a permit from an existing holder who wants to sell. Transferring a permit to a new owner costs $250 in state fees, or $500 if both the owner and the location change.',
  },
  {
    q: 'Does an Indiana restaurant have to serve food to get a liquor permit?',
    a: 'Yes. The ATC FAQ says a premises that serves alcohol by the drink must have food service available at all times for at least 25 people, with seating for at least 25 at one time. The minimum menu is hot soups, hot sandwiches, coffee, milk and soft drinks.',
  },
];

const articleLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: H1,
  datePublished: '2026-12-28',
  dateModified: '2026-12-28',
  url: `${SITE_URL}${PATH}`,
  mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${PATH}` },
  author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: { '@type': 'ImageObject', url: SITE_LOGO } },
};

export function IndianaLiquorLicenseCostPage() {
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
          { name: 'Indiana Liquor License Cost', path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-28" dateModified="2026-12-28" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...articleLd, description: meta.description }) }} />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            In Indiana, the state's permit fee is the easy part. The hard part is finding a permit at all, because the number of liquor permits in each city or town is capped by population. Here are the Alcohol and Tobacco Commission's 2026 fees, the steps to apply, and what to do when your city's quota is full.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> To get a liquor license in Indiana, you apply to the Alcohol and Tobacco Commission (ATC), appear before your county's local alcoholic beverage board, get Commission approval and pass an Excise Police floor plan inspection. A beer, wine and liquor restaurant permit costs $1,000 under the ATC's 2026 fee schedule; beer and wine is $750 and beer only is $500. Allow 10 to 12 weeks. If the local quota is full, you need an ATC auction permit or one bought from a current holder.
            </p>
          </div>
          <p>
            Buying a permit, a bar build-out and opening inventory at once? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-28">Updated: December 28, 2026</time>
          </div>

          <section className="prose-block">
            <h2>How Much Is a Liquor License in Indiana?</h2>
            <p>
              Indiana calls them permits. These are the restaurant-related fees on the ATC Fee Schedule (Exhibit A, 2026 fee amounts; checked December 28, 2026):
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Permit</th>
                    <th>2026 fee</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Beer, wine and liquor retailer, 210</td>
                    <td>$1,000</td>
                  </tr>
                  <tr>
                    <td>Beer, wine and liquor retailer, 210-1</td>
                    <td>$1,000</td>
                  </tr>
                  <tr>
                    <td>Beer, wine and liquor retailer, 209</td>
                    <td>$1,000</td>
                  </tr>
                  <tr>
                    <td>Beer and wine retailer, restaurant</td>
                    <td>$750</td>
                  </tr>
                  <tr>
                    <td>Beer retailer, restaurant</td>
                    <td>$500</td>
                  </tr>
                  <tr>
                    <td>Economic redevelopment (three-way)</td>
                    <td>$1,000 initial, $1,350 renewal; $35,000 minimum bid at auction</td>
                  </tr>
                  <tr>
                    <td>Hamilton and Boone (three-way)</td>
                    <td>$40,000 initial, $1,000 renewal</td>
                  </tr>
                  <tr>
                    <td>Supplemental catering</td>
                    <td>$150</td>
                  </tr>
                  <tr>
                    <td>Employee permit (per server)</td>
                    <td>$45 for three years</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The ATC's meeting agendas list the 210, 210-1 and 209 permits as "Beer Wine &amp; Liquor - Restaurant," the full beer, wine and liquor permit for restaurants. Moving a permit costs $250 for a change of location, $250 for a change of ownership, or $500 for both.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do You Get a Liquor License in Indiana?</h2>
            <p>
              The ATC's permit guidance lays out these steps:
            </p>
            <ol>
              <li>Decide which permit type you need (beer only, beer and wine, or beer, wine and liquor).</li>
              <li>Check that the quota for your city or town has a permit available. The ATC permit processor for your county can help.</li>
              <li>Submit the application forms, fees and required documents.</li>
              <li>Appear before the local alcoholic beverage board for your county.</li>
              <li>Wait for the Commission to consider the local board's recommendation.</li>
              <li>Pass a final floor plan inspection by the Indiana State Excise Police.</li>
            </ol>
            <p>
              The ATC says new permits can take up to 10 to 12 weeks, and its FAQ recommends applying at least 90 days before you plan to open because it cannot work around opening dates. Your premises also has to have food service available at all times for at least 25 people, with seating for 25 at once; the minimum is hot soups, hot sandwiches, coffee, milk and soft drinks.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Is the Indiana Liquor Permit Quota?</h2>
            <p>
              Indiana Code 7.1-3-22-3 lets the Commission grant one three-way permit, one two-way permit and one one-way permit for each 1,500 people, or fraction of 1,500, in an incorporated city or town or an unincorporated town. A city of 30,000 people would have room for 20 three-way permits, and clubs (other than fraternal clubs) count toward that number. The ATC says quotas are recalculated every ten years and that most quotas inside city limits are full.
            </p>
            <p>
              When the quota is full, the ATC lists only two ways in: buy a new permit at an ATC permit auction, or buy a permit from an existing holder who wants to sell. A purchased permit carries a price negotiated with the seller, which the ATC does not publish, plus the state transfer fees above.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does a New Indiana Bar or Restaurant Pay Up Front?</h2>
            <p>
              Here is what the state charges in the first year under the 2026 fee schedule, before local costs:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Scenario</th>
                    <th>State fees</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>New 210 permit, quota open</td>
                    <td>$1,000</td>
                  </tr>
                  <tr>
                    <td>Bought 210 permit, same location</td>
                    <td>$250 plus purchase price</td>
                  </tr>
                  <tr>
                    <td>Bought 210 permit, new owner and location</td>
                    <td>$500 plus purchase price</td>
                  </tr>
                  <tr>
                    <td>Beer and wine only, quota open</td>
                    <td>$750</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              For a purchased permit, the state charges the transfer fee when it changes hands; the price you pay the seller is separate. Add $45 for each employee permit your staff need and $150 if you add supplemental catering.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Owners Pay for an Indiana Liquor Permit?</h2>
            <p>
              The state fees are small. When a quota is full, the real cost is buying a permit, plus the bar build-out, opening inventory and rent while you wait for approval. Owners cover those with savings, a <Link to="/restaurant-term-loans">restaurant term loan</Link>, an <Link to="/sba-loans-for-restaurants">SBA loan for restaurants</Link> when buying a location, or short-term working capital. See <Link to="/restaurant-liquor-license-financing">restaurant liquor license financing</Link> for how each option works, <Link to="/cost-to-open-a-bar">what it costs to open a bar</Link>, and our <Link to="/liquor-license-cost">liquor license cost by state</Link> guide.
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
              <li><a href="https://secure.in.gov/atc/files/Complete-ATC-Fee-Schedule.pdf" target="_blank" rel="noopener noreferrer">Indiana Alcohol and Tobacco Commission, ATC Fee Schedule (Exhibit A, 2026 fee amounts)</a>: permit fees, transfer fees, supplemental catering, employee permits, economic redevelopment and Hamilton/Boone fees</li>
              <li><a href="https://www.in.gov/atc/alcohol-permit-resources/alcohol-permit-information/obtaining-an-alcoholic-beverage-permit/" target="_blank" rel="noopener noreferrer">Indiana ATC, Obtaining an Alcoholic Beverage Permit</a>: application steps, local board, Excise Police inspection, quotas recalculated every ten years, auction or purchase when full, 10 to 12 weeks</li>
              <li><a href="https://secure.in.gov/atc/files/website-faq.pdf" target="_blank" rel="noopener noreferrer">Indiana ATC, Frequently Asked Questions</a>: apply at least 90 days before opening; food service for 25 people and minimum menu (its fee table is from 2017, so fees here use the 2026 schedule)</li>
              <li><a href="https://iga.in.gov/ic/2026/Title_7.1.html" target="_blank" rel="noopener noreferrer">Indiana Code 7.1-3-22-3 (2026 Indiana Code)</a>: one three-way, two-way and one-way permit per 1,500 persons; clubs counted</li>
              <li><a href="https://www.in.gov/atc/files/2026.08.04_Agenda.pdf" target="_blank" rel="noopener noreferrer">Indiana ATC, Commission meeting agenda, August 4, 2026</a>: permit labels "Beer Wine &amp; Liquor - Restaurant (210)," "(210-1)" and "(209)"</li>
              <li>All sources checked December 28, 2026. The 30,000-person example is our own arithmetic.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Check whether your city or town has a permit available before you sign a lease, and if it does not, price a permit from a seller or watch the ATC auction list. Then file at least 90 days before opening. If a permit purchase and build-out add up to more than your cash on hand, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
