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

const PATH = '/raising-canes-franchise';
const H1 = "Can You Buy a Raising Cane's Franchise?";

/**
 * Facts come from Fortune (July 10, 2026, fetched 2026-12-27), a Minnesota CARDS franchise registration
 * search (fetched 2026-12-27), and the Wingstop Franchising LLC FDD issued April 21, 2026 (CARDS file
 * 36118-202604-03, fetched 2026-12-27). The raisingcanes.com FAQ ("Is franchising available for Raising Cane's?")
 * was read in a browser on 2026-12-27. No Raising Cane's franchise fee is quoted because none is offered.
 */
const faqItems = [
  {
    q: "Can you buy a Raising Cane's franchise?",
    a: "Not right now. Raising Cane's says on its own FAQ that it is not entertaining franchise or development opportunities anywhere at this time. It supports existing franchise partners but is focused on company-affiliated restaurants. We also found no Raising Cane's franchise registration in Minnesota's public database on December 27, 2026.",
  },
  {
    q: "How much does a Raising Cane's franchise cost?",
    a: "There is no Raising Cane's franchise for sale, so there is no franchise fee or startup cost to quote. Cost figures you see online are not based on a current Franchise Disclosure Document.",
  },
  {
    q: "How many Raising Cane's restaurants are there?",
    a: "Fortune reported in July 2026 that Raising Cane's operates more than 1,000 restaurants across 44 states, Guam and six countries, including more than 50 in the Middle East.",
  },
  {
    q: "How can I tell if a restaurant brand sells franchises?",
    a: "Ask for its Franchise Disclosure Document, which a franchisor must give you at least 14 calendar days before you sign or pay. You can also search a state database, such as Minnesota's CARDS, for a filed FDD.",
  },
  {
    q: "What chicken franchise can I buy instead?",
    a: "Wingstop sells franchises. Its 2026 Franchise Disclosure Document estimates $310,400 to $1,048,500 to open a restaurant, excluding real estate. Chick-fil-A also sells franchises, on terms unlike most brands.",
  },
  {
    q: "Is Wingstop a franchise?",
    a: "Yes. Wingstop's 2026 Franchise Disclosure Document shows 2,529 franchised and 57 company-owned restaurants at the end of 2025. New franchisees sign a development agreement first, even for one restaurant.",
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

export function RaisingCanesFranchisePage() {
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
          { name: "Raising Cane's Franchise", path: PATH },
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
            Raising Cane's is one of the most searched restaurant franchises, but it is not selling new franchises. Here is what we could verify on December 27, 2026, how to check any brand yourself, and chicken franchises that are actually for sale.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> You cannot buy a new Raising Cane's franchise, so there is no franchise fee or startup cost to quote. The company's own FAQ says it is not entertaining franchise or development opportunities anywhere at this time, while it supports its existing franchise partners. We also found no Raising Cane's franchise registration in Minnesota's public franchise database. If you want a chicken restaurant, look at brands that sell franchises and publish their costs in a Franchise Disclosure Document (FDD), such as Wingstop.
            </p>
          </div>
          <p>
            Opening a chicken restaurant? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>Does Raising Cane's Sell Franchises?</h2>
            <p>
              Not to new owners. The Raising Cane's FAQ says the company is focused on building company-affiliated restaurants in specific areas, continues to support its existing franchise business partners, and is "not entertaining franchise or development opportunities anywhere at this time." Fortune reported in July 2026 that the chain runs more than 1,000 restaurants. FDD cover pages note that some states require franchisors to register before offering or selling franchises there, and Minnesota is one of the states with a franchise registration and disclosure law. A search of Minnesota's public franchise registration database on December 27, 2026 returned no filing under the Raising Cane's name. That is why no honest page can give you a Raising Cane's franchise fee: there is no current offer to price.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>What we checked</th><th>What it showed</th></tr>
                </thead>
                <tbody>
                  <tr><td>Raising Cane's FAQ, December 27, 2026</td><td>Not taking franchise or development opportunities; supports existing franchise partners</td></tr>
                  <tr><td>Fortune profile, July 10, 2026</td><td>More than 1,000 restaurants</td></tr>
                  <tr><td>Minnesota franchise registrations, December 27, 2026</td><td>No Raising Cane's filing</td></tr>
                  <tr><td>Wingstop FDD, issued April 21, 2026</td><td>Sells franchises: $310,400 to $1,048,500 to open</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="prose-block">
            <h2>How Big Is Raising Cane's?</h2>
            <p>
              Fortune reported that Raising Cane's operates more than 1,000 restaurants worldwide across 44 states, Guam and six countries, including more than 50 in the Middle East, with a long-term goal of 1,600-plus restaurants.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Can You Check Whether a Brand Sells Franchises?</h2>
            <ul><li>Ask for the Franchise Disclosure Document. A franchisor has to give it to you at least 14 calendar days before you sign anything or pay any money, as the cover page of every FDD we reviewed states, citing the Federal Trade Commission.</li><li>Search a state registration database. Minnesota's CARDS database is public and lists filed FDDs by franchisor name.</li><li>Read Item 20 of the FDD. It shows how many franchised and company-owned locations the brand has, and how many opened and closed.</li></ul>
            <p>
              If a brand has no FDD on file and no franchise page, treat any cost figure you see online as a guess.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Chicken Franchises Can You Buy?</h2>
            <p>
              Wingstop sells chicken wings, boneless wings, tenders and chicken sandwiches, and it does sell franchises. Its 2026 FDD estimates $310,400 to $1,048,500 to open a restaurant, excluding real estate, with $50,000 in development and franchise fees, a 6% royalty and a 5.5% ad fund. Chick-fil-A also sells franchises, on terms unlike most brands. See <Link to="/chick-fil-a-franchise-cost">how much a Chick-fil-A franchise costs</Link>. For a broader look at quick service, see <Link to="/mcdonalds-franchise-cost">McDonald's franchise cost</Link>, or weigh <Link to="/blog/restaurant-franchise-vs-independent">franchise vs. independent restaurants</Link>.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do You Pay for a Chicken Restaurant?</h2>
            <p>
              Build-out, kitchen equipment such as fryers and hoods, and a few months of operating cash are the big costs, franchise or not. See <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>, <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link> and <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link>, and test a payment against expected sales with the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link>.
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
              <li><a href="https://fortune.com/2026/07/10/raising-canes-ceo-aj-kumaran-world-cup-fans-american-food/" target="_blank" rel="noopener noreferrer">Fortune, "The Raising Cane's co-CEO is 'pretty grateful' to have World Cup fans praising the chicken and sauce"</a> (July 10, 2026): more than 1,000 restaurants; 44 states, Guam and six countries; more than 50 in the Middle East; 1,600-plus goal.</li>
              <li><a href="https://www.raisingcanes.com/faq/" target="_blank" rel="noopener noreferrer">Raising Cane's, Frequently Asked Questions</a>, "Is franchising available for Raising Cane's?": not entertaining franchise or development opportunities at this time; supports existing franchise business partners.</li>
              <li><a href="https://cards.web.commerce.state.mn.us/franchise-registrations?doSearch=true&amp;franchiseName=Raising" target="_blank" rel="noopener noreferrer">Minnesota Department of Commerce, CARDS franchise registrations</a>: searches for "Raising" and "Cane" returned no Raising Cane's filing.</li>
              <li>Wingstop Franchising LLC, Franchise Disclosure Document, issued April 21, 2026: cover page (14-day rule, investment range) Items 5, 6, 7 and 20, and the state registration notice (Minnesota CARDS Clean FDD, file 36118-202604-03).</li>
              <li>All sources checked December 27, 2026. Raising Cane's terms can change; if the company starts franchising, it must provide an FDD.</li>
            </ul>
            <p>
              This site is not affiliated with, endorsed by or sponsored by Raising Cane's. Brand names are trademarks of their owners.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              If you want a chicken concept, pick a brand that sells franchises, read its FDD, and price the build-out and equipment. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
