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

const PATH = '/subway-franchise-cost';
const H1 = 'How Much Does a Subway Franchise Cost?';

/**
 * Every Subway figure on this page comes from Subway's official US franchising site,
 * subwayfranchise.com (FAQ page, home page and Ownership Path page), fetched 2026-12-27.
 * The FAQ attributes the investment and fee figures to Item 7 of Subway's Franchise
 * Disclosure Document but does not state the FDD issue date; the page says so. The
 * royalty/advertising example and the funding gap example are our own arithmetic.
 * No Item 19 (earnings) figures are used. Not affiliated with Subway.
 */
const faqItems = [
  {
    q: 'How much does it cost to open a Subway?',
    a: 'Subway\'s franchise site puts the initial investment at $199,135 to $536,745 per restaurant, depending on building size, configuration and location. That includes the $15,000 initial franchise fee. The site attributes these figures to Item 7 of its Franchise Disclosure Document.',
  },
  {
    q: 'What is the Subway franchise fee?',
    a: 'The initial franchise fee is $15,000 per location, according to Subway\'s franchise FAQ. It is part of the $199,135 to $536,745 total investment estimate, not added on top of it.',
  },
  {
    q: 'What are Subway\'s royalty and advertising fees?',
    a: 'Subway charges a royalty of 8% of gross sales and an advertising fee of 4.5% of gross sales. Together that is 12.5% of gross sales, or $1,250 on a week with $10,000 in sales.',
  },
  {
    q: 'How much money do you need to own a Subway?',
    a: 'Subway\'s minimum is $150,000 in net worth with $100,000 in liquid assets (cash on hand) per location. The site says some territories may require more. The rest of the investment has to come from loans, partners or more of your own money.',
  },
  {
    q: 'Can you buy one Subway restaurant?',
    a: 'Subway\'s franchise site says it is currently looking for multi-unit franchise candidates, and it also courts buyers who want to acquire 5 or more existing restaurants. Its ownership path mentions awarding single or multi-unit franchises, so ask the franchise team what is open in your area.',
  },
  {
    q: 'How long is a Subway franchise agreement?',
    a: 'The franchise term is 20 years. Subway\'s brand standard calls for a remodel every 10 years, and opening a new restaurant takes about 4 to 12 months depending on whether it is a ground-up build or a conversion.',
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

export function SubwayFranchiseCostPage() {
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
          { name: 'Subway Franchise Cost', path: PATH },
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
            What a Subway costs depends mostly on the kind of space you build in. These figures come from Subway's official US franchising site, checked December 27, 2026.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A Subway franchise costs $199,135 to $536,745 per restaurant to open, according to Subway's franchise site, which cites Item 7 of its Franchise Disclosure Document (FDD). That total includes a $15,000 franchise fee. After opening you pay 8% of gross sales in royalty and 4.5% for advertising. Subway asks for at least $150,000 in net worth and $100,000 in liquid assets per location, and says it is currently seeking multi-unit franchisees.
            </p>
          </div>
          <p>
            Pricing a Subway build-out and need to know what it would take to fund it? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are Subway's Franchise Fees and Requirements?</h2>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Subway figure</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Total initial investment</td><td>$199,135 to $536,745 per restaurant</td></tr>
                  <tr><td>Initial franchise fee</td><td>$15,000 per location</td></tr>
                  <tr><td>Royalty</td><td>8% of gross sales</td></tr>
                  <tr><td>Advertising fee</td><td>4.5% of gross sales</td></tr>
                  <tr><td>Minimum net worth</td><td>$150,000 per location</td></tr>
                  <tr><td>Minimum liquid assets</td><td>$100,000 per location</td></tr>
                  <tr><td>Franchise term</td><td>20 years</td></tr>
                  <tr><td>Remodel</td><td>Every 10 years (brand standard)</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Subway's FAQ says the investment range depends on building size, configuration and location, and that higher financial requirements may apply in some territories. The FAQ ties these figures to Item 7 of the FDD but does not say which year's FDD it is quoting. You get the full FDD through Subway's candidate portal after you qualify, and you should check every number against it before you sign.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Does the Cost of a Subway Range So Widely?</h2>
            <p>
              The low end and the high end are more than $330,000 apart because Subway builds in very different spaces. Its site lists freestanding, inline, endcap, drive-thru and non-traditional locations, and says some sites start at just 400 square feet. A small inline unit in an existing shopping center needs far less construction than a new drive-thru. Ground-up builds take longer too: Subway says opening takes about 4 to 12 months depending on whether you build from the ground up or convert an existing space.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does a Subway Franchisee Pay Every Week?</h2>
            <p>
              The royalty and advertising fee are both charged on gross sales, so they rise and fall with your sales, not your profit. Here is what 12.5% looks like at a few example sales levels. These sales figures are examples, not Subway averages.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Example weekly sales</th>
                    <th>Royalty (8%)</th>
                    <th>Advertising (4.5%)</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>$6,000</td><td>$480</td><td>$270</td><td>$750</td></tr>
                  <tr><td>$10,000</td><td>$800</td><td>$450</td><td>$1,250</td></tr>
                  <tr><td>$15,000</td><td>$1,200</td><td>$675</td><td>$1,875</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Those fees come before food, labor, rent and loan payments. Subway's purchasing runs through the Independent Purchasing Co-op (IPC), which its FAQ names as the system's supply chain manager and exclusive purchasing agent.
            </p>
          </section>

          <section className="prose-block">
            <h2>Can You Buy an Existing Subway Instead?</h2>
            <p>
              Yes. Subway's franchise FAQ says it is looking for candidates interested in acquiring 5 or more Subway restaurants, and that existing open locations can be bought. Buying an open store skips construction, but the price is set by the seller, so it is not in the FDD range above. Ask for the store's sales history and the remodel date, since a store near its 10-year remodel may need money soon after you buy it.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do You Become a Subway Franchisee?</h2>
            <p>
              Subway's Ownership Path page lists these steps:
            </p>
            <ol>
              <li>Fill out a short online questionnaire. Once you qualify, you get access to the FDD and portal resources.</li>
              <li>Talk with the franchising team for discovery and due diligence, then submit a formal application.</li>
              <li>Pick restaurant sites with the site team.</li>
              <li>Get your single or multi-unit franchise awarded.</li>
              <li>Build out with Subway's design and construction teams.</li>
              <li>Complete training. The FAQ describes a 3-week program that mixes online courses through University of Subway with in-person training at certified restaurants.</li>
              <li>Open with help from the operations team.</li>
            </ol>
            <p>
              Subway says restaurant, business or franchising experience is preferred for you or an equity partner, but not required.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Subway Franchisees Pay for It?</h2>
            <p>
              With $100,000 in required liquid assets and a high-end estimate of $536,745, a buyer at the minimum could be looking at roughly $436,745 to finance or raise from partners for one high-end unit. Compare <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link>, <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link> and <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>, then check the payment against weekly sales with the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link>. To compare brands, see the <Link to="/dunkin-franchise-cost">Dunkin' franchise cost</Link> and <Link to="/mcdonalds-franchise-cost">McDonald's franchise cost</Link>.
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
              <li><a href="https://www.subwayfranchise.com/en-us/faqs" target="_blank" rel="noopener noreferrer">Subway franchising FAQs</a>: $199,135 to $536,745 initial investment and $15,000 fee (attributed to FDD Item 7, issue date not stated), 8% royalty, 4.5% advertising, $150,000 net worth and $100,000 liquid minimums, 20-year term, 10-year remodel, 4 to 12 months to open, 3-week training, IPC, multi-unit and 5+ restaurant acquisition candidates, location formats</li>
              <li><a href="https://www.subwayfranchise.com/" target="_blank" rel="noopener noreferrer">Subway franchising home page</a>: locations starting at 400 square feet</li>
              <li><a href="https://www.subwayfranchise.com/en-us/ownership-path" target="_blank" rel="noopener noreferrer">Subway Ownership Path</a>: steps from questionnaire to opening; FDD access after you qualify; single or multi-unit awards</li>
              <li>All figures checked December 27, 2026. The weekly fee table and the $436,745 example are our own arithmetic. Ask Subway for the current FDD that applies to your market.</li>
            </ul>
            <p>
              The Restaurant Owners Guide is not affiliated with, endorsed by or sponsored by Subway. Subway is a trademark of its owner.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Get the FDD through Subway's portal, check Item 7 for your format, and price the actual site before you commit. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
