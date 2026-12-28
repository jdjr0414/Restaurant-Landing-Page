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

const PATH = '/recipe-cost-calculator';
const H1 = 'Recipe Cost Calculator: Cost per Portion With Yield';

/**
 * Recipe costing methods come from Penn State's "Introduction to Food Production and Service,"
 * Chapter 7, Recipe and Menu Costing (recipe detail and cost sheet, cost per portion = total
 * recipe cost / portions, yield % = EP / AP x 100, EP cost = AP cost / yield %, turkey and
 * cauliflower examples, Seafood Newburg Table 7.1, quantity to purchase). Food cost % =
 * portion cost / selling price is from Chapter 8. Food cost benchmark: UHY (Dec. 21, 2026).
 * The calculator runs entirely in the browser: no network calls, nothing stored.
 * All sources fetched 2026-12-28.
 */
const faqItems = [
  {
    q: 'How do you calculate the cost of a recipe?',
    a: 'List every ingredient, work out what the amount you use actually costs, and add the lines together. Then divide the total by the number of portions the recipe makes to get the cost per portion. Penn State\'s Seafood Newburg example costs $40.66 for 10 portions, or $4.07 a portion.',
  },
  {
    q: 'What is yield percentage in recipe costing?',
    a: 'Yield percentage is the usable weight after trimming or cooking divided by the weight you bought, times 100. Penn State\'s example trims a 2,500 g tenderloin down to 1,750 g, a 70% yield. A low yield means each usable pound costs more than the price on the invoice.',
  },
  {
    q: 'How do you cost an ingredient that loses weight in prep?',
    a: 'Divide the price you paid per unit by the yield percentage written as a decimal. Penn State\'s turkey costs $0.99 a pound as purchased with a 36% yield, so each usable pound costs $2.75. A 5 ounce portion then costs about $0.86.',
  },
  {
    q: 'What is the difference between a recipe cost calculator and a food cost calculator?',
    a: 'A recipe cost calculator works out what one batch and one portion cost to make, line by line, with trim and cooking loss built in. A food cost calculator measures your food cost percentage for a week or month from inventory and sales. Use the recipe cost first, then check the whole kitchen with our food cost calculator.',
  },
  {
    q: 'What food cost percentage should a recipe have?',
    a: 'Accounting firm UHY says restaurant food costs often fall between 28% and 35% of sales. Your target depends on your concept and prices. Enter a menu price in the calculator to see the food cost percentage for one portion, or use our menu price calculator to set a price for a target.',
  },
  {
    q: 'How often should I recost my recipes?',
    a: 'Recost whenever an ingredient price changes enough to matter, and at least each time you reprint the menu. Penn State notes that once you know an ingredient\'s cost factor from a yield test, you can multiply it by the new purchase price to update the portion cost quickly.',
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

// RECIPE-COST-MATH-START
export const num = (v: string) => {
  const n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
};
/** Usable (edible portion) cost per unit: purchase price per unit / (yield / 100). */
export const usableUnitCost = (price: number, packQty: number, yieldPct: number) =>
  packQty > 0 && yieldPct > 0 ? price / packQty / (yieldPct / 100) : 0;
/** Cost of the amount a recipe uses, in the same unit as the pack quantity. */
export const lineCost = (price: number, packQty: number, yieldPct: number, used: number) =>
  usableUnitCost(price, packQty, yieldPct) * used;
/** Cost per portion: total recipe cost / portions. */
export const perPortion = (total: number, portions: number) => (portions > 0 ? total / portions : 0);
/** Food cost percentage of one portion at a menu price. */
export const foodCostPct = (portionCost: number, price: number) => (price > 0 ? (portionCost / price) * 100 : 0);
// RECIPE-COST-MATH-END

const usd = (n: number) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (n: number) => `${n.toFixed(1)}%`;

type Line = { id: number; name: string; price: string; pack: string; yieldPct: string; used: string };

// Sample batch. Turkey and cauliflower prices and yields are Penn State's Chapter 7 examples;
// the gravy line and the amounts used are made-up sample numbers.
const START: Line[] = [
  { id: 1, name: 'Turkey (per lb)', price: '0.99', pack: '1', yieldPct: '36', used: '3.125' },
  { id: 2, name: 'Cauliflower (per lb)', price: '1.29', pack: '1', yieldPct: '60', used: '2.5' },
  { id: 3, name: 'Gravy base (per qt)', price: '4.00', pack: '1', yieldPct: '100', used: '1.25' },
];

const lineGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '10px',
} as const;

const linkButton = {
  background: 'none',
  border: 'none',
  padding: '4px 0',
  color: 'var(--color-trust, #2c5282)',
  fontWeight: 600,
  cursor: 'pointer',
  fontSize: '0.9rem',
} as const;

export function RecipeCostCalculatorPage() {
  const meta = getMeta(PATH)!;

  const [lines, setLines] = useState<Line[]>(START);
  const [nextId, setNextId] = useState(4);
  const [portions, setPortions] = useState('10');
  const [menuPrice, setMenuPrice] = useState('8.95');

  const costs = lines.map((l) => lineCost(num(l.price), num(l.pack), num(l.yieldPct), num(l.used)));
  const total = costs.reduce((a, b) => a + b, 0);
  const portionsN = num(portions);
  const each = perPortion(total, portionsN);
  const priceN = num(menuPrice);
  const valid = total > 0 && portionsN > 0;

  const update = (id: number, field: keyof Omit<Line, 'id'>, value: string) =>
    setLines((list) => list.map((l) => (l.id === id ? { ...l, [field]: value } : l)));
  const remove = (id: number) => setLines((list) => (list.length > 1 ? list.filter((l) => l.id !== id) : list));
  const add = () => {
    setLines((list) => [...list, { id: nextId, name: `Ingredient ${list.length + 1}`, price: '0', pack: '1', yieldPct: '100', used: '0' }]);
    setNextId((n) => n + 1);
  };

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
          { name: 'Recipe Cost Calculator', path: PATH },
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
            Enter each ingredient the way you buy it, how much survives trimming or cooking, and how much the recipe uses. The calculator gives you the batch cost, the cost per portion and the food cost at your menu price. It runs in your browser. Nothing you type is sent anywhere or saved.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> To cost a recipe, find what each ingredient costs in the amount you use, add the lines, and divide by the number of portions. Adjust for trim and cooking loss by dividing the purchase price by the yield percentage. Penn State's turkey costs $0.99 a pound as bought but $2.75 per usable pound at a 36% yield. Its Seafood Newburg costs $40.66 for 10 portions, or $4.07 each, a 31.3% food cost at $12.99.
            </p>
          </div>
          <p>
            Ingredient bills climbing faster than sales? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-28">Updated: December 28, 2026</time>
          </div>

          <section className="prose-block" aria-labelledby="recipe-calc">
            <h2 id="recipe-calc">Recipe Cost Calculator</h2>
            <p>
              For each ingredient, use one unit for both the pack size and the amount used (pounds and pounds, or quarts and quarts). Set yield to 100% for anything with no waste. The sample numbers are a 10-portion batch; replace them with yours.
            </p>
            <div className="occ-card">
              <form onSubmit={(e) => e.preventDefault()}>
                {lines.map((l, i) => (
                  <fieldset key={l.id} style={{ border: '1px solid var(--color-cream-dark, #ebe8e0)', borderRadius: '12px', padding: '14px', margin: '0 0 14px' }}>
                    <legend style={{ fontWeight: 600, fontSize: '0.92rem', padding: '0 6px' }}>Ingredient {i + 1}</legend>
                    <div className="occ-field" style={{ marginBottom: '10px' }}>
                      <label htmlFor={`rc-name-${l.id}`}>Name</label>
                      <input id={`rc-name-${l.id}`} value={l.name} onChange={(e) => update(l.id, 'name', e.target.value)} />
                    </div>
                    <div style={lineGrid}>
                      <div className="occ-field">
                        <label htmlFor={`rc-price-${l.id}`}>Price paid ($)</label>
                        <input id={`rc-price-${l.id}`} inputMode="decimal" value={l.price} onChange={(e) => update(l.id, 'price', e.target.value)} />
                      </div>
                      <div className="occ-field">
                        <label htmlFor={`rc-pack-${l.id}`}>For this many units</label>
                        <input id={`rc-pack-${l.id}`} inputMode="decimal" value={l.pack} onChange={(e) => update(l.id, 'pack', e.target.value)} />
                      </div>
                      <div className="occ-field">
                        <label htmlFor={`rc-yield-${l.id}`}>Yield (%)</label>
                        <input id={`rc-yield-${l.id}`} inputMode="decimal" value={l.yieldPct} onChange={(e) => update(l.id, 'yieldPct', e.target.value)} />
                      </div>
                      <div className="occ-field">
                        <label htmlFor={`rc-used-${l.id}`}>Units used (usable)</label>
                        <input id={`rc-used-${l.id}`} inputMode="decimal" value={l.used} onChange={(e) => update(l.id, 'used', e.target.value)} />
                      </div>
                    </div>
                    <p style={{ margin: '10px 0 0', fontSize: '0.92rem' }}>
                      Line cost: <strong>{costs[i] > 0 ? usd(costs[i]) : '--'}</strong>
                      {lines.length > 1 && (
                        <>
                          {' '}
                          <button type="button" style={linkButton} onClick={() => remove(l.id)}>Remove</button>
                        </>
                      )}
                    </p>
                  </fieldset>
                ))}
                <button type="button" className="occ-btn" onClick={add}>Add an ingredient</button>
                <div className="occ-grid" style={{ marginTop: '18px' }}>
                  <div className="occ-field">
                    <label htmlFor="rc-portions">Portions the recipe makes</label>
                    <input id="rc-portions" inputMode="decimal" value={portions} onChange={(e) => setPortions(e.target.value)} />
                  </div>
                  <div className="occ-field">
                    <label htmlFor="rc-price">Menu price per portion ($, optional)</label>
                    <input id="rc-price" inputMode="decimal" value={menuPrice} onChange={(e) => setMenuPrice(e.target.value)} />
                  </div>
                </div>
              </form>
              <div className="occ-results" aria-live="polite">
                <div className="occ-headline">
                  <div className="occ-ratio">{valid ? usd(each) : '--'}</div>
                  <div className="occ-ratio-l">Cost per portion</div>
                </div>
                <p className="occ-verdict">
                  {valid
                    ? priceN > 0
                      ? `At ${usd(priceN)}, each portion runs a ${pct(foodCostPct(each, priceN))} food cost and leaves ${usd(priceN - each)} toward labor, overhead and profit.`
                      : 'Add a menu price to see the food cost percentage for one portion.'
                    : 'Enter at least one ingredient with a price, pack size, yield and amount used, plus the number of portions.'}
                </p>
                <div className="occ-rows">
                  <div className="occ-row"><span>Total recipe cost</span><span>{valid ? usd(total) : '--'}</span></div>
                  <div className="occ-row"><span>Portions</span><span>{portionsN > 0 ? portionsN.toLocaleString('en-US') : '--'}</span></div>
                  <div className="occ-row"><span>Food cost at menu price</span><span>{valid && priceN > 0 ? pct(foodCostPct(each, priceN)) : '--'}</span></div>
                </div>
              </div>
            </div>
          </section>

          <section className="prose-block">
            <h2>How Do You Calculate Recipe Cost per Portion?</h2>
            <p>
              Penn State's recipe costing chapter builds a recipe detail sheet in four steps:
            </p>
            <ol>
              <li>List every ingredient and the amount the recipe uses.</li>
              <li>Find each ingredient's cost per unit, adjusted for trim or cooking loss.</li>
              <li>Multiply unit cost by amount used to get each line's cost (Penn State calls this the extension), then add the lines.</li>
              <li>Divide the total by the number of portions the recipe yields.</li>
            </ol>
            <p>
              Its Seafood Newburg example shows the result:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Line</th>
                    <th>Seafood Newburg</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Total recipe cost</td><td>$40.66</td></tr>
                  <tr><td>Portions</td><td>10 (125 g each)</td></tr>
                  <tr><td>Cost per portion</td><td>$4.07</td></tr>
                  <tr><td>Selling price</td><td>$12.99</td></tr>
                  <tr><td>Food cost</td><td>31.3%</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="prose-block">
            <h2>How Does Yield Change the Cost of an Ingredient?</h2>
            <p>
              The price on the invoice is the as purchased (AP) cost. What you can actually serve is the edible portion (EP). Penn State's formulas:
            </p>
            <ul>
              <li><strong>Yield %</strong> = EP weight divided by AP weight, times 100.</li>
              <li><strong>Usable cost</strong> = AP cost divided by yield % as a decimal.</li>
            </ul>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Ingredient</th>
                    <th>As bought</th>
                    <th>Yield</th>
                    <th>Per usable lb</th>
                    <th>Portion cost</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Turkey</td><td>$0.99/lb</td><td>36%</td><td>$2.75</td><td>$0.86 (5 oz)</td></tr>
                  <tr><td>Cauliflower</td><td>$1.29/lb</td><td>60%</td><td>$2.15</td><td>$0.54 (4 oz)</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The turkey is the lesson. At 36% yield, the usable meat costs almost three times the invoice price. Cost it at $0.99 a pound and every plate looks far more profitable than it is. Penn State also shows a 2,500 g tenderloin trimmed to 1,750 g, a 70% yield. Do your own yield test on the items that matter most: weigh what you buy, then weigh what is left after prep and cooking.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Much Should You Buy for a Recipe?</h2>
            <p>
              Yield works in reverse when you order. Penn State's formula: quantity to buy = (number of portions times portion size) divided by yield %. Its example needs 50 portions of 0.250 kg at a 52% yield: 12.5 kg divided by 0.52 is about 24 kg to buy. Order the edible amount and you come up short by almost half.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Should You Do With the Cost per Portion?</h2>
            <p>
              Cost per portion is the number every other kitchen calculation starts from. Divide it by the menu price to get the food cost percentage for that dish. UHY says restaurant food costs often run 28% to 35% of sales. If a dish runs well above that, look at the recipe, the portion size or the price.
            </p>
            <ul>
              <li>To set a price from the portion cost, use the <Link to="/menu-price-calculator">menu price calculator</Link>.</li>
              <li>To measure food cost for the whole kitchen over a week or month, use the <Link to="/food-cost-calculator">food cost calculator</Link>.</li>
              <li>To see food and labor together, use the <Link to="/prime-cost">prime cost calculator</Link>.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Why Does Recipe Costing Matter for Cash Flow?</h2>
            <p>
              Every uncosted recipe is a guess about your margin. When ingredient prices rise, the guess gets worse every week until it shows up as a cash shortfall. Recost your top sellers first, since they move the most money. If supplier bills are due before the fix shows up in sales, see <Link to="/restaurant-inventory-financing-fast">restaurant inventory financing</Link> and <Link to="/restaurant-working-capital">restaurant working capital</Link>.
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
              <li><a href="https://psu.pb.unizin.org/hmd329/chapter/ch7/" target="_blank" rel="noopener noreferrer">Penn State, Introduction to Food Production and Service, Chapter 7: Recipe and Menu Costing</a>: recipe detail sheet and extensions, cost per portion, Seafood Newburg Table 7.1 ($40.66, 10 portions, $4.07, $12.99, 31.3%), yield % = EP / AP x 100 (tenderloin 70%), AP cost / yield % (turkey $0.99, 36%, $2.75, 5 oz $0.86; cauliflower $1.29, 60%, $2.15, 4 oz $0.5375), cost factor for repricing, quantity to purchase (24 kg example)</li>
              <li><a href="https://psu.pb.unizin.org/hmd329/chapter/ch8/" target="_blank" rel="noopener noreferrer">Penn State, Introduction to Food Production and Service, Chapter 8: Menu and Recipe Pricing</a>: food cost percentage = portion cost / selling price</li>
              <li><a href="https://uhy-us.com/insights/news/2026/december/are-your-restaurant-s-food-and-labor-costs-on-track" target="_blank" rel="noopener noreferrer">UHY, "Are Your Restaurant's Food and Labor Costs on Track?"</a> (December 21, 2026): food costs often 28% to 35% of sales; review recipe, portion or price on high-cost items</li>
              <li>All sources checked December 28, 2026. The calculator's sample batch uses Penn State's turkey and cauliflower prices and yields; the gravy line, amounts used, portions and menu price are made-up sample numbers. All results are our own arithmetic.</li>
            </ul>
            <p>
              This calculator gives estimates for planning only. It is not accounting or tax advice.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Cost your five best sellers this week, with a real yield test on the main protein in each. Then compare each portion cost to its menu price. If your costing is right but cash is still tight, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
