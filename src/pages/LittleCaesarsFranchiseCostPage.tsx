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

const PATH = '/little-caesars-franchise-cost';
const H1 = 'How Much Does a Little Caesars Franchise Cost?';

/**
 * Every Little Caesars figure on this page comes from the brand's official US franchising site,
 * franchise.littlecaesars.com (cost section, FAQ, store formats, steps, veterans programs and the
 * Nov. 2026 veterans programs brochure linked there), fetched 2026-12-27. The site says the FDD is
 * provided during the approval process and does not state the FDD issue date; the page says so.
 * The weekly fee table and funding examples are our own arithmetic. No earnings figures are used.
 * Not affiliated with Little Caesars.
 */
const faqItems = [
  {
    q: 'How much does it cost to open a Little Caesars?',
    a: 'Little Caesars\' franchise site puts the estimated total investment at $376,500 to $1,769,200. The site says building costs vary and that the Franchise Disclosure Document gives the full breakdown. Store size and format drive most of the difference.',
  },
  {
    q: 'What is the Little Caesars franchise fee?',
    a: 'The franchise fee is $20,000, according to the franchise site\'s FAQ. Little Caesars waives that fee under both of its veterans programs, which cover combat disabled veterans and Gold Star families, and veterans and first responders.',
  },
  {
    q: 'What are Little Caesars\' royalty and marketing fees?',
    a: 'The franchise site lists a 6% royalty and a 5% marketing fee, 11% in total. The site does not say what they are charged on, so confirm that in the FDD. At 11% of a $10,000 sales week, that would be $1,100.',
  },
  {
    q: 'How much money do you need to own a Little Caesars?',
    a: 'Little Caesars requires a minimum net worth of $400,000, including $200,000 in liquid capital. The rest of the investment usually has to come from a loan, partners or more of your own money.',
  },
  {
    q: 'How long does it take to open a Little Caesars?',
    a: 'The franchise FAQ says development usually takes 6 to 18 months, depending on real estate, permitting and construction. Training adds 5 weeks in a store and 1 week of brand training, plus online courses.',
  },
  {
    q: 'Does Little Caesars offer a veteran discount?',
    a: 'Yes. Both of its veterans programs waive the $20,000 franchise fee. The program for combat disabled veterans and Gold Star families adds a $15,000 equipment discount and $10,000 off the first food order, and the veterans and first responders program adds $10,000 off equipment and $7,000 off the first food order.',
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

export function LittleCaesarsFranchiseCostPage() {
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
          { name: 'Little Caesars Franchise Cost', path: PATH },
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
            A Little Caesars can be a 400-square-foot counter in a gas station or a freestanding store with parking, and the cost follows the format. These figures come from Little Caesars' official US franchising site, checked December 27, 2026.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A Little Caesars franchise costs $376,500 to $1,769,200 in total estimated investment, according to the brand's franchise site. The franchise fee is $20,000, and it is waived for eligible veterans and first responders. After opening you pay a 6% royalty and a 5% marketing fee. You need a net worth of at least $400,000, including $200,000 in liquid capital, and opening usually takes 6 to 18 months.
            </p>
          </div>
          <p>
            Pricing a Little Caesars build-out and need to know what it would take to fund it? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are Little Caesars' Franchise Fees and Requirements?</h2>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Little Caesars figure</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Estimated total investment</td><td>$376,500 to $1,769,200</td></tr>
                  <tr><td>Franchise fee</td><td>$20,000 (waived under the veterans programs)</td></tr>
                  <tr><td>Royalty</td><td>6% (base not stated on the site)</td></tr>
                  <tr><td>Marketing fee</td><td>5% (base not stated on the site)</td></tr>
                  <tr><td>Minimum net worth</td><td>$400,000</td></tr>
                  <tr><td>Minimum liquid capital</td><td>$200,000 (part of the net worth)</td></tr>
                  <tr><td>Time to open</td><td>6 to 18 months</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The franchise site does not itemize the investment range. It says building costs vary and that the Franchise Disclosure Document (FDD), which you receive during the approval process, has the full development cost breakdown. The site does not say which year's FDD its figures come from, so check every number against the FDD you are given before you sign.
            </p>
          </section>

          <section className="prose-block">
            <h2>Which Little Caesars Store Formats Are There?</h2>
            <p>
              Little Caesars lists four formats. Smaller formats need less construction, which is a big part of why the cost range is so wide.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Format</th>
                    <th>Size</th>
                    <th>Notes from Little Caesars</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Non-Traditional Express</td><td>400 to 600 sq. ft.</td><td>Inside gas and convenience stores; lower construction costs; modified menu</td></tr>
                  <tr><td>Non-Traditional</td><td>900 to 1,000 sq. ft.</td><td>High visibility; typically shorter construction timeline</td></tr>
                  <tr><td>Inline Traditional</td><td>1,200 to 1,400 sq. ft.</td><td>Inline or end cap; full menu</td></tr>
                  <tr><td>Freestanding Traditional</td><td>1,400 to 1,800 sq. ft.</td><td>Adequate parking; full menu</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="prose-block">
            <h2>What Does a Little Caesars Franchisee Pay Every Week?</h2>
            <p>
              The 6% royalty and 5% marketing fee add up to 11%. The franchise site does not say what the percentages are charged on, so confirm the base in the FDD. If both are charged on sales, here is what they look like at a few example sales levels. These sales figures are examples, not Little Caesars averages.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Example weekly sales</th>
                    <th>Royalty (6%)</th>
                    <th>Marketing (5%)</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>$8,000</td><td>$480</td><td>$400</td><td>$880</td></tr>
                  <tr><td>$10,000</td><td>$600</td><td>$500</td><td>$1,100</td></tr>
                  <tr><td>$15,000</td><td>$900</td><td>$750</td><td>$1,650</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Franchisees buy products and supply chain services from Little Caesars Supply Chain, according to the franchise FAQ. Food, labor, rent and loan payments all come after these fees.
            </p>
          </section>

          <section className="prose-block">
            <h2>Does Little Caesars Offer a Veteran Discount?</h2>
            <p>
              Little Caesars runs two programs. Both waive the $20,000 franchise fee.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Benefit</th>
                    <th>Combat disabled veterans and Gold Star families</th>
                    <th>Veterans and first responders</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Franchise fee</td><td>$20,000 waived</td><td>$20,000 waived</td></tr>
                  <tr><td>Equipment discount</td><td>$15,000</td><td>$10,000</td></tr>
                  <tr><td>First food order discount</td><td>$10,000</td><td>$7,000</td></tr>
                  <tr><td>Pepsi-Cola credit, first delivery</td><td>$1,000</td><td>$1,000</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Both programs also include grand opening marketing and publicity support and access to a preferred lenders list, according to the November 2026 brochure. The combat disabled veterans and Gold Star families program adds a one-time $10,000 donation to The C4 Foundation or a veteran charity you choose. The incentives apply only to your first store. Ask the franchise team for the eligibility rules.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do You Become a Little Caesars Franchisee?</h2>
            <ol>
              <li>Fill out the franchise application form.</li>
              <li>Complete the application and Discovery Day.</li>
              <li>Train for 5 weeks in a store and 1 week on the brand, plus online courses.</li>
              <li>Build the store.</li>
              <li>Hold your grand opening.</li>
            </ol>
            <p>
              The site lists available markets in nearly every state plus Washington, D.C., and you can also sign up for an in-person event or webinar. Canadian and international inquiries go through separate channels.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Little Caesars Franchisees Pay for It?</h2>
            <p>
              With $200,000 in required liquid capital, a buyer at the minimum would still need about $176,500 more at the low end of the range and up to about $1,569,200 at the high end. Compare <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link>, <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link> and <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>, and check the payment against weekly sales with the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link>. To compare brands, see the <Link to="/dunkin-franchise-cost">Dunkin' franchise cost</Link> and <Link to="/mcdonalds-franchise-cost">McDonald's franchise cost</Link>.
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
              <li><a href="https://franchise.littlecaesars.com/" target="_blank" rel="noopener noreferrer">Little Caesars Franchise site</a>: $376,500 to $1,769,200 estimated total investment, $20,000 fee, 6% royalty, 5% marketing fee, $400,000 net worth and $200,000 liquid capital, store formats and sizes, 6 to 18 months to open, training, steps, available markets, Little Caesars Supply Chain, FDD provided during approval (issue date not stated), veterans programs</li>
              <li><a href="https://franchise.littlecaesars.com/wp-content/uploads/2026/11/1-Veterans-First-Responders-Programs-Brochure-Nov-2026.pdf" target="_blank" rel="noopener noreferrer">Little Caesars Veterans and First Responders Programs brochure</a> (November 2026), linked from the franchise site: program benefits, preferred lenders list, first-store-only incentives</li>
              <li>All figures checked December 27, 2026. The weekly fee table and the funding examples are our own arithmetic. Ask Little Caesars for the current FDD.</li>
            </ul>
            <p>
              The Restaurant Owners Guide is not affiliated with, endorsed by or sponsored by Little Caesars. Little Caesars is a trademark of its owner.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Pick a format, price a real site in your market, and read Item 7 of the FDD you receive before you commit. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
