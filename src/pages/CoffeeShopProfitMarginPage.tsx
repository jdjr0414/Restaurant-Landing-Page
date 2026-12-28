import { useState } from 'react';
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
import '../styles/occupancy-calculator.css';

const PATH = '/coffee-shop-profit-margin';
const H1 = 'How Much Do Coffee Shop Owners Make? Profit Margins and Pay';

/**
 * Figures, all fetched 2026-12-28:
 * - Coffee Shop Keys, "The 2025 Independent Coffee Shop Industry Report" post (June 10, 2025):
 *   average profit margin across respondents 13.8%, most shops 10% to 25%; respondent count and
 *   margin definition not published in the post.
 * - Starbucks Q4 and FY2026 earnings release, SEC 8-K Ex. 99.1 (Oct. 29, 2026): North America
 *   FY2026 revenue $28,897.8M, operating income $3,454.2M, operating margin 12.0% (11.5% FY2025);
 *   coffeehouse operating expenses 56.4% of company-operated coffeehouse revenue (FY), 54.0% (Q4).
 * - Dutch Bros Q3 2026 earnings release, SEC 8-K Ex. 99.1 (Nov. 4, 2026): company-operated shops
 *   contribution 28.1% of shop revenue; beverage, food and packaging 25.6%, labor 26.7%, occupancy
 *   and other 18.0%; company-operated AUV $2,228K (trailing twelve months); net income $37.2M,
 *   6.8% of $549.8M revenue.
 * - BLS Occupational Outlook Handbook, Food Service Managers: median $69,390 (May 2025), lowest
 *   10% under $45,960, highest 10% over $107,640; 31% self-employed.
 * - SBDCNet coffee shop business report (updated June 16, 2026): about $40 billion in annual
 *   sales and more than 60,000 stores (citing First Research).
 * No profit figures are invented. Dollar examples are arithmetic on the cited margins.
 */
