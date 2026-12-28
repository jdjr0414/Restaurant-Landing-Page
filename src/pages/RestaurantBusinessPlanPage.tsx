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

const PATH = '/restaurant-business-plan';
const H1 = 'How to Write a Restaurant Business Plan: Sections, Numbers and Template';

/**
 * Plan sections, lean vs traditional formats, five-year funding request and projections,
 * startup cost guidance and the break-even formula (with a 10% cushion) come from the U.S. Small
 * Business Administration's "Write your business plan" and "Calculate your startup costs" pages.
 * Cost benchmarks come from UHY (Dec. 21, 2026) and 7shifts (Jan. 6, 2026). The sample
 * restaurant, outline and break-even example are illustrations we wrote; they are labeled as such.
 * All sources fetched 2026-12-27.
 */
const faqItems = [
  {
    q: 'What should a restaurant business plan include?',
    a: 'The SBA lists these sections for a traditional plan: executive summary, company description, market analysis, organization and management, service or product line, marketing and sales, funding request and financial projections. For a restaurant, the product line is your menu and pricing, and the projections should show sales, food and labor costs, and when you break even.',
  },
  {
    q: 'How long should a restaurant business plan be?',
    a: 'There is no required length. The SBA describes two formats: a traditional plan with detailed sections, which lenders and investors commonly ask for, and a lean startup plan that fits on one page. If you are asking a bank for a loan, plan on the traditional format.',
  },
  {
    q: 'How many years of financial projections does a restaurant plan need?',
    a: 'The SBA says to give a financial outlook for the next five years, with quarterly or even monthly figures for the first year. Include income statements, balance sheets and cash flow statements.',
  },
  {
    q: 'How do I calculate break-even for a restaurant?',
    a: 'The SBA\'s formula is fixed costs divided by price minus variable costs. For a restaurant, use the average check as the price and the food and other per-check costs as the variable cost. With $30,000 a month in fixed costs and $17.50 left from each $25 check, you need about 1,715 checks a month.',
  },
  {
    q: 'What food and labor costs should I use in my projections?',
    a: 'Use quotes and real menu costing where you can. As a cross-check, accounting firm UHY says restaurant food costs often run 28% to 35% of sales and labor 25% to 35%. 7shifts puts typical prime cost, food plus labor, at 55% to 65% of sales.',
  },
  {
    q: 'Is there a free restaurant business plan template?',
    a: 'Yes. The outline on this page follows the SBA\'s traditional plan sections, with notes on what a restaurant should put in each one. Copy it into a document and fill in your own concept, numbers and sources.',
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

export function RestaurantBusinessPlanPage() {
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
          { name: 'SBA Loans for Restaurants', path: '/sba-loans-for-restaurants' },
          { name: 'Restaurant Business Plan', path: PATH },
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
            A lender reading your plan wants to know three things: what you are opening, why people will come, and how the money works. Here is what to put in each section, the numbers that matter most, and an outline you can copy.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A restaurant business plan describes your concept, market, team, menu, marketing and money. The SBA lists the sections of a traditional plan, the format lenders and investors commonly ask for: executive summary, company description, market analysis, organization and management, product line (your menu), marketing and sales, funding request and financial projections. It says to project five years, with monthly or quarterly figures for year one. For a restaurant, the core numbers are startup costs, sales, food and labor costs, and break-even.
            </p>
          </div>
          <p>
            Writing a plan to get funded? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Goes in a Restaurant Business Plan?</h2>
            <p>
              These are the SBA's traditional plan sections, with what each one means for a restaurant.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>SBA section</th>
                    <th>What to cover for a restaurant</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Executive summary</td><td>Concept, location, owners, how much you need and what it buys. Write it last.</td></tr>
                  <tr><td>Company description</td><td>Service style (counter, full service, bar), hours, seats, who you serve and why you will win.</td></tr>
                  <tr><td>Market analysis</td><td>The neighborhood, foot and car traffic, nearby competitors, their prices and what they do well.</td></tr>
                  <tr><td>Organization and management</td><td>Legal structure, owners, chef and manager experience, an org chart.</td></tr>
                  <tr><td>Service or product line</td><td>Sample menu with prices and plate costs, beverage program, catering or delivery.</td></tr>
                  <tr><td>Marketing and sales</td><td>Opening plan, local marketing, delivery apps, reviews, repeat guests.</td></tr>
                  <tr><td>Funding request</td><td>How much you need over the next five years and how you will use it: build-out, equipment, deposits, opening inventory, working capital.</td></tr>
                  <tr><td>Financial projections</td><td>Income statements, balance sheets and cash flow statements for five years, monthly or quarterly in year one.</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The SBA says its traditional format is the one lenders and investors commonly request. Its lean startup format fits on one page, using items such as value proposition, customer segments, cost structure and revenue streams, but the SBA warns some lenders and investors may ask for more.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Numbers Does a Restaurant Business Plan Need?</h2>
            <p>
              The financial section is where most restaurant plans get read closely. The SBA says lenders and investors compare your expected costs to your projected revenue to judge whether the business can make money. Build these five pieces:
            </p>
            <ul>
              <li><strong>Startup costs.</strong> Split one-time costs (build-out, equipment, licenses, deposits) from monthly costs (salaries, rent, utilities). The SBA suggests budgeting at least one year of monthly expenses, and says five years is ideal. Our guides to the <Link to="/cost-to-open-a-bar">cost to open a bar</Link> and the <Link to="/cost-to-open-a-coffee-shop">cost to open a coffee shop</Link> list typical line items.</li>
              <li><strong>Sales forecast.</strong> Covers per day times average check times days open. Show a slow, expected and strong case.</li>
              <li><strong>Food cost.</strong> Cost your menu dish by dish. UHY says restaurant food costs often fall between 28% and 35% of sales. The <Link to="/food-cost-calculator">food cost calculator</Link> does the plate math.</li>
              <li><strong>Labor cost.</strong> Build a staffing schedule and price it with payroll taxes. UHY puts labor at 25% to 35% of sales, and 7shifts puts typical prime cost, food plus labor, at 55% to 65%.</li>
              <li><strong>Break-even.</strong> How many checks you need each month before you make money, shown below.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>How Do You Calculate Break-Even for a Restaurant Plan?</h2>
            <p>
              The SBA's break-even formula is fixed costs divided by price minus variable costs. For a restaurant, use the average check as the price and the food, packaging and card fees on that check as the variable cost. The SBA also suggests adding about 10% for costs you cannot predict. Here is a made-up example:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Step</th>
                    <th>Math</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Monthly fixed costs</td><td>Rent, salaried labor, insurance, loan payment</td><td>$30,000</td></tr>
                  <tr><td>Left from each check</td><td>$25.00 average check - $7.50 variable cost</td><td>$17.50</td></tr>
                  <tr><td>Break-even checks</td><td>$30,000 / $17.50</td><td>1,715 a month</td></tr>
                  <tr><td>With a 10% cushion</td><td>$33,000 / $17.50</td><td>1,886 a month</td></tr>
                  <tr><td>Per day, 30 days open</td><td>1,886 / 30</td><td>About 63 checks</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              If your sales forecast sits well above 63 checks a day in the slow case, the plan holds up. If it only clears break-even in the strong case, a lender will notice.
            </p>
          </section>

          <section className="prose-block">
            <h2>Restaurant Business Plan Template</h2>
            <p>
              Copy this outline into a document. It follows the SBA's traditional sections.
            </p>
            <ol>
              <li><strong>Executive summary:</strong> one page. Concept, address, opening date, owners, total project cost, amount requested, owner cash going in.</li>
              <li><strong>Company description:</strong> concept and service style, seats, hours, legal entity, what makes it different.</li>
              <li><strong>Market analysis:</strong> trade area, who eats there and when, five nearest competitors with price points.</li>
              <li><strong>Organization and management:</strong> owners and key hires with resumes, org chart, ownership percentages.</li>
              <li><strong>Menu and pricing:</strong> sample menu, plate cost and food cost percentage for top items, beverage program.</li>
              <li><strong>Marketing and sales:</strong> pre-opening and first 90 days, ongoing channels, budget.</li>
              <li><strong>Funding request:</strong> sources and uses table (build-out, equipment, licenses, deposits, opening inventory, working capital), amount and type of financing wanted.</li>
              <li><strong>Financial projections:</strong> startup budget, five-year income statement, balance sheet and cash flow (monthly for year one), break-even, assumptions page.</li>
              <li><strong>Appendix:</strong> lease or letter of intent, contractor and equipment quotes, license list, owner resumes, credit and personal financial statements if a lender asks.</li>
            </ol>
          </section>

          <section className="prose-block">
            <h2>What Does a Sample Executive Summary Look Like?</h2>
            <p>
              This is a made-up example to show the shape, not a real restaurant:
            </p>
            <blockquote aria-label="Sample executive summary">
              <p>
                Corner Table is a 60-seat neighborhood restaurant opening in a former cafe space on a busy retail street. Two owners bring a combined 18 years of kitchen and front-of-house management. The menu is a dozen scratch-made dinner plates with a beer and wine list, priced for a $25 average check. Total project cost is $410,000. The owners are putting in $110,000 and request $300,000 to fund the build-out, kitchen equipment, opening inventory and three months of working capital. The plan projects break-even at about 63 checks a day.
              </p>
            </blockquote>
          </section>

          <section className="prose-block">
            <h2>What Do Lenders Look for in a Restaurant Business Plan?</h2>
            <p>
              The SBA says your financial projections should show that the business will be stable and profitable, and that investors want to feel confident they will see a return. Its startup cost guide also notes that poor credit history is one of the main reasons small business loan applications are declined, and that an SBA-guaranteed loan can help when a regular bank loan is hard to get because the guarantee reduces the bank's risk. Read <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link> and <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link>, and run your requested amount through the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link> so the loan payment in your projections is real.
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
              <li><a href="https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan" target="_blank" rel="noopener noreferrer">U.S. Small Business Administration, "Write your business plan"</a>: traditional plan sections, lean startup format, lenders and investors request traditional plans, five-year funding request and projections, monthly or quarterly year one, income statement, balance sheet and cash flow</li>
              <li><a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs" target="_blank" rel="noopener noreferrer">U.S. Small Business Administration, "Calculate your startup costs"</a>: one-time vs monthly expenses, budget at least one year of monthly expenses, break-even formula and 10% cushion, lenders compare costs to revenue, poor credit as a main decline reason, SBA guarantee reduces bank risk</li>
              <li><a href="https://uhy-us.com/insights/news/2026/december/are-your-restaurant-s-food-and-labor-costs-on-track" target="_blank" rel="noopener noreferrer">UHY, "Are Your Restaurant's Food and Labor Costs on Track?"</a> (December 21, 2026): food 28% to 35%, labor 25% to 35% of sales</li>
              <li><a href="https://7shifts.com/blog/restaurant-prime-cost-guide/" target="_blank" rel="noopener noreferrer">7shifts, restaurant prime cost guide</a> (January 6, 2026): prime cost typically 55% to 65% of sales</li>
              <li>All sources checked December 27, 2026. The section notes, template, sample executive summary and break-even example are our own and use made-up numbers.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Start with the numbers: startup budget, menu costing and a slow-case sales forecast. Then write the sections around them, and the executive summary last. When the plan is ready, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
