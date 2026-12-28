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

const PATH = '/michigan-liquor-license-cost';
const H1 = 'How Much Is a Liquor License in Michigan?';

/**
 * Fees come from the Michigan Liquor Control Commission (MLCC) Class C License and Tavern License
 * FAQ pages and its On- and Off-Premises Approval Chart (michigan.gov/lara), and from MCL 436.1525
 * (rendered Dec. 17, 2026, complete through PA 114 of 2026). The quota and escrow rules come from
 * MCL 436.1531(1). The 90-day issuance rule comes from MCL 436.1525(4)-(5). Computed totals are
 * sums of those figures. All sources fetched 2026-12-28.
 */
const faqItems = [
  {
    q: 'How much is a liquor license in Michigan?',
    a: 'A Class C license, the license a bar or restaurant needs to sell beer, wine, mixed spirit drinks and spirits by the glass, has a $600 initial and annual renewal fee from the Michigan Liquor Control Commission, plus a $70 nonrefundable inspection fee. A Tavern license for beer, wine and mixed spirit drinks only is $250 plus the $70 inspection fee.',
  },
  {
    q: 'Why do people pay much more for a Michigan liquor license?',
    a: 'Each city, village or township has a limited number of on-premises licenses, one for each 1,500 residents. When none are left, you have to buy an existing license from another business in the same county. That purchase price is negotiated with the seller; the MLCC only charges its transfer and inspection fees.',
  },
  {
    q: 'What is a redevelopment liquor license in Michigan?',
    a: 'If your business is in a redevelopment area or development district in your local unit, you may qualify for a Class C license under MCL 436.1521a(1)(a) or (b) even when the quota is full. The MLCC approval chart lists the fee as $20,000 upon licensure, and the local legislative body must approve.',
  },
  {
    q: 'How long does it take to get a liquor license in Michigan?',
    a: 'MCL 436.1525 says the Commission must issue or deny most initial licenses within 90 days after a completed application. The clock stops for deficiencies and for things outside the Commission\'s control, such as construction, inspections, local approval and background checks. If it misses the deadline, it returns the license fee and cuts the next renewal fee by 15%.',
  },
  {
    q: 'Do I need local approval for a Class C license in Michigan?',
    a: 'Yes, for a new quota Class C license. The legislative body of your city, village or township must recommend the application, by resolution or on the Local Government Approval Form (LCC-106), and that goes to the MLCC with your application. Transferring an existing license usually does not need a new local approval, per the MLCC approval chart.',
  },
  {
    q: 'How much cash do I need to buy a Michigan liquor license?',
    a: 'The MLCC says purchasers of on-premises licenses must have at least 10% of the purchase price of the business, excluding real estate. The rest can be covered by a security agreement or promissory note, but alcoholic beverage inventory cannot be included on that note.',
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

export function MichiganLiquorLicenseCostPage() {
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
          { name: 'Michigan Liquor License Cost', path: PATH },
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
            Michigan's state fee for a bar or restaurant liquor license is a few hundred dollars. What makes Michigan licenses expensive is the quota: in most towns the licenses are already issued, so new owners buy one from another business. Here are the Liquor Control Commission's current fees, the quota rule and your options when no license is left.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A Michigan Class C liquor license (beer, wine, mixed spirit drinks and spirits) costs $600 a year in state fees, plus a one-time $70 inspection fee, so $670 to apply. A Tavern license without spirits is $250 plus $70. If your local quota is full, you buy an existing license from a business in the same county at a negotiated price, or qualify for a redevelopment Class C license at $20,000.
            </p>
          </div>
          <p>
            Buying a license, a bar build-out and opening inventory at once? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-28">Updated: December 28, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are the Michigan Liquor License Fees?</h2>
            <p>
              These are the on-premises fees on the MLCC's license pages and approval chart, which match MCL 436.1525 (checked December 28, 2026):
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>License or permit</th>
                    <th>State fee</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Class C (beer, wine, mixed spirit drinks, spirits)</td>
                    <td>$600 initial and yearly</td>
                  </tr>
                  <tr>
                    <td>Tavern (beer, wine, mixed spirit drinks)</td>
                    <td>$250 initial and yearly</td>
                  </tr>
                  <tr>
                    <td>Inspection fee, per license requested</td>
                    <td>$70, nonrefundable</td>
                  </tr>
                  <tr>
                    <td>Each additional bar</td>
                    <td>$350</td>
                  </tr>
                  <tr>
                    <td>SDM (beer and wine to go) with an on-premises license</td>
                    <td>$100</td>
                  </tr>
                  <tr>
                    <td>Sunday sales permit, morning</td>
                    <td>$160</td>
                  </tr>
                  <tr>
                    <td>Sunday sales permit, afternoon</td>
                    <td>15% of total license fee</td>
                  </tr>
                  <tr>
                    <td>Redevelopment or development district Class C</td>
                    <td>$20,000 upon licensure</td>
                  </tr>
                  <tr>
                    <td>Transfer ownership of a Class C</td>
                    <td>$600</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The inspection fee applies to each license in an application, so transferring a Class C with an SDM license means $140 in inspection fees. Fees are not prorated for part of a license year. Anyone not already licensed who will hold 10% or more of the license must also be fingerprinted.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Are Michigan Liquor Licenses Hard to Get?</h2>
            <p>
              MCL 436.1531(1) says the Commission cannot issue an on-premises public license if it would mean more than one license for each 1,500 residents, or major fraction of 1,500, in the local unit. A township of 15,000 people has room for 10 such licenses. The MLCC says the count uses the population from the most recent federal census. Once they are issued, they stay with their holders, who can renew or transfer them.
            </p>
            <p>
              The MLCC lists these options when your city, village or township has no unissued quota license:
            </p>
            <ul>
              <li>Buy an already issued on-premises quota license from another business in the same county and transfer it to your location.</li>
              <li>Transfer the classification of another type of on-premises quota license to a Class C.</li>
              <li>Qualify for a redevelopment license (MCL 436.1521a(1)(a)) or development district license (MCL 436.1521a(1)(b)) if your site is in one of those areas.</li>
              <li>Apply for one of the limited on-premises resort licenses the Commission issues each year.</li>
            </ul>
            <p>
              Licenses that a former business put in escrow can also be transferred to an applicant anywhere in the same county, subject to local approval.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does It Cost to Open With a Class C License?</h2>
            <p>
              Here is what the state charges up front in each path, based on the fees above:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Path</th>
                    <th>State fees up front</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>New quota Class C</td>
                    <td>$670</td>
                  </tr>
                  <tr>
                    <td>New quota Tavern</td>
                    <td>$320</td>
                  </tr>
                  <tr>
                    <td>Buy and transfer a Class C</td>
                    <td>$670 plus purchase price</td>
                  </tr>
                  <tr>
                    <td>Redevelopment Class C</td>
                    <td>$20,000 plus $70 inspection</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Each row is the license or transfer fee plus the $70 inspection fee. A purchase also needs an executed purchase agreement that states the license price and terms, and you must put in at least 10% of the business purchase price, excluding real estate. The balance can be carried on a security agreement or promissory note, but not the alcohol inventory.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do You Get a Liquor License in Michigan?</h2>
            <ol>
              <li>Confirm whether your local unit has an available Class C quota license, or line up a license to buy.</li>
              <li>For a new quota license, get a recommendation from your city council, village council or township board (resolution or Form LCC-106).</li>
              <li>File the On-Premises Retailer License and Permit Application (LCC-100a) with fees, the purchase agreement if buying, and proof you control the property (deed, land contract or lease).</li>
              <li>Meet with an MLCC Enforcement investigator, who reviews your financial, purchase and property documents.</li>
              <li>The Commission considers your request at a licensing meeting.</li>
            </ol>
            <p>
              By law, the Commission must issue or deny most licenses within 90 days of a completed application, but the clock pauses for deficiencies, construction, inspections, local approval and background checks. If it misses the deadline, it returns the license fee and lowers your next renewal fee by 15%.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Owners Pay for a Michigan Liquor License?</h2>
            <p>
              The state fees come out of operating cash. Buying a license from another business, the bar build-out and opening inventory are the larger costs. Owners cover those with savings, a <Link to="/restaurant-term-loans">restaurant term loan</Link>, an <Link to="/sba-loans-for-restaurants">SBA loan for restaurants</Link> when buying a business or location, or short-term working capital. See <Link to="/restaurant-liquor-license-financing">restaurant liquor license financing</Link>, <Link to="/cost-to-open-a-bar">what it costs to open a bar</Link>, our <Link to="/liquor-license-cost">liquor license cost by state</Link> guide, and the <Link to="/michigan-tipped-minimum-wage">Michigan tipped minimum wage</Link> for staffing costs.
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
              <li><a href="https://www.michigan.gov/lara/bureau-list/lcc/faq/retailer-faq/class-c-license" target="_blank" rel="noopener noreferrer">Michigan LCC, Class C License</a>: $600 initial and renewal fee, $70 inspection fee, quota and local approval, options when no quota license is available, fingerprints, 10% of purchase price, licensing process</li>
              <li><a href="https://www.michigan.gov/lara/bureau-list/lcc/faq/retailer-faq/tavern-license" target="_blank" rel="noopener noreferrer">Michigan LCC, Tavern License</a>: $250 initial and renewal fee, $70 inspection fee</li>
              <li><a href="https://www.michigan.gov/lara/bureau-list/lcc/faq/retailer-faq/on-off-premises-approval-chart" target="_blank" rel="noopener noreferrer">Michigan LCC, On- and Off-Premises Approval Chart</a>: additional bar $350, SDM $100, Sunday sales permits, $20,000 redevelopment and development district Class C, $600 Class C transfer, local approval by transaction</li>
              <li><a href="https://legislature.mi.gov/documents/mcl/pdf/MCL-436-1525.pdf" target="_blank" rel="noopener noreferrer">MCL 436.1525, License fees</a> (complete through PA 114 of 2026): Class C $600 and $350 per additional bar, Tavern $250, no proration, fingerprints, 90-day rule and 15% renewal reduction</li>
              <li><a href="https://www.legislature.mi.gov/documents/mcl/pdf/MCL-436-1531.pdf" target="_blank" rel="noopener noreferrer">MCL 436.1531, Public license quotas</a>: one on-premises license per 1,500 population, escrowed license transfers within the county</li>
              <li>All sources checked December 28, 2026. Up-front totals and the 15,000-person example are our own arithmetic.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Ask your local clerk or the MLCC whether a Class C quota license is available before you sign a lease. If not, check for escrowed licenses in your county or a redevelopment area, and budget for the purchase price and the 10% minimum cash. If the license and build-out add up to more than your cash on hand, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