const faqItems = [
  {
    q: 'How much does a coffee shop owner make a year?',
    a: 'It depends on sales and margin, and no government agency tracks it directly. A 2025 survey of independent shop owners by Coffee Shop Keys found an average profit margin of 13.8%. At that margin, a shop with $400,000 in yearly sales would earn about $55,200 before the owner takes any salary out.',
  },
  {
    q: 'What is a good profit margin for a coffee shop?',
    a: 'The Coffee Shop Keys survey put the average at 13.8%, with most respondents between 10% and 25%. For comparison, Starbucks reported a 12.0% operating margin for its North America segment in fiscal 2026. Check which costs a margin includes before you compare yours to it.',
  },
  {
    q: 'What are the biggest costs in a coffee shop?',
    a: 'In Dutch Bros\' third quarter of 2026, labor took 26.7% of company-operated shop revenue, beverages, food and packaging took 25.6%, and occupancy and other costs took 18.0%. That left a 28.1% shop contribution before depreciation and corporate overhead. A small independent shop will have its own mix.',
  },
  {
    q: 'Do coffee shop owners pay themselves a salary?',
    a: 'Some do, and how you count it changes the profit number. If you pay yourself a wage, that wage is a cost and lowers the shop\'s profit. Your total take-home is your salary plus the profit left over. The calculator on this page adds the two.',
  },
  {
    q: 'How much does a coffee shop manager make?',
    a: 'The Bureau of Labor Statistics reports a median annual wage of $69,390 for food service managers in May 2025, with the lowest 10% under $45,960 and the highest 10% over $107,640. That is a useful benchmark for what it would cost to hire someone to run the shop in your place.',
  },
  {
    q: 'How much does it cost to open a coffee shop?',
    a: 'Startup costs depend heavily on format, from a kiosk to a full cafe with seating or a drive-thru. Our guide to the cost to open a coffee shop breaks the budget down by format and line item, with sources.',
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

// OWNER-PAY-MATH-START
export const num = (v: string) => {
  const n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
};
/** Profit after all costs, including any owner salary already in the costs. */
export const profitFrom = (sales: number, marginPct: number) => sales * (marginPct / 100);
/** Owner take-home: salary paid through payroll plus the profit left over. */
export const ownerTakeHome = (sales: number, marginPct: number, salary: number) =>
  profitFrom(sales, marginPct) + salary;
// OWNER-PAY-MATH-END

const usd0 = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

export function CoffeeShopProfitMarginPage() {
  const meta = getMeta(PATH)!;

  const [sales, setSales] = useState('400000');
  const [margin, setMargin] = useState('13.8');
  const [salary, setSalary] = useState('0');

  const salesN = num(sales);
  const marginN = num(margin);
  const salaryN = num(salary);
  const profit = profitFrom(salesN, marginN);
  const takeHome = ownerTakeHome(salesN, marginN, salaryN);
  const valid = salesN > 0 && marginN > 0 && marginN < 100;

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
          { name: 'Cost to Open a Coffee Shop', path: '/cost-to-open-a-coffee-shop' },
          { name: 'Coffee Shop Profit Margin', path: PATH },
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
            There is no official average salary for coffee shop owners. What you take home is your sales times your profit margin, plus any wage you pay yourself. Here are the margin figures we could verify, where the money goes, and a calculator to run your own numbers.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A coffee shop owner makes the shop's profit plus any salary they draw. A 2025 survey of independent owners by Coffee Shop Keys found an average profit margin of 13.8%, with most between 10% and 25%. At 13.8%, a shop selling $400,000 a year earns about $55,200. For scale, Starbucks reported a 12.0% North America operating margin for fiscal 2026. The BLS median for food service managers was $69,390 in May 2025.
            </p>
          </div>
          <p>
            Margins thin and a slow month ahead? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-28">Updated: December 28, 2026</time>
          </div>

          <section className="prose-block">
            <h2>How Much Do Coffee Shop Owners Make?</h2>
            <p>
              No government survey reports what coffee shop owners earn. The Bureau of Labor Statistics tracks wages for employees, not profits for owners. So the honest answer starts with margin. Here are the figures we could check against a published source:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Source</th>
                    <th>Figure</th>
                    <th>What it measures</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Coffee Shop Keys survey (June 2025)</td><td>13.8% average; most 10% to 25%</td><td>Self-reported profit margin of independent shops</td></tr>
                  <tr><td>Starbucks North America, fiscal 2026</td><td>12.0%</td><td>Segment operating margin</td></tr>
                  <tr><td>Dutch Bros, Q3 2026</td><td>28.1%</td><td>Shop contribution before depreciation and corporate overhead</td></tr>
                  <tr><td>Dutch Bros, Q3 2026</td><td>6.8%</td><td>Net income as a share of total revenue</td></tr>
                  <tr><td>BLS, May 2025</td><td>$69,390</td><td>Median wage of food service managers</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              These numbers measure different things, which is why they look so far apart. The survey post does not say how many owners answered or how profit was defined, so treat 13.8% as a rough guide, not a benchmark. The public company figures come from SEC filings, but a chain with thousands of stores has buying power and overhead a single shop does not.
            </p>
          </section>

          <section className="prose-block" aria-labelledby="pay-calc">
            <h2 id="pay-calc">Coffee Shop Owner Pay Calculator</h2>
            <p>
              Enter your yearly sales and the profit margin you expect after every cost, including any wage you pay yourself. Results update as you type. Nothing you type is sent anywhere or saved.
            </p>
            <div className="occ-card">
              <form className="occ-grid" onSubmit={(e) => e.preventDefault()}>
                <div className="occ-field">
                  <label htmlFor="cp-sales">Yearly sales ($)</label>
                  <input id="cp-sales" inputMode="decimal" value={sales} onChange={(e) => setSales(e.target.value)} />
                  <small>Total sales before any costs.</small>
                </div>
                <div className="occ-field">
                  <label htmlFor="cp-margin">Profit margin (%)</label>
                  <input id="cp-margin" inputMode="decimal" value={margin} onChange={(e) => setMargin(e.target.value)} />
                  <small>13.8% is the survey average. Use your own P&amp;L if you have one.</small>
                </div>
                <div className="occ-field occ-field-full">
                  <label htmlFor="cp-salary">Salary you pay yourself through payroll ($ per year)</label>
                  <input id="cp-salary" inputMode="decimal" value={salary} onChange={(e) => setSalary(e.target.value)} />
                  <small>Leave at 0 if you only take what is left over.</small>
                </div>
              </form>
              <div className="occ-results" aria-live="polite">
                <div className="occ-headline">
                  <div className="occ-ratio">{valid ? usd0(takeHome) : '--'}</div>
                  <div className="occ-ratio-l">Owner take-home per year, before income tax</div>
                </div>
                <p className="occ-verdict">
                  {valid
                    ? `The shop earns ${usd0(profit)} in profit (${usd0(profit / 12)} a month)${salaryN > 0 ? `, plus your ${usd0(salaryN)} salary` : ''}.`
                    : 'Enter yearly sales and a profit margin between 1% and 99%.'}
                </p>
              </div>
            </div>
          </section>

          <section className="prose-block">
            <h2>What Is the Average Profit Margin for a Coffee Shop?</h2>
            <p>
              The best published figure for independent shops we found is the Coffee Shop Keys survey: an average profit margin of 13.8% across respondents, with most shops falling between 10% and 25%. Here is what those margins mean in dollars at a few sales levels. This is plain arithmetic, not a forecast for any shop.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Yearly sales</th>
                    <th>At 10%</th>
                    <th>At 13.8%</th>
                    <th>At 25%</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>$250,000</td><td>$25,000</td><td>$34,500</td><td>$62,500</td></tr>
                  <tr><td>$400,000</td><td>$40,000</td><td>$55,200</td><td>$100,000</td></tr>
                  <tr><td>$600,000</td><td>$60,000</td><td>$82,800</td><td>$150,000</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              If your profit already has your own wage taken out, add that wage back to see your full take-home. If it does not, the profit is all you get, and it has to cover your time.
            </p>
          </section>

          <section className="prose-block">
            <h2>Where Does a Coffee Shop's Money Go?</h2>
            <p>
              Dutch Bros breaks out shop-level costs every quarter. In the third quarter of 2026, for every dollar of company-operated shop revenue:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Cost</th>
                    <th>Share of shop revenue</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Labor</td><td>26.7%</td></tr>
                  <tr><td>Beverage, food and packaging</td><td>25.6%</td></tr>
                  <tr><td>Occupancy and other</td><td>18.0%</td></tr>
                  <tr><td>Pre-opening and rounding</td><td>1.6%</td></tr>
                  <tr><td>Shop contribution left over</td><td>28.1%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              That 28.1% is before depreciation and before corporate costs, which is why the company's net income was only 6.8% of revenue. Starbucks reports something similar: its North America coffeehouse operating expenses were 56.4% of company-operated coffeehouse revenue for fiscal 2026, and its segment operating margin was 12.0%. An independent owner pays for their own accounting, marketing and equipment wear, so the shop-level number overstates what you keep.
            </p>
            <p>
              Labor and product together took about 52% of Dutch Bros' shop revenue. Those two lines are your prime cost. Track yours with the <Link to="/prime-cost">prime cost calculator</Link>.
            </p>
          </section>

          <section className="prose-block">
            <h2>Is Owning a Coffee Shop Better Than Managing One?</h2>
            <p>
              Compare your expected take-home to a manager's pay. The Bureau of Labor Statistics reports a median annual wage of $69,390 for food service managers in May 2025. The lowest 10% earned under $45,960 and the highest 10% over $107,640. BLS also lists 31% of food service managers as self-employed.
            </p>
            <p>
              If your shop's profit plus your salary is below what you could earn managing someone else's, you are paying for the ownership with your own wage. That can still make sense while the shop grows, but plan for it before you sign a lease.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Much Does a Coffee Shop Make in Sales?</h2>
            <p>
              We could not find a verified average for independent shops. The largest public drive-thru chain gives a ceiling, not a typical number: Dutch Bros reported company-operated average unit volume of $2,228,000 on a trailing twelve-month basis as of its third quarter of 2026. SBDCNet, an SBA-funded research clearinghouse, cites First Research for about $40 billion in combined annual sales across more than 60,000 U.S. coffee shops. Your own sales depend on traffic, hours, ticket size and format. Build them from expected cups per day times average ticket, the way a lender would expect in a <Link to="/restaurant-business-plan">restaurant business plan</Link>.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Startup Costs Affect What the Owner Makes?</h2>
            <p>
              If you borrowed to open, loan payments come out of profit before you see a dollar, and only the interest counts as a cost on the P&amp;L. A shop with a 13.8% margin can still leave the owner short of cash if a large chunk of profit goes to debt. See <Link to="/cost-to-open-a-coffee-shop">how much it costs to open a coffee shop</Link> for the startup budget, and <Link to="/blog/restaurant-coffee-shop-funding">coffee shop funding</Link> and <Link to="/restaurant-working-capital">restaurant working capital</Link> for how owners cover gaps after opening.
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
              <li><a href="https://coffee-shop-keys.beehiiv.com/p/the-2025-independent-coffee-shop-industry-report-subscriber-discount-inside" target="_blank" rel="noopener noreferrer">Coffee Shop Keys, "The 2025 Independent Coffee Shop Industry Report"</a> (June 10, 2025): average profit margin across respondents 13.8%, most shops 10% to 25%. Respondent count and margin definition not published in the post.</li>
              <li><a href="https://www.sec.gov/Archives/edgar/data/0000829224/000082922426000154/sbux-09272026xearningsrele.htm" target="_blank" rel="noopener noreferrer">Starbucks, Q4 and fiscal 2026 results (SEC Form 8-K, Exhibit 99.1)</a> (October 29, 2026): North America fiscal 2026 revenue $28,897.8 million, operating income $3,454.2 million, operating margin 12.0%; coffeehouse operating expenses 56.4% of company-operated coffeehouse revenue</li>
              <li><a href="https://www.sec.gov/Archives/edgar/data/0001866581/000186658126000178/a2026-q3_ex991.htm" target="_blank" rel="noopener noreferrer">Dutch Bros, Q3 2026 results (SEC Form 8-K, Exhibit 99.1)</a> (November 4, 2026): company-operated shops contribution 28.1%; labor 26.7%, beverage, food and packaging 25.6%, occupancy and other 18.0%; contribution defined before shop depreciation and amortization; company-operated AUV $2,228,000 (trailing twelve months); net income $37.2 million, 6.8% of $549.8 million revenue</li>
              <li><a href="https://www.bls.gov/ooh/management/food-service-managers.htm" target="_blank" rel="noopener noreferrer">U.S. Bureau of Labor Statistics, Occupational Outlook Handbook: Food Service Managers</a>: median annual wage $69,390 (May 2025), lowest 10% under $45,960, highest 10% over $107,640, 31% self-employed</li>
              <li><a href="https://www.sbdcnet.org/small-business-research-reports/coffee-shop-business" target="_blank" rel="noopener noreferrer">SBDCNet, Coffee Shop Business research report</a> (updated June 16, 2026): about $40 billion in annual sales and more than 60,000 stores, citing First Research</li>
              <li>All sources checked December 28, 2026. The dollar examples, the 1.6% pre-opening and rounding line and the calculator are our own arithmetic on these figures.</li>
            </ul>
            <p>
              This page is general information for planning. It is not accounting, tax or investment advice, and no figure here predicts what any one shop will earn.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Write down your expected yearly sales, every cost including rent and your own wage, and the loan payment if you borrowed. Run them through the calculator above and compare the result to a manager's salary. If the shop is open and profitable but cash is tight between busy seasons, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
