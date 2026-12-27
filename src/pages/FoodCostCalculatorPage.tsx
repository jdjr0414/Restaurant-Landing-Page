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

const PATH = '/food-cost-calculator';
const H1 = 'Food Cost Calculator: Food Cost Percentage and Plate Cost';

/**
 * Formulas come from Penn State's "Introduction to Food Production and Service," Chapter 12
 * (cost of goods consumed and sold, employee meals, transfers, food cost percentage, portion
 * cost / menu price) and the Escoffier food cost percentage guide (inventory method, per-item
 * method, worked pizzeria example). Benchmarks come from UHY (Dec. 21, 2026) and MarginEdge
 * (July 13, 2026). The calculator runs entirely in the browser: no network calls, nothing stored.
 * All sources fetched 2026-12-27.
 */
const faqItems = [
  {
    q: 'How do you calculate food cost percentage?',
    a: 'Divide the cost of food sold by food sales for the same period, then multiply by 100. Cost of food sold is beginning inventory plus purchases minus ending inventory. For example, $8,000 + $12,000 - $7,000 = $13,000 of food used, and $13,000 divided by $40,000 in food sales is 32.5%.',
  },
  {
    q: 'What is a good food cost percentage for a restaurant?',
    a: 'Restaurant food costs often fall between 28% and 35% of sales, according to accounting firm UHY. MarginEdge reported that food averaged about 28% of total sales in May 2026 in its data. The right target depends on your concept, menu and prices.',
  },
  {
    q: 'How do you calculate the food cost of one menu item?',
    a: 'Add up the cost of every ingredient in one portion to get the plate cost, then divide by the menu price and multiply by 100. Escoffier\'s example is a pizza that costs $6 to make and sells for $24, a 25% food cost.',
  },
  {
    q: 'How do you price a menu item from a target food cost?',
    a: 'Divide the plate cost by your target food cost percentage written as a decimal. A dish with a $4.20 plate cost and a 30% target should sell for $4.20 divided by 0.30, or $14.00. The plate cost calculator above does this for you.',
  },
  {
    q: 'Should employee meals count in food cost?',
    a: 'Penn State\'s food and beverage cost chapter subtracts employee meals from the cost of goods sold, because that food was used but not sold to guests. Many operations then charge it to another account. Enter employee meals and comps in the calculator to see your cost of food sold without them.',
  },
  {
    q: 'Why does ending inventory change food cost so much?',
    a: 'Ending inventory is subtracted from the cost of food used, so a higher count lowers your food cost percentage. Penn State warns that this creates a temptation to overstate inventory, called inventory padding. Count carefully and price items consistently every period.',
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
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (n: number) => `${n.toFixed(1)}%`;

const INGREDIENT_DEFAULTS = ['2.10', '0.45', '0.95', '0.70', ''];

export function FoodCostCalculatorPage() {
  const meta = getMeta(PATH)!;

  // Period food cost calculator
  const [beginInv, setBeginInv] = useState('8,000');
  const [purchases, setPurchases] = useState('12,000');
  const [endInv, setEndInv] = useState('7,000');
  const [meals, setMeals] = useState('0');
  const [sales, setSales] = useState('40,000');
  const [target, setTarget] = useState('30');

  const used = num(beginInv) + num(purchases) - num(endInv);
  const cogs = used - num(meals);
  const salesN = num(sales);
  const targetN = num(target);
  const foodPct = salesN > 0 ? (cogs / salesN) * 100 : 0;
  const targetCost = salesN * (targetN / 100);
  const gap = cogs - targetCost;

  // Plate cost calculator
  const [ingredients, setIngredients] = useState<string[]>(INGREDIENT_DEFAULTS);
  const [price, setPrice] = useState('16.00');
  const [plateTarget, setPlateTarget] = useState('30');
  const plateCost = ingredients.reduce((sum, v) => sum + num(v), 0);
  const priceN = num(price);
  const platePct = priceN > 0 ? (plateCost / priceN) * 100 : 0;
  const plateTargetN = num(plateTarget);
  const suggested = plateTargetN > 0 ? plateCost / (plateTargetN / 100) : 0;

  const setIngredient = (i: number, v: string) =>
    setIngredients((prev) => prev.map((x, j) => (j === i ? v : x)));

  const periodNote =
    salesN <= 0
      ? 'Enter your food sales for the period to see your food cost percentage.'
      : cogs < 0
        ? 'Ending inventory plus employee meals is larger than what you started with and bought. Check your counts.'
        : targetN > 0 && gap > 0
          ? `Your food cost is ${usd(gap)} above what a ${pct(targetN)} target allows on these sales.`
          : targetN > 0
            ? `Your food cost is ${usd(-gap)} under what a ${pct(targetN)} target allows on these sales.`
            : `Your food cost is ${pct(foodPct)} of food sales.`;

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
          { name: 'Food Cost Calculator', path: PATH },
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
            Two calculators on one page: one for your food cost percentage over a week or month, and one for the plate cost and price of a single dish. Both run in your browser. Nothing you type is sent anywhere or saved.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> Food cost percentage is the cost of food sold divided by food sales, times 100. Cost of food sold is beginning inventory plus purchases minus ending inventory. Example: $8,000 + $12,000 - $7,000 = $13,000 of food used; on $40,000 of food sales that is 32.5%. For one dish, divide the plate cost by the menu price. UHY says restaurant food costs often fall between 28% and 35% of sales.
            </p>
          </div>
          <p>
            Food bills landing before sales catch up? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block" aria-labelledby="period-calc">
            <h2 id="period-calc">Food Cost Percentage Calculator</h2>
            <p>
              Use the same period for every number: last week or last month. Results update as you type.
            </p>
            <div className="occ-card">
              <form className="occ-grid" onSubmit={(e) => e.preventDefault()}>
                <div className="occ-field">
                  <label htmlFor="fc-begin">Beginning inventory ($)</label>
                  <input id="fc-begin" inputMode="decimal" value={beginInv} onChange={(e) => setBeginInv(e.target.value)} />
                  <small>Food on hand at the start of the period.</small>
                </div>
                <div className="occ-field">
                  <label htmlFor="fc-purch">Food purchases ($)</label>
                  <input id="fc-purch" inputMode="decimal" value={purchases} onChange={(e) => setPurchases(e.target.value)} />
                  <small>Everything received during the period.</small>
                </div>
                <div className="occ-field">
                  <label htmlFor="fc-end">Ending inventory ($)</label>
                  <input id="fc-end" inputMode="decimal" value={endInv} onChange={(e) => setEndInv(e.target.value)} />
                  <small>Food on hand at the end of the period.</small>
                </div>
                <div className="occ-field">
                  <label htmlFor="fc-meals">Employee meals and comps ($, optional)</label>
                  <input id="fc-meals" inputMode="decimal" value={meals} onChange={(e) => setMeals(e.target.value)} />
                  <small>Food used but not sold to guests.</small>
                </div>
                <div className="occ-field">
                  <label htmlFor="fc-sales">Food sales ($)</label>
                  <input id="fc-sales" inputMode="decimal" value={sales} onChange={(e) => setSales(e.target.value)} />
                  <small>Food only, same period, before tax.</small>
                </div>
                <div className="occ-field">
                  <label htmlFor="fc-target">Target food cost (%)</label>
                  <input id="fc-target" inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} />
                  <small>Optional. Your own goal for this concept.</small>
                </div>
              </form>
              <div className="occ-results" aria-live="polite">
                <div className="occ-headline">
                  <div className="occ-ratio">{salesN > 0 && cogs >= 0 ? pct(foodPct) : '--'}</div>
                  <div className="occ-ratio-l">Food cost percentage</div>
                </div>
                <p className="occ-verdict">{periodNote}</p>
                <div className="occ-rows">
                  <div className="occ-row"><span>Food used (begin + purchases - end)</span><span>{usd(used)}</span></div>
                  <div className="occ-row"><span>Cost of food sold</span><span>{usd(cogs)}</span></div>
                  <div className="occ-row"><span>Food sales minus food cost</span><span>{usd(salesN - cogs)}</span></div>
                  <div className="occ-row"><span>Food cost at your target</span><span>{usd(targetCost)}</span></div>
                </div>
              </div>
            </div>
          </section>

          <section className="prose-block" aria-labelledby="plate-calc">
            <h2 id="plate-calc">Plate Cost and Menu Price Calculator</h2>
            <p>
              Enter the cost of each ingredient in one portion, as served. Leave unused lines blank.
            </p>
            <div className="occ-card">
              <form className="occ-grid" onSubmit={(e) => e.preventDefault()}>
                {ingredients.map((v, i) => (
                  <div className="occ-field" key={i}>
                    <label htmlFor={`pc-ing-${i}`}>Ingredient {i + 1} cost ($)</label>
                    <input id={`pc-ing-${i}`} inputMode="decimal" value={v} onChange={(e) => setIngredient(i, e.target.value)} />
                  </div>
                ))}
                <div className="occ-field">
                  <label htmlFor="pc-price">Menu price ($)</label>
                  <input id="pc-price" inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
                </div>
                <div className="occ-field">
                  <label htmlFor="pc-target">Target food cost (%)</label>
                  <input id="pc-target" inputMode="decimal" value={plateTarget} onChange={(e) => setPlateTarget(e.target.value)} />
                </div>
              </form>
              <div className="occ-results" aria-live="polite">
                <div className="occ-headline">
                  <div className="occ-ratio">{usd(plateCost)}</div>
                  <div className="occ-ratio-l">Plate cost</div>
                </div>
                <div className="occ-rows">
                  <div className="occ-row"><span>Food cost at your menu price</span><span>{priceN > 0 ? pct(platePct) : '--'}</span></div>
                  <div className="occ-row"><span>Price for your target</span><span>{plateTargetN > 0 ? usd(suggested) : '--'}</span></div>
                  <div className="occ-row"><span>Gross profit per plate</span><span>{usd(priceN - plateCost)}</span></div>
                </div>
              </div>
            </div>
          </section>

          <section className="prose-block">
            <h2>How Do You Calculate Food Cost Percentage?</h2>
            <p>
              Penn State's food and beverage cost chapter starts with the food you used, then removes anything that was not sold:
            </p>
            <ul>
              <li><strong>Cost of goods consumed</strong> = beginning inventory + purchases - ending inventory.</li>
              <li><strong>Cost of goods sold</strong> = cost of goods consumed + transfers in - transfers out - employee meals.</li>
              <li><strong>Food cost percentage</strong> = cost of food sold divided by food sales.</li>
            </ul>
            <p>
              Ending inventory for one period becomes the beginning inventory for the next, so the November 30 count is also your December 1 starting number. Transfers matter if you move product between locations or between the kitchen and the bar: wine used in a sauce moves from beverage cost to food cost, and lemons used in cocktails move the other way. The calculator above covers employee meals and comps. Adjust purchases for transfers before you enter them.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Is a Good Food Cost Percentage?</h2>
            <p>
              There is no single right number, but these published benchmarks give a starting range:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Source</th>
                    <th>Figure</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>UHY (December 2026)</td>
                    <td>Food costs often 28% to 35% of sales</td>
                  </tr>
                  <tr>
                    <td>MarginEdge data (May 2026)</td>
                    <td>Food about 28% of total sales</td>
                  </tr>
                  <tr>
                    <td>MarginEdge data (May 2026)</td>
                    <td>Wine about 28%, beer about 21%, liquor about 14%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              UHY says the right target depends on your restaurant type and menu, and puts labor costs often at 25% to 35% of sales. A concept with a higher food cost can still work if labor or rent is lower. MarginEdge does not say how many restaurants are in its data, so treat it as one data point. The best benchmark is your own number tracked every week or month.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do You Calculate Plate Cost and Set a Menu Price?</h2>
            <p>
              Plate cost is the total cost of every ingredient in one serving. Divide it by the menu price to get that item's food cost percentage. To price from a target, divide the plate cost by the target as a decimal. Here is the default dish in the calculator:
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
                  <tr>
                    <td>Plate cost</td>
                    <td>$2.10 + $0.45 + $0.95 + $0.70</td>
                    <td>$4.20</td>
                  </tr>
                  <tr>
                    <td>Food cost at $16.00</td>
                    <td>$4.20 / $16.00</td>
                    <td>26.3%</td>
                  </tr>
                  <tr>
                    <td>Price for a 30% target</td>
                    <td>$4.20 / 0.30</td>
                    <td>$14.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Escoffier uses the same method with a pizzeria: $2,000 of starting inventory plus $2,000 of purchases minus $1,000 left over is $3,000 used, or 30% of $10,000 in sales. Its pepperoni pizza costs $6 to make and sells for $24, a 25% food cost. Our guide to <Link to="/restaurant-cash-flow-guide">restaurant cash flow</Link> covers what to do when food costs squeeze cash.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Does Food Cost Matter for Cash Flow?</h2>
            <p>
              Penn State notes that food and beverage costs together are one of the largest expense categories in a foodservice operation. A two-point jump in food cost on $40,000 of monthly food sales is $800 a month. If supplier bills are stacking up, see <Link to="/restaurant-inventory-financing-fast">restaurant inventory financing</Link> and <Link to="/restaurant-working-capital">restaurant working capital</Link>. To check rent against sales, try the <Link to="/restaurant-occupancy-cost-calculator">restaurant occupancy cost calculator</Link>.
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
              <li><a href="https://psu.pb.unizin.org/hmd329/chapter/ch12/" target="_blank" rel="noopener noreferrer">Penn State, Introduction to Food Production and Service, Chapter 12: Analyzing and Managing Food and Beverage Expense</a>: cost of goods consumed and sold, transfers, employee meals, food cost percentage, portion cost / menu price, inventory padding</li>
              <li><a href="https://www.escoffier.edu/blog/culinary-pastry-careers/how-to-calculate-food-cost-percentage" target="_blank" rel="noopener noreferrer">Auguste Escoffier School of Culinary Arts, "How to Calculate Food Cost Percentage"</a> (modified March 3, 2026): inventory and per-item formulas, pizzeria example</li>
              <li><a href="https://uhy-us.com/insights/news/2026/december/are-your-restaurant-s-food-and-labor-costs-on-track" target="_blank" rel="noopener noreferrer">UHY, "Are Your Restaurant's Food and Labor Costs on Track?"</a> (December 21, 2026): food costs often 28% to 35%, labor often 25% to 35%</li>
              <li><a href="https://www.marginedge.com/blog/average-food-costs-for-restaurants-insights-from-industry-data" target="_blank" rel="noopener noreferrer">MarginEdge, "Average food costs for restaurants: insights from industry data"</a> (July 13, 2026): food about 28% of sales in May 2026; wine, beer and liquor averages</li>
              <li>All sources checked December 27, 2026. The calculator defaults, the plate example and the $800 example are our own arithmetic.</li>
            </ul>
            <p>
              This calculator gives estimates for planning only. It is not accounting or tax advice.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Run the period calculator every week or month with real counts, and cost your top-selling dishes with the plate calculator. If your food cost is fine but supplier bills still land before sales come in, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
