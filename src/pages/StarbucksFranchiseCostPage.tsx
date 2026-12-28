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

const PATH = '/starbucks-franchise-cost';
const H1 = "How Much Does a Starbucks Franchise Cost?";

/**
 * Every fact on this page comes from Starbucks Corporation's Form 10-K for the fiscal year ended
 * September 27, 2026, filed with the SEC on November 12, 2026 (fetched from sec.gov 2026-12-27): business
 * description, licensed coffeehouse section and coffeehouse data tables. Starbucks does not publish a
 * licensed-store fee there, so the page quotes none.
 */
const faqItems = [
  {
    q: "Can you franchise a Starbucks?",
    a: "Not in the US. Starbucks' fiscal 2026 Form 10-K says it uses traditional franchising only in a limited number of international markets. US stores are either company-operated or licensed.",
  },
  {
    q: "How much does a Starbucks franchise cost?",
    a: "There is no US Starbucks franchise, so there is no franchise fee or investment range to quote. Starbucks does not publish a licensed-store fee in its annual report either.",
  },
  {
    q: "What is a Starbucks licensed store?",
    a: "It is a Starbucks run by another company under a license. Starbucks sells the licensee coffee, food and equipment and collects royalties and license fees, while the licensee pays the operating costs and capital investment.",
  },
  {
    q: "How many Starbucks stores are licensed?",
    a: "As of September 27, 2026, Starbucks reported 6,804 licensed stores in the US, next to 9,974 company-operated stores. Worldwide, 28,210 of 41,607 stores were licensed.",
  },
  {
    q: "Who can open a licensed Starbucks?",
    a: "Starbucks says most of its licensees are prominent retailers with in-depth market knowledge and access to retail space. The model fits an established business with its own location better than an individual buyer.",
  },
  {
    q: "What coffee franchises can I buy instead?",
    a: "Look for brands that sell franchises and publish a Franchise Disclosure Document with their fees and startup costs. We cover 7 Brew and Dunkin' franchise costs from their current FDDs.",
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

export function StarbucksFranchiseCostPage() {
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
          { name: "Starbucks Franchise Cost", path: PATH },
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
            People search for the cost of a Starbucks franchise, but there is no US franchise to price. Here is what Starbucks itself reports about how its stores are owned, and what you can do instead.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> You cannot buy a Starbucks franchise in the US, so there is no franchise fee or franchise cost to quote. Starbucks' annual report for fiscal 2026 (Form 10-K) says it uses traditional franchising only in a limited number of international markets. Its US stores are company-operated (9,974) or licensed (6,804) as of September 27, 2026. Licensed stores are run by other businesses, which Starbucks says are mostly prominent retailers that cover operating costs and capital investments.
            </p>
          </div>
          <p>
            Opening a coffee shop of your own? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>Does Starbucks Sell Franchises in the US?</h2>
            <p>
              No. In its fiscal 2026 Form 10-K, Starbucks says it generates most of its revenue through company-operated and licensed coffeehouses, and that "in a limited number of international markets, we also use traditional franchising." The US is not one of those markets. So there is no Starbucks Franchise Disclosure Document for the US, and no franchise fee, royalty or investment range to look up. Any site that quotes a Starbucks franchise fee is guessing.
            </p>
          </section>

          <section className="prose-block">
            <h2>Who Runs Starbucks Stores in the US?</h2>
            <p>
              Here is the store count Starbucks reported at the end of fiscal 2026:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>Market</th><th>Company-operated</th><th>Licensed</th></tr>
                </thead>
                <tbody>
                  <tr><td>United States</td><td>9,974</td><td>6,804</td></tr>
                  <tr><td>Canada</td><td>925</td><td>470</td></tr>
                  <tr><td>Worldwide total</td><td>13,397</td><td>28,210</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              About 4 in 10 US Starbucks locations are licensed. Worldwide, licensed stores are 68% of the 41,607 total, partly because Starbucks moved its China stores to a licensed joint venture in fiscal 2026.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Does a Starbucks Licensed Store Work?</h2>
            <p>
              A licensed store is a Starbucks run by another company under a license, often inside that company's own space. The 10-K describes the deal this way:
            </p>
            <ul><li>Starbucks sells coffee, tea, food and related products to the licensee for resale, and collects royalties and license fees.</li><li>Starbucks also sells equipment, such as coffee brewers and espresso machines, to licensees.</li><li>The licensee pays the operating costs and the capital investment.</li><li>Most licensees are prominent retailers with in-depth market knowledge and access to retail space.</li></ul>
            <p>
              Licensed stores brought in 12% of Starbucks' total net revenue in fiscal 2026. Starbucks does not publish a licensed-store fee or investment range in its annual report, so we do not quote one. The licensed model is built around established businesses with retail space, not individual buyers looking for a franchise.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Are Your Real Options?</h2>
            <p>
              If you want to own a coffee business, these are the paths that exist:
            </p>
            <ul><li>Run a business with steady foot traffic and your own retail space? Ask Starbucks about a licensed store. Expect them to look for an established operator.</li><li>Buy a coffee franchise that is actually for sale. Brands that franchise must give you a Franchise Disclosure Document with their fees and startup costs. See our pages on <Link to="/7-brew-franchise-cost">7 Brew franchise cost</Link> and <Link to="/dunkin-franchise-cost">Dunkin' franchise cost</Link>.</li><li>Open an independent coffee shop. You set the menu and pay no royalty. See <Link to="/cost-to-open-a-coffee-shop">how much it costs to open a coffee shop</Link>.</li></ul>
            <p>
              To weigh the trade-offs, read our guide to <Link to="/blog/restaurant-franchise-vs-independent">franchise vs. independent restaurants</Link>.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do You Pay to Open a Coffee Business?</h2>
            <p>
              Whichever path you pick, the big costs are the build-out, the espresso and refrigeration equipment, and a few months of operating cash. See <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>, <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link> and <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link>, and test a payment against expected sales with the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link>.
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
              <li><a href="https://www.sec.gov/Archives/edgar/data/829224/000082922426000162/sbux-20260927.htm" target="_blank" rel="noopener noreferrer">Starbucks Corporation, Form 10-K for the fiscal year ended September 27, 2026</a> (filed November 12, 2026): traditional franchising only in limited international markets; licensed coffeehouse model (royalties, license fees, product and equipment sales, licensees pay operating costs and capital investments, most are prominent retailers); 12% of revenue; company-operated and licensed store counts by market.</li>
              <li>All sources checked December 27, 2026. Store counts are as of September 27, 2026.</li>
            </ul>
            <p>
              This site is not affiliated with, endorsed by or sponsored by Starbucks. Brand names are trademarks of their owners.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Decide which path fits you: a licensed store if you already run a business with the right space, a coffee franchise that publishes an FDD, or your own shop. Then price the build-out and equipment. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
