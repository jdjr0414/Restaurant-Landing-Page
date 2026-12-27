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

const PATH = '/cost-to-open-a-bar';
const H1 = 'How Much Does It Cost to Open a Bar?';

/**
 * Every range on this page comes from a source fetched 2026-12-27 and listed in the Sources
 * section: four published cost guides (Homebase, ZenBusiness, 7shifts, WebstaurantStore) and two
 * SBA pages. Where a guide gives two different figures for the same line, both are shown. No
 * figure is invented; none of the guides publishes its underlying data except Homebase, which
 * cites a RestaurantOwner.com survey for its headline range.
 */
const faqItems = [
  {
    q: 'Is $100,000 enough to open a bar?',
    a: 'Possibly, for a small bar. ZenBusiness calls $100,000 a feasible starting point for a smaller venue and puts a small neighborhood bar at about $110,000. 7shifts says a dive bar can start as low as $50,000. Homebase starts its small-bar range higher, at about $174,000.',
  },
  {
    q: 'How much does it cost to open a nightclub?',
    a: 'The guides disagree. 7shifts puts a nightclub at $75,000 to $250,000, Homebase puts a large sports bar or nightclub at $600,000 to $850,000 and up, and ZenBusiness says a large downtown nightclub can cost $1 million or more. Size, location and whether you buy the building drive the gap.',
  },
  {
    q: 'What is the biggest cost of opening a bar?',
    a: 'The space. Buying or renovating the location is the largest line in every guide we checked, with renovations alone at about $30,000 to $200,000. Equipment is usually next, at about $20,000 to $115,000. Where licenses are scarce, ZenBusiness says a license alone can reach $400,000.',
  },
  {
    q: 'How much working capital does a new bar need?',
    a: 'Homebase recommends $50,000 to $100,000 in cash reserves to cover the first months while sales build, and puts monthly operating costs at $20,000 to $35,000. WebstaurantStore estimates about $20,000 a month. The SBA tells new owners to count at least one year of monthly expenses.',
  },
  {
    q: 'How much is a liquor license for a bar?',
    a: 'It depends almost entirely on your state and city. 7shifts gives a range from under $100 to $40,000, and ZenBusiness says licenses can run from $500 to $400,000 where licenses are scarce. Check your state agency before you sign a lease. We cover state fees in our liquor license cost guides.',
  },
  {
    q: 'Can you get an SBA loan to open a bar?',
    a: 'SBA 7(a) loans go up to $5 million, and lenders decide eligibility based on what the business does, its credit history and where it operates. Your lender helps decide which SBA loan type fits.',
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

export function CostToOpenABarPage() {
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
          { name: 'Restaurant Funding by Business Type', path: '/restaurant-funding-by-business-type' },
          { name: 'Cost to Open a Bar', path: PATH },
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
            Bar cost guides quote very different totals, because a dive bar in a leased space and a nightclub in a building you buy are different businesses. This page puts four published guides side by side, breaks the cost into line items, and lists where every number came from. Figures were checked on December 27, 2026.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> Opening a bar costs about $50,000 to $1 million or more, based on four published cost guides. A small neighborhood bar starts around $110,000 to $174,000, and a dive bar can start near $50,000. Homebase puts the average at about $425,500, and 7shifts at roughly $425,000. The location and build-out, equipment, the liquor license and working capital are the biggest costs. These are estimates, not quotes.
            </p>
          </div>
          <p>
            Need help paying for a build-out or equipment? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>How Much Does Each Type of Bar Cost to Open?</h2>
            <p>
              The format sets most of the budget. Here is what each guide says, by type of bar. Blank cells mean the guide does not give a figure for that type:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Bar type</th>
                    <th>Homebase</th>
                    <th>ZenBusiness</th>
                    <th>7shifts</th>
                    <th>WebstaurantStore</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Overall range</td>
                    <td>$174,000 to $850,000 (average $425,500)</td>
                    <td>About $110,000 to $1 million+</td>
                    <td>Minimum $50,000 to $250,000; average about $425,000</td>
                    <td>$174,000 to $850,000</td>
                  </tr>
                  <tr>
                    <td>Small or dive bar</td>
                    <td>From about $174,000 (neighborhood bar)</td>
                    <td>About $110,000 (neighborhood bar)</td>
                    <td>As low as $50,000 (dive bar)</td>
                    <td>Not listed</td>
                  </tr>
                  <tr>
                    <td>Mid-size or specialty</td>
                    <td>$300,000 to $500,000 (cocktail lounge)</td>
                    <td>Not listed</td>
                    <td>$100,000 to $500,000 (wine bar)</td>
                    <td>Not listed</td>
                  </tr>
                  <tr>
                    <td>Sports bar</td>
                    <td>$600,000 to $850,000+ (large)</td>
                    <td>Not listed</td>
                    <td>From $100,000</td>
                    <td>Not listed</td>
                  </tr>
                  <tr>
                    <td>Nightclub</td>
                    <td>$600,000 to $850,000+ (large)</td>
                    <td>$1 million+ (large, downtown)</td>
                    <td>$75,000 to $250,000</td>
                    <td>Not listed</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              7shifts adds that a bar with a new lease, modest renovations and a light food menu runs about $300,000 to $500,000. Homebase says its headline range comes from a RestaurantOwner.com survey; the other guides do not show their data. The biggest swing is whether you lease or buy. WebstaurantStore puts a leased bar at $125,000 to $550,000 and a bar bought with a mortgage at $175,000 to $850,000.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Are the Line Items in a Bar Budget?</h2>
            <p>
              Here is how three guides break the startup cost down. Where a guide gives two different figures for the same line, both are shown:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Line item</th>
                    <th>Homebase</th>
                    <th>ZenBusiness</th>
                    <th>7shifts</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Renovation and build-out</td>
                    <td>$50,000 to $150,000 ($110,000 to $200,000 with location costs)</td>
                    <td>$50,000 to $200,000</td>
                    <td>$30,000 to $100,000+ (interior)</td>
                  </tr>
                  <tr>
                    <td>Equipment and furniture</td>
                    <td>$30,000 to $75,000 (also shown as $75,000 to $150,000)</td>
                    <td>$20,000 to $115,000</td>
                    <td>$30,000 to $100,000</td>
                  </tr>
                  <tr>
                    <td>Licenses and permits</td>
                    <td>$15,000 to $25,000</td>
                    <td>Liquor: $500 to $400,000 by state</td>
                    <td>Liquor: under $100 to $40,000; permits about $5,000</td>
                  </tr>
                  <tr>
                    <td>Initial inventory</td>
                    <td>$8,000 to $15,000 (also $10,000 to $15,000)</td>
                    <td>$6,000 to $50,000</td>
                    <td>$6,000 to $13,000</td>
                  </tr>
                  <tr>
                    <td>Insurance (per year)</td>
                    <td>$5,000 to $15,000</td>
                    <td>$6,000 to $10,000</td>
                    <td>$3,000 to $10,000+</td>
                  </tr>
                  <tr>
                    <td>Working capital</td>
                    <td>$50,000 to $100,000</td>
                    <td>Not listed</td>
                    <td>Not listed</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              WebstaurantStore gives single averages instead: about $110,000 in building costs, $3,000 for the liquor license, $5,000 for permits and insurance, and $6,000 for opening inventory. Lease or rent can be its own large line. ZenBusiness puts monthly rent at $2,500 to $15,000 in urban centers, and 7shifts says a 2,000 sq ft bar runs nearly $9,000 a month in a city center versus around $3,000 in a small town.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Much Does Bar Equipment Cost?</h2>
            <p>
              Homebase lists these ranges for common bar equipment:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Range</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>POS system</td><td>$1,500 to $5,000</td></tr>
                  <tr><td>Ice machine</td><td>$2,000 to $8,000</td></tr>
                  <tr><td>Under-bar refrigeration</td><td>$1,500 to $4,000</td></tr>
                  <tr><td>Glass washer</td><td>$3,500 to $13,000</td></tr>
                  <tr><td>Draft system (4 taps)</td><td>$3,000 to $6,000</td></tr>
                  <tr><td>Bar tools</td><td>$1,000 to $2,000</td></tr>
                  <tr><td>Tables and chairs</td><td>$5,000 to $20,000</td></tr>
                  <tr><td>Bar stools</td><td>$2,000 to $8,000</td></tr>
                  <tr><td>Sound system</td><td>$2,000 to $10,000</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Homebase says buying used equipment can save $15,000 to $40,000. Leasing or financing spreads the cost over time in exchange for a monthly payment. See our <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing guide</Link> for how equipment loans and leases work.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Much Is a Liquor License for a Bar?</h2>
            <p>
              This is the line that varies most from state to state. 7shifts gives a range from under $100 to $40,000, and ZenBusiness says licenses can run from $500 to $400,000 depending on the state and how many licenses are available. Check the official fee schedule for your state before you sign a lease. We have state-by-state guides for <Link to="/california-liquor-license-cost">California</Link>, <Link to="/texas-liquor-license-cost">Texas</Link>, <Link to="/florida-liquor-license-cost">Florida</Link>, <Link to="/new-york-liquor-license-cost">New York</Link>, <Link to="/new-jersey-liquor-license-cost">New Jersey</Link> and <Link to="/pennsylvania-liquor-license-cost">Pennsylvania</Link>.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Much Cash Should You Keep After Opening?</h2>
            <p>
              Homebase recommends $50,000 to $100,000 in reserves and puts monthly operating costs at about $20,000 on average, or $20,000 to $35,000 in its detailed section. WebstaurantStore estimates about $20,000 a month: $13,000 for staff, $6,000 for rent and $1,000 for inventory restocking. The SBA tells new business owners to count at least one year of monthly expenses, and five years is ideal, when they add up startup costs.
            </p>
          </section>

          <section className="prose-block">
            <h2>Can You Save Money by Buying an Existing Bar?</h2>
            <p>
              Often. Homebase says taking over an existing bar can save $100,000 to $300,000 compared with building from the ground up, and puts a turnkey takeover at $25,000 to $50,000. A space that was already a bar may come with a bar top, plumbing, draft lines and kitchen hookups. Have the equipment inspected and the lease reviewed before you commit.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Owners Pay to Open a Bar?</h2>
            <p>
              Most mix sources: their own cash for the deposit and part of the build-out, a loan for the rest, and leases for some equipment. SBA 7(a) loans go up to $5 million, and the SBA says eligibility depends on what the business does, its credit history and where it operates. See <Link to="/bar-financing">bar financing</Link> and <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link> for how each option works. Opening a coffee shop instead? See <Link to="/cost-to-open-a-coffee-shop">how much it costs to open a coffee shop</Link>.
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
              <li><a href="https://joinhomebase.com/blog/how-much-does-it-cost-to-start-a-bar" target="_blank" rel="noopener noreferrer">Homebase, "How Much Does It Cost to Start a Bar?"</a> (October 10, 2025): $174,000 to $850,000, average $425,500 (citing RestaurantOwner.com), ranges by bar type, line items, equipment list, working capital, monthly costs, takeover and used-equipment savings</li>
              <li><a href="https://www.zenbusiness.com/bar-startup-costs/" target="_blank" rel="noopener noreferrer">ZenBusiness, "How much does it cost to open a bar?"</a> (updated February 4, 2026): about $110,000 for a small bar, $1 million+ for a large nightclub, line items, $500 to $400,000 licenses, $100,000 as a feasible start</li>
              <li><a href="https://www.7shifts.com/blog/opening-bar-costs/" target="_blank" rel="noopener noreferrer">7shifts, "How Much Does It Cost to Open a Bar?"</a> (April 17, 2025): average about $425,000, minimum $50,000 to $250,000, ranges by bar type, line items, rent examples</li>
              <li><a href="https://www.webstaurantstore.com/article/483/cost-of-opening-a-bar.html" target="_blank" rel="noopener noreferrer">WebstaurantStore, "How Much Does it Cost to Open a Bar? Complete Guide"</a> (updated October 29, 2026): $174,000 to $850,000, lease vs. mortgage totals, average line items, $20,000 monthly costs</li>
              <li><a href="https://www.sba.gov/funding-programs/loans/7a-loans" target="_blank" rel="noopener noreferrer">SBA, 7(a) loans</a>: $5 million maximum, eligibility factors</li>
              <li><a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs" target="_blank" rel="noopener noreferrer">SBA, Calculate your startup costs</a>: count at least one year of monthly expenses</li>
              <li>All sources checked December 27, 2026. These are published estimates, not quotes; the guides do not agree, and the page shows each one.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Pick your format first, then get real numbers: a lease, a contractor's bid on the build-out, equipment quotes and your state's liquor license fees. Add at least a few months of operating cash on top. If the total is more than you have on hand, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
