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

const PATH = '/prime-cost';
const H1 = 'What Is Prime Cost? Restaurant Prime Cost Formula and Calculator';

/**
 * Definition, formula, components and benchmarks come from 7shifts (Jan. 6, 2026),
 * Restaurant365 (prime cost equation article), UHY (Dec. 21, 2026), Penn State
 * "Introduction to Food Production and Service" Ch. 13 (labor cost components, 70%-80%
 * combined target) and AccountingCoach (cost accounting definition). The calculator runs
 * in the browser: no network calls, nothing stored. All sources fetched 2026-12-27.
 */
const faqItems = [
  {
    q: 'What is prime cost in a restaurant?',
    a: 'Prime cost is your cost of goods sold plus your total labor cost. Cost of goods sold is the food and beverage you used, and labor includes wages, salaries, payroll taxes and benefits. It is usually shown as a percentage of total sales.',
  },
  {
    q: 'What is the prime cost formula?',
    a: 'Prime cost = cost of goods sold + total labor cost. Prime cost percentage = prime cost divided by total sales, times 100. For example, $13,000 of COGS plus $12,000 of labor is $25,000, which is 62.5% of $40,000 in sales.',
  },
  {
    q: 'What is a good prime cost percentage?',
    a: '7shifts says prime cost typically falls between 55% and 65% of total sales, with quick service at 55% to 60% and full service at 60% to 65%. Restaurant365 says most full-service restaurants target below 65%. Your own target depends on your rent and other fixed costs.',
  },
  {
    q: 'Does prime cost include payroll taxes and benefits?',
    a: 'Yes. 7shifts and Restaurant365 both count payroll taxes and employer-paid benefits in labor, along with hourly wages and salaried manager pay. Penn State\'s labor cost chapter also lists employer Social Security, Medicare and unemployment taxes, group insurance, paid leave and retirement benefits as labor costs.',
  },
  {
    q: 'What does prime cost mean in accounting?',
    a: 'In cost accounting, the prime cost of a manufactured product is its direct materials plus direct labor, according to AccountingCoach. Manufacturing overhead is not part of it. The restaurant version follows the same idea, with food and beverage as the materials.',
  },
  {
    q: 'How often should I calculate prime cost?',
    a: 'There is no fixed rule. Food and labor can both change quickly, so a weekly or per-pay-period check catches drift sooner than a monthly one. You need an inventory count to get an accurate COGS, so the timing usually follows your count schedule. The calculator on this page works for any period as long as every number covers the same dates.',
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

const num = (v: string) => {
  const n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
};
const usd = (n: number) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
const pct = (n: number) => `${n.toFixed(1)}%`;

export function PrimeCostPage() {
  const meta = getMeta(PATH)!;

  const [food, setFood] = useState('11,000');
  const [bev, setBev] = useState('2,000');
  const [wages, setWages] = useState('10,000');
  const [taxes, setTaxes] = useState('2,000');
  const [sales, setSales] = useState('40,000');

  const cogs = num(food) + num(bev);
  const labor = num(wages) + num(taxes);
  const prime = cogs + labor;
  const salesN = num(sales);
  const primePct = salesN > 0 ? (prime / salesN) * 100 : 0;
  const left = salesN - prime;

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
          { name: 'Restaurant Cash Flow Guide', path: '/restaurant-cash-flow-guide' },
          { name: 'Prime Cost', path: PATH },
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
            Prime cost is the number many restaurant owners watch first, because it rolls your two biggest costs into one. Here is what goes into it, how to calculate it, and what range to aim for.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> Prime cost is a restaurant's cost of goods sold (food and beverage) plus its total labor cost, including payroll taxes and benefits. Prime cost percentage is prime cost divided by total sales. Example: $13,000 of COGS plus $12,000 of labor is $25,000, or 62.5% of $40,000 in sales. 7shifts puts typical prime cost at 55% to 65% of sales, and Restaurant365 says most full-service restaurants target below 65%.
            </p>
          </div>
          <p>
            Payroll and food bills eating your cash? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block" aria-labelledby="prime-calc">
            <h2 id="prime-calc">Prime Cost Calculator</h2>
            <p>
              Use the same period for every number, such as last week or last month. Results update as you type. Nothing is sent anywhere or saved.
            </p>
            <div className="occ-card">
              <form className="occ-grid" onSubmit={(e) => e.preventDefault()}>
                <div className="occ-field">
                  <label htmlFor="pc-food">Food cost of goods sold ($)</label>
                  <input id="pc-food" inputMode="decimal" value={food} onChange={(e) => setFood(e.target.value)} />
                  <small>Beginning inventory + purchases - ending inventory.</small>
                </div>
                <div className="occ-field">
                  <label htmlFor="pc-bev">Beverage cost of goods sold ($)</label>
                  <input id="pc-bev" inputMode="decimal" value={bev} onChange={(e) => setBev(e.target.value)} />
                  <small>Same method for drinks.</small>
                </div>
                <div className="occ-field">
                  <label htmlFor="pc-wages">Wages and salaries ($)</label>
                  <input id="pc-wages" inputMode="decimal" value={wages} onChange={(e) => setWages(e.target.value)} />
                  <small>Hourly, overtime and salaried managers.</small>
                </div>
                <div className="occ-field">
                  <label htmlFor="pc-taxes">Payroll taxes and benefits ($)</label>
                  <input id="pc-taxes" inputMode="decimal" value={taxes} onChange={(e) => setTaxes(e.target.value)} />
                  <small>Employer taxes, workers' comp, insurance.</small>
                </div>
                <div className="occ-field occ-field-full">
                  <label htmlFor="pc-sales">Total sales ($)</label>
                  <input id="pc-sales" inputMode="decimal" value={sales} onChange={(e) => setSales(e.target.value)} />
                  <small>Food and beverage sales for the same period, before tax.</small>
                </div>
              </form>
              <div className="occ-results" aria-live="polite">
                <div className="occ-headline">
                  <div className="occ-ratio">{salesN > 0 ? pct(primePct) : '--'}</div>
                  <div className="occ-ratio-l">Prime cost percentage</div>
                </div>
                <p className="occ-verdict">
                  {salesN > 0
                    ? left >= 0
                      ? `After prime cost, ${usd(left)} of sales is left to cover rent, utilities, insurance, other costs and profit.`
                      : `Prime cost is ${usd(-left)} more than sales. Nothing is left for rent or anything else.`
                    : 'Enter total sales for the period to see your prime cost percentage.'}
                </p>
                <div className="occ-rows">
                  <div className="occ-row"><span>Cost of goods sold</span><span>{usd(cogs)}{salesN > 0 ? ` (${pct((cogs / salesN) * 100)})` : ''}</span></div>
                  <div className="occ-row"><span>Total labor</span><span>{usd(labor)}{salesN > 0 ? ` (${pct((labor / salesN) * 100)})` : ''}</span></div>
                  <div className="occ-row"><span>Prime cost</span><span>{usd(prime)}</span></div>
                </div>
              </div>
            </div>
          </section>

          <section className="prose-block">
            <h2>What Goes Into Prime Cost?</h2>
            <p>
              Prime cost has two parts. Count each one the same way every period so the trend means something.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Part</th>
                    <th>What it includes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Cost of goods sold</td>
                    <td>Food and beverage used, figured as beginning inventory plus purchases minus ending inventory. 7shifts also counts paper goods and supplies used to make what you sell.</td>
                  </tr>
                  <tr>
                    <td>Total labor</td>
                    <td>Hourly wages, overtime, salaried manager pay, payroll taxes, workers' comp and employer-paid benefits.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Penn State's labor cost chapter gives a longer list of what counts as labor: employer Social Security and Medicare taxes, unemployment taxes, group health and dental insurance, vacation and sick leave, retirement benefits, uniforms, employee meals and training. Sources differ on whether paper goods belong in COGS, so pick one rule and keep it.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do You Calculate Prime Cost?</h2>
            <p>
              Restaurant365 gives the formula in two steps: prime cost = cost of goods sold + total labor cost, then prime cost percentage = prime cost divided by total sales, times 100. Here are the calculator's default numbers:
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
                  <tr><td>Cost of goods sold</td><td>$11,000 food + $2,000 beverage</td><td>$13,000</td></tr>
                  <tr><td>Total labor</td><td>$10,000 wages + $2,000 taxes and benefits</td><td>$12,000</td></tr>
                  <tr><td>Prime cost</td><td>$13,000 + $12,000</td><td>$25,000</td></tr>
                  <tr><td>Prime cost percentage</td><td>$25,000 / $40,000</td><td>62.5%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              To get COGS you need real inventory counts. Our <Link to="/food-cost-calculator">food cost calculator</Link> walks through the count math for food.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Is a Good Prime Cost Percentage?</h2>
            <p>
              7shifts gives these typical ranges by restaurant type:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Restaurant type</th>
                    <th>Typical prime cost (7shifts)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Quick service</td><td>55% to 60%</td></tr>
                  <tr><td>Fast casual</td><td>58% to 63%</td></tr>
                  <tr><td>Full service</td><td>60% to 65%</td></tr>
                  <tr><td>Fine dining</td><td>Sometimes above 65%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Restaurant365 says most full-service restaurants target a prime cost below 65% of sales, with quick service and fast casual often closer to 60% or below. Accounting firm UHY puts food costs at 28% to 35% of sales and labor at 25% to 35%, which adds up to roughly 53% to 70% if both sit in those ranges. Penn State's textbook notes that some companies use 70% to 80% as a target for food and labor combined. These are rules of thumb, not law. A place with cheap rent can run a higher prime cost than one paying a premium lease.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does Prime Cost Mean in Accounting?</h2>
            <p>
              Outside restaurants, prime cost is a cost accounting term. AccountingCoach defines the prime cost of a manufactured product as direct materials plus direct labor, and says manufacturing overhead is not part of it. A restaurant's version swaps in food and beverage for materials and kitchen and dining room staff for direct labor. Restaurants usually count all labor, including managers.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Does Prime Cost Matter for Cash Flow?</h2>
            <p>
              UHY points out that whatever is left after food and labor has to cover rent, insurance, utilities and other overhead. In the example above, a 62.5% prime cost leaves $15,000 of every $40,000 in sales for everything else. Each point of prime cost on $40,000 a month is $400. If payroll lands before sales come in, see <Link to="/restaurant-payroll-funding">restaurant payroll funding</Link> and <Link to="/restaurant-working-capital">restaurant working capital</Link>. The <Link to="/restaurant-cash-flow-guide">restaurant cash flow guide</Link> covers the rest.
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
              <li><a href="https://7shifts.com/blog/restaurant-prime-cost-guide/" target="_blank" rel="noopener noreferrer">7shifts, restaurant prime cost guide</a> (January 6, 2026): definition, labor and COGS components, 55% to 65% typical range and ranges by restaurant type</li>
              <li><a href="https://www.restaurant365.com/blog/how-to-find-prime-cost-prime-cost-equation-explained/" target="_blank" rel="noopener noreferrer">Restaurant365, "How to Find Prime Cost"</a> (undated): prime cost and prime cost percentage formulas, labor components, COGS method, full-service target below 65%</li>
              <li><a href="https://uhy-us.com/insights/news/2026/december/are-your-restaurant-s-food-and-labor-costs-on-track" target="_blank" rel="noopener noreferrer">UHY, "Are Your Restaurant's Food and Labor Costs on Track?"</a> (December 21, 2026): food 28% to 35%, labor 25% to 35%, what is left covers rent, insurance and utilities</li>
              <li><a href="https://psu.pb.unizin.org/hmd329/chapter/ch13/" target="_blank" rel="noopener noreferrer">Penn State, Introduction to Food Production and Service, Chapter 13: Managing Labor Costs</a>: labor cost components, 70% to 80% combined food and labor target used by some companies</li>
              <li><a href="https://www.accountingcoach.com/blog/what-is-prime-cost" target="_blank" rel="noopener noreferrer">AccountingCoach, "What is prime cost?"</a>: cost accounting definition (direct materials plus direct labor, excludes overhead)</li>
              <li>All sources checked December 27, 2026. The calculator defaults, the 62.5% example, the 53% to 70% sum and the $400 example are our own arithmetic.</li>
            </ul>
            <p>
              This calculator gives estimates for planning only. It is not accounting or tax advice.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Run the calculator with last month's numbers, then again each week for a month to see the trend. If your prime cost is in range but cash is still short, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
