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

const PATH = '/chipotle-franchise-cost';
const H1 = "How Much Does a Chipotle Franchise Cost?";

/**
 * Every fact on this page comes from two Chipotle Mexican Grill, Inc. SEC filings fetched from sec.gov
 * on 2026-12-28: the Form 10-K for the year ended December 31, 2025 (filed February 4, 2026) and the
 * Form 10-Q for the quarter ended September 30, 2026 (filed October 29, 2026). Chipotle publishes no
 * franchise fee or franchise investment range, so the page quotes none.
 */
const faqItems = [
  {
    q: "Can you buy a Chipotle franchise?",
    a: "No. Chipotle's 2025 Form 10-K describes the company as one that owns and operates all of its restaurants in the US and Canada. There is no franchise for sale in either country.",
  },
  {
    q: "How much does a Chipotle franchise cost?",
    a: "There is no Chipotle franchise fee or investment range to quote, because Chipotle does not sell franchises in the US. Numbers you see on other sites are estimates, not figures from Chipotle.",
  },
  {
    q: "Does Chipotle franchise anywhere?",
    a: "Only through a small number of partner-operated restaurants outside North America. As of September 30, 2026, Chipotle reported 20 international partner-operated restaurants, run by third parties under license or franchise agreements. In 2025 these were in the Middle East with the Alshaya Group.",
  },
  {
    q: "How many Chipotle restaurants are there?",
    a: "As of September 30, 2026, Chipotle owned 4,267 restaurants: 4,146 in the US and 121 abroad. Partners ran another 20 restaurants internationally.",
  },
  {
    q: "How much does a Chipotle restaurant make?",
    a: "Chipotle reported average restaurant sales of $3.104 million for 2025. That is trailing 12-month food and beverage revenue for company-owned restaurants open at least 12 full months, not profit, and it is not a figure any outside owner can earn.",
  },
  {
    q: "What can I open instead of a Chipotle?",
    a: "You can buy a Mexican or fast-casual franchise that publishes a Franchise Disclosure Document, such as Taco Bell, or open your own counter-service restaurant. Either way, price the build-out and equipment first.",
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

export function ChipotleFranchiseCostPage() {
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
          { name: "Chipotle Franchise Cost", path: PATH },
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
            Plenty of people want to own a Chipotle. The short version is that you cannot buy one. Here is what Chipotle tells its investors about who owns its restaurants, and what you can do instead.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> There is no Chipotle franchise to buy in the US, so there is no franchise fee or franchise cost. Chipotle's annual report for 2025 (Form 10-K) says it owns and operates all of its restaurants in the US and Canada. As of September 30, 2026, it owned 4,267 restaurants, 4,146 of them in the US. The only outside operators are 20 international partner-operated restaurants, run by large companies under license or franchise agreements.
            </p>
          </div>
          <p>
            Planning a fast-casual spot of your own? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-28">Updated: December 28, 2026</time>
          </div>

          <section className="prose-block">
            <h2>Does Chipotle Sell Franchises?</h2>
            <p>
              Not in the US or Canada. In its 2025 Form 10-K, Chipotle calls itself "one of the largest restaurant companies that owns and operates all our restaurants in the U.S. and Canada." It contrasts itself with peers that franchise some or most of their restaurants. That means there is no US Chipotle Franchise Disclosure Document, and no franchise fee, royalty or startup range to look up. If a site quotes a Chipotle franchise fee, it is guessing.
            </p>
          </section>

          <section className="prose-block">
            <h2>Who Owns Chipotle Restaurants?</h2>
            <p>
              Chipotle owns almost every restaurant itself. Here are the counts from its last annual report and its most recent quarterly report:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>Restaurant type</th><th>Dec. 31, 2025</th><th>Sept. 30, 2026</th></tr>
                </thead>
                <tbody>
                  <tr><td>Company-owned, US</td><td>3,938</td><td>4,146</td></tr>
                  <tr><td>Company-owned, international</td><td>104</td><td>121</td></tr>
                  <tr><td>Partner-operated, international</td><td>14</td><td>20</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Chipotle opened 334 company-owned restaurants in 2025, and 257 of them had a Chipotlane, its drive-through lane for digital order pickup. It expected to open about 350 to 370 restaurants in 2026, including 10 to 15 partner-operated ones abroad. Its long-term goal is 7,000 restaurants in the US and Canada.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Is a Chipotle Partner-Operated Restaurant?</h2>
            <p>
              It is a Chipotle that the company does not control or run day to day. The 10-K says this includes restaurants run by third parties under license or franchise agreements, and restaurants where Chipotle holds a minority stake. A few facts from the filings:
            </p>
            <ul><li>At the end of 2025, all 14 partner-operated restaurants were in the Middle East, in partnership with the Alshaya Group.</li><li>In the third quarter of 2026, Chipotle opened its first partner-operated restaurants in Mexico, Saudi Arabia and South Korea.</li><li>Chipotle trains its partners and requires them to meet its food quality, food safety and guest service standards.</li></ul>
            <p>
              These are deals with large regional operators, not offers to individual buyers. Chipotle does not publish a partner fee or investment amount in its filings, so we do not quote one.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Much Does a Chipotle Restaurant Make?</h2>
            <p>
              Chipotle reported average restaurant sales of $3.104 million in 2025, down from $3.213 million in 2024. That is trailing 12-month food and beverage revenue for company-owned restaurants open at least 12 full months. It is sales, not profit, and since no outsider can own a US Chipotle, it is not a number you can buy into. It is still a useful yardstick for what a busy fast-casual unit can do.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Are Your Real Options?</h2>
            <p>
              If you want to own a fast-casual Mexican restaurant, these paths exist:
            </p>
            <ul><li>Buy a franchise that is actually for sale. Franchisors have to give you a Franchise Disclosure Document with their fees and startup costs. See our page on <Link to="/taco-bell-franchise-cost">Taco Bell franchise cost</Link>, built from its FDD.</li><li>Open your own counter-service restaurant. You set the menu, keep the brand and pay no royalty. Start with our <Link to="/blog/restaurant-opening-costs-breakdown">restaurant opening costs breakdown</Link> and write a <Link to="/restaurant-business-plan">restaurant business plan</Link> before you sign a lease.</li><li>Work your way up inside Chipotle. The 10-K says nearly 90% of its in-restaurant leadership roles were filled by internal promotion in 2025. That leads to running a restaurant, not owning one.</li></ul>
            <p>
              To weigh the trade-offs, read our guide to <Link to="/blog/restaurant-franchise-vs-independent">franchise vs. independent restaurants</Link>.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do You Pay to Open a Fast-Casual Restaurant?</h2>
            <p>
              Whichever path you pick, the big costs are the build-out, the kitchen equipment and a few months of operating cash. See <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>, <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link> and <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link>, and test a payment against expected sales with the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link>.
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
              <li><a href="https://www.sec.gov/Archives/edgar/data/1058090/000105809026000009/cmg-20251231.htm" target="_blank" rel="noopener noreferrer">Chipotle Mexican Grill, Inc., Form 10-K for the year ended December 31, 2025</a> (filed February 4, 2026): owns and operates all restaurants in the US and Canada; 3,938 US and 104 international company-owned restaurants and 14 partner-operated restaurants (Alshaya Group, Middle East) at December 31, 2025; definition of partner-operated restaurants; partner training and standards; 334 openings in 2025 (257 with a Chipotlane); 350 to 370 openings expected in 2026, including 10 to 15 partner-operated; 7,000-restaurant goal; average restaurant sales of $3.104 million (2025) and $3.213 million (2024); nearly 90% of in-restaurant leadership roles filled by internal promotion.</li>
              <li><a href="https://www.sec.gov/Archives/edgar/data/1058090/000105809026000104/cmg-20260930.htm" target="_blank" rel="noopener noreferrer">Chipotle Mexican Grill, Inc., Form 10-Q for the quarter ended September 30, 2026</a> (filed October 29, 2026): 4,267 owned restaurants (4,146 US, 121 international) and 20 international partner-operated restaurants at September 30, 2026; first partner-operated restaurants in Mexico, Saudi Arabia and South Korea in the third quarter.</li>
              <li>All sources checked December 28, 2026.</li>
            </ul>
            <p>
              This site is not affiliated with, endorsed by or sponsored by Chipotle Mexican Grill. Brand names are trademarks of their owners.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Pick your path: a franchise that publishes an FDD, or a concept of your own. Then price the build-out and equipment and line up the money. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
