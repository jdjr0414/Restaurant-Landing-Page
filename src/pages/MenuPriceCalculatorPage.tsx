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

const PATH = '/menu-price-calculator';
const H1 = 'Menu Price Calculator: How to Price a Menu Item';

/**
 * Pricing methods come from Penn State's "Introduction to Food Production and Service,"
 * Chapter 8, Menu and Recipe Pricing (food cost percentage = portion cost / selling price,
 * cost mark-up = selling price / portion cost = 1 / food cost %, target food cost from
 * sales minus labor, overhead and profit, contribution margin, prices ending in 5 or 9).
 * The food cost benchmark comes from UHY (Dec. 21, 2026). The calculator runs entirely in
 * the browser: no network calls, nothing stored. All sources fetched 2026-12-27.
 */
const faqItems = [
  {
    q: 'How do you calculate the price of a menu item?',
    a: 'Add up the cost of every ingredient in one portion to get the plate cost, then divide it by your target food cost percentage written as a decimal. A dish with a $4.80 plate cost and a 30% target sells for $4.80 divided by 0.30, or $16.00. Then round to a menu-friendly price and check the food cost at that price.',
  },
  {
    q: 'What is the markup method for menu pricing?',
    a: 'The markup method multiplies the plate cost by a factor. The factor is 1 divided by your target food cost, so a 30% target gives a markup of about 3.33 and a 25% target gives 4. A $4.80 plate cost times 3.33 is about $16.00, the same answer as dividing by 0.30.',
  },
  {
    q: 'What food cost percentage should I price my menu for?',
    a: 'Accounting firm UHY says restaurant food costs often fall in the 28% to 35% range. You can also work out your own target: subtract your labor, other costs and profit goal from 100%. The second calculator on this page does that math.',
  },
  {
    q: 'Is a low food cost percentage always better?',
    a: 'No. Penn State\'s menu pricing chapter shows a chicken dish at a 27% food cost that earns $12.00 per plate and a steak at 38% that earns $15.00. Guests pay you in dollars, so check the gross profit per plate, not only the percentage.',
  },
  {
    q: 'Should menu prices end in 9 or 5?',
    a: 'Penn State notes that many restaurants use prices that end in 5 or 9, such as $5.95 or $4.99. The calculator shows your price rounded up to end in .95 and .99 so you can see the food cost at each one. Rounding up only lowers your food cost percentage.',
  },
  {
    q: 'How is this different from a food cost calculator?',
    a: 'A food cost calculator starts with a price and tells you the food cost percentage. A menu price calculator starts with a plate cost and a target and tells you what to charge. Our food cost calculator also measures your food cost for a whole week or month from inventory counts.',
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

// MENU-PRICE-MATH-START
export const num = (v: string) => {
  const n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
};
/** Price that hits a target food cost: plate cost / (target / 100). */
export const priceForTarget = (plateCost: number, targetPct: number) =>
  targetPct > 0 ? plateCost / (targetPct / 100) : 0;
/** Markup factor for a target food cost: 100 / target. */
export const markupForTarget = (targetPct: number) => (targetPct > 0 ? 100 / targetPct : 0);
/** Food cost percentage at a given price. */
export const foodCostPct = (plateCost: number, price: number) => (price > 0 ? (plateCost / price) * 100 : 0);
/** Round a price UP to the next price ending in the given cents (95 or 99). */
export const roundUpToEnding = (price: number, endingCents: number) => {
  if (price <= 0) return 0;
  const cents = Math.round(price * 100);
  let candidate = Math.floor(cents / 100) * 100 + endingCents;
  if (candidate < cents) candidate += 100;
  return candidate / 100;
};
/** Target food cost left after labor, other costs and profit (all % of sales). */
export const targetFromBudget = (laborPct: number, otherPct: number, profitPct: number) =>
  100 - laborPct - otherPct - profitPct;
// MENU-PRICE-MATH-END

const usd = (n: number) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (n: number) => `${n.toFixed(1)}%`;

export function MenuPriceCalculatorPage() {
  const meta = getMeta(PATH)!;

  // Calculator 1: price one dish
  const [plate, setPlate] = useState('4.80');
  const [target, setTarget] = useState('30');
  const [profit, setProfit] = useState('11.00');

  const plateN = num(plate);
  const targetN = num(target);
  const profitN = num(profit);
  const price = priceForTarget(plateN, targetN);
  const markup = markupForTarget(targetN);
  const price95 = roundUpToEnding(price, 95);
  const price99 = roundUpToEnding(price, 99);
  const priceDollar = plateN + profitN;
  const valid = plateN > 0 && targetN > 0 && targetN < 100;

  // Calculator 2: target food cost from your budget
  const [labor, setLabor] = useState('30');
  const [other, setOther] = useState('30');
  const [profitPct, setProfitPct] = useState('10');
  const budgetTarget = targetFromBudget(num(labor), num(other), num(profitPct));
  const budgetMarkup = markupForTarget(budgetTarget);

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
          { name: 'Menu Price Calculator', path: PATH },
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
            Enter what one plate costs you and the food cost you want to run. The calculator gives you a price three ways and rounds it to a menu-friendly number. It runs in your browser. Nothing you type is sent anywhere or saved.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> To price a menu item, divide its plate cost by your target food cost percentage as a decimal. A dish that costs $4.80 to make, priced for a 30% food cost, sells for $16.00 ($4.80 / 0.30). The markup method gives the same answer: multiply the plate cost by 1 divided by the target, about 3.33 for 30%. UHY says restaurant food costs often run 28% to 35% of sales. Round up, then check the dollars each plate earns.
            </p>
          </div>
          <p>
            Rising food bills squeezing your margins? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block" aria-labelledby="price-calc">
            <h2 id="price-calc">Menu Price Calculator</h2>
            <p>
              Plate cost is the cost of every ingredient in one portion, as served. Results update as you type.
            </p>
            <div className="occ-card">
              <form className="occ-grid" onSubmit={(e) => e.preventDefault()}>
                <div className="occ-field">
                  <label htmlFor="mp-plate">Plate cost ($)</label>
                  <input id="mp-plate" inputMode="decimal" value={plate} onChange={(e) => setPlate(e.target.value)} />
                  <small>Total ingredient cost for one serving.</small>
                </div>
                <div className="occ-field">
                  <label htmlFor="mp-target">Target food cost (%)</label>
                  <input id="mp-target" inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} />
                  <small>The share of the price you want food to take.</small>
                </div>
                <div className="occ-field occ-field-full">
                  <label htmlFor="mp-profit">Gross profit you want per plate ($, optional)</label>
                  <input id="mp-profit" inputMode="decimal" value={profit} onChange={(e) => setProfit(e.target.value)} />
                  <small>For the dollar method: price = plate cost + this amount.</small>
                </div>
              </form>
              <div className="occ-results" aria-live="polite">
                <div className="occ-headline">
                  <div className="occ-ratio">{valid ? usd(price) : '--'}</div>
                  <div className="occ-ratio-l">Menu price for a {targetN > 0 ? pct(targetN) : '--'} food cost</div>
                </div>
                <p className="occ-verdict">
                  {valid
                    ? `Rounded up to ${usd(price95)}, this dish runs a ${pct(foodCostPct(plateN, price95))} food cost and earns ${usd(price95 - plateN)} per plate before labor and overhead.`
                    : 'Enter a plate cost and a target food cost between 1% and 99%.'}
                </p>
                <div className="occ-rows">
                  <div className="occ-row"><span>Markup factor (1 / target)</span><span>{valid ? markup.toFixed(2) : '--'}</span></div>
                  <div className="occ-row"><span>Rounded up to end in .95</span><span>{valid ? `${usd(price95)} (${pct(foodCostPct(plateN, price95))})` : '--'}</span></div>
                  <div className="occ-row"><span>Rounded up to end in .99</span><span>{valid ? `${usd(price99)} (${pct(foodCostPct(plateN, price99))})` : '--'}</span></div>
                  <div className="occ-row"><span>Dollar method: plate cost + profit</span><span>{plateN > 0 && profitN > 0 ? `${usd(priceDollar)} (${pct(foodCostPct(plateN, priceDollar))})` : '--'}</span></div>
                </div>
              </div>
            </div>
          </section>

          <section className="prose-block" aria-labelledby="target-calc">
            <h2 id="target-calc">Target Food Cost Calculator</h2>
            <p>
              Not sure what target to use? Start from your budget. Enter each cost as a percentage of sales.
            </p>
            <div className="occ-card">
              <form className="occ-grid" onSubmit={(e) => e.preventDefault()}>
                <div className="occ-field">
                  <label htmlFor="tf-labor">Labor (% of sales)</label>
                  <input id="tf-labor" inputMode="decimal" value={labor} onChange={(e) => setLabor(e.target.value)} />
                  <small>Wages, payroll taxes and benefits.</small>
                </div>
                <div className="occ-field">
                  <label htmlFor="tf-other">Rent and other costs (% of sales)</label>
                  <input id="tf-other" inputMode="decimal" value={other} onChange={(e) => setOther(e.target.value)} />
                  <small>Rent, utilities, insurance, card fees and the rest.</small>
                </div>
                <div className="occ-field occ-field-full">
                  <label htmlFor="tf-profit">Profit goal (% of sales)</label>
                  <input id="tf-profit" inputMode="decimal" value={profitPct} onChange={(e) => setProfitPct(e.target.value)} />
                </div>
              </form>
              <div className="occ-results" aria-live="polite">
                <div className="occ-headline">
                  <div className="occ-ratio">{budgetTarget > 0 ? pct(budgetTarget) : '--'}</div>
                  <div className="occ-ratio-l">Target food cost</div>
                </div>
                <p className="occ-verdict">
                  {budgetTarget > 0
                    ? `Food can take ${pct(budgetTarget)} of each sale. Price dishes at a markup of about ${budgetMarkup.toFixed(2)} times plate cost.`
                    : 'Labor, other costs and profit add up to 100% or more. Lower one of them or raise prices.'}
                </p>
              </div>
            </div>
          </section>

          <section className="prose-block">
            <h2>How Do You Calculate a Menu Price?</h2>
            <p>
              Penn State's menu pricing chapter uses two formulas that are really the same idea:
            </p>
            <ul>
              <li><strong>Food cost percentage</strong> = portion cost divided by selling price.</li>
              <li><strong>Cost markup</strong> = selling price divided by portion cost, which is also 1 divided by the food cost percentage.</li>
            </ul>
            <p>
              Flip either one around and you get a price: selling price = portion cost divided by the target food cost, or portion cost times the markup. In Penn State's example, a dish with a $4.80 portion cost sells for $14.00. That is a 34% food cost and a markup of 2.92. If you wanted 30% instead, the price would be $16.00.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Markup Should You Use for Each Food Cost Target?</h2>
            <p>
              The markup factor is 1 divided by the target. Here it is for common targets, with a $4.80 plate cost as the example:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Target food cost</th>
                    <th>Markup factor</th>
                    <th>Price for a $4.80 plate</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>25%</td><td>4.00</td><td>$19.20</td></tr>
                  <tr><td>28%</td><td>3.57</td><td>$17.14</td></tr>
                  <tr><td>30%</td><td>3.33</td><td>$16.00</td></tr>
                  <tr><td>32%</td><td>3.13</td><td>$15.00</td></tr>
                  <tr><td>35%</td><td>2.86</td><td>$13.71</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              UHY puts typical restaurant food costs at 28% to 35% of sales, and says labor often runs 25% to 35%. A lower target means a higher price, so check what nearby restaurants charge for a similar dish before you print the menu.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do You Find Your Target Food Cost?</h2>
            <p>
              Penn State's approach works backward from the budget: food cost = sales minus labor, overhead and profit. Its example has $10,000 in sales, $6,000 in labor, $1,000 in overhead and a $500 profit goal. That leaves $2,500 for food, a 25% food cost, so the markup is 4 and every dish is priced at four times its portion cost. The target food cost calculator above does the same math with percentages.
            </p>
          </section>

          <section className="prose-block">
            <h2>Should You Price by Food Cost Percentage or by Dollars?</h2>
            <p>
              Check both. The percentage tells you how efficient a dish is. The dollars tell you what it pays toward rent and payroll. Penn State's contribution margin example shows why:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Dish</th>
                    <th>Cost</th>
                    <th>Price</th>
                    <th>Food cost</th>
                    <th>Profit per plate</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Chicken</td><td>$4.50</td><td>$16.50</td><td>27%</td><td>$12.00</td></tr>
                  <tr><td>Steak</td><td>$9.00</td><td>$24.00</td><td>38%</td><td>$15.00</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The steak has the worse percentage but earns $3.00 more on every plate. Pricing a premium item to the same percentage as everything else can push it past what guests will pay. Penn State calls balancing high and low food cost items blended pricing. The dollar method in the calculator lets you set a profit per plate instead of a percentage.
            </p>
          </section>

          <section className="prose-block">
            <h2>Should Menu Prices End in 9 or 5?</h2>
            <p>
              Penn State notes that many restaurants use prices that end in 5 or 9, such as $5.95 or $4.99, and that prices may be adjusted when competitors sell the same item for a different price. The calculator rounds your price up to the next .95 and .99. Rounding up only adds margin. If you round down to beat a competitor, check the new food cost first.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Happens to Cash Flow When Menu Prices Lag Costs?</h2>
            <p>
              Your plate costs change every time a supplier invoice changes. A menu priced last year at 30% can be running 34% today without anyone noticing. Use the <Link to="/food-cost-calculator">food cost calculator</Link> to measure your real food cost each week or month, then reprice the dishes that drifted. If supplier bills are landing before sales catch up, see <Link to="/restaurant-inventory-financing-fast">restaurant inventory financing</Link>, <Link to="/restaurant-working-capital">restaurant working capital</Link> and the <Link to="/restaurant-cash-flow-guide">restaurant cash flow guide</Link>.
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
              <li><a href="https://psu.pb.unizin.org/hmd329/chapter/ch8/" target="_blank" rel="noopener noreferrer">Penn State, Introduction to Food Production and Service, Chapter 8: Menu and Recipe Pricing</a>: food cost percentage and cost markup formulas, $4.80 / $14.00 example, target food cost from sales minus labor, overhead and profit ($10,000 example), contribution margin table, blended pricing, prices ending in 5 or 9</li>
              <li><a href="https://uhy-us.com/insights/news/2026/december/are-your-restaurant-s-food-and-labor-costs-on-track" target="_blank" rel="noopener noreferrer">UHY, "Are Your Restaurant's Food and Labor Costs on Track?"</a> (December 21, 2026): food costs often 28% to 35% of sales, labor often 25% to 35%</li>
              <li>All sources checked December 27, 2026. The markup table, the $16.00 example and the calculator defaults are our own arithmetic.</li>
            </ul>
            <p>
              This calculator gives estimates for planning only. It is not accounting or tax advice.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Cost your top ten sellers, price each one for your target, and look hard at any dish whose current price is well below the calculator's number. If your prices are right but cash is still tight, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
