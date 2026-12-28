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

const PATH = '/tip-pooling-calculator';
const H1 = 'Tip Pooling Calculator: Split Tips by Hours or Points';

/**
 * Federal rules come from 29 CFR 531.54 (tip pooling; 85 FR 86789, Dec. 30, 2020, as amended
 * 86 FR 52986, Sept. 24, 2021), 29 CFR 531.52(b)(2) (managers and supervisors), and U.S. DOL
 * Wage and Hour Division Fact Sheet #15 (tipped employees under the FLSA). All read on the
 * Cornell LII and dol.gov copies on 2026-12-28. The calculator runs entirely in the browser:
 * no network calls, nothing stored.
 */
const faqItems = [
  {
    q: 'How do you calculate a tip pool?',
    a: 'Add up the tips going into the pool, then give each person a share in proportion to their hours, their points, or hours times points. If the pool is $1,200 and a server worked 30 of the 100 total hours, the server gets 30% of the pool, or $360. The calculator on this page does that math for every person at once.',
  },
  {
    q: 'Can managers be part of a tip pool?',
    a: 'No. Under 29 CFR 531.54, managers and supervisors may not receive tips from a tip pool, whether or not the employer takes a tip credit. The employer may not keep any tips either. One narrow exception in 29 CFR 531.52 lets a manager keep tips a customer gives them directly for service the manager directly and solely provided.',
  },
  {
    q: 'Can cooks and dishwashers share in a tip pool?',
    a: 'Under federal law, only if the employer does not take a tip credit and pays every worker at least the full minimum wage. Then the pool can include back-of-house staff such as cooks and dishwashers. If you take a tip credit, the pool can only include employees who customarily and regularly receive tips. State law may be stricter.',
  },
  {
    q: 'Is there a limit on how much servers can be required to put in a tip pool?',
    a: 'Federal law sets no maximum. 29 CFR 531.54 says the FLSA does not impose a maximum contribution percentage on mandatory tip pools. If you take a tip credit, you must tell employees the required contribution amount. Some states have their own rules, so check yours.',
  },
  {
    q: 'When do pooled tips have to be paid out?',
    a: 'If the employer collects and redistributes tips, 29 CFR 531.54 says they must be paid out in full no later than the regular payday for the workweek or pay period. If that is not possible because of timing, tips must be paid as soon as practicable after that payday.',
  },
  {
    q: 'Can I take credit card fees out of tips?',
    a: 'DOL Fact Sheet #15 says an employer may deduct the card processing fee on a tip paid by card, but cannot reduce the tip by more than the transaction fee. Taking more than the fee would mean keeping part of the tip, which the FLSA does not allow.',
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

// TIP-POOL-MATH-START
export const num = (v: string) => {
  const n = parseFloat(String(v).replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
};
export type Method = 'hours' | 'points' | 'both';
/** Weight one person carries in the pool for the chosen method. */
export const weightFor = (hours: number, points: number, method: Method) =>
  method === 'hours' ? hours : method === 'points' ? points : hours * points;
/** Each person's share: pool x (their weight / total weight). */
export const splitPool = (pool: number, weights: number[]) => {
  const total = weights.reduce((a, b) => a + b, 0);
  if (pool <= 0 || total <= 0) return weights.map(() => 0);
  return weights.map((w) => (pool * w) / total);
};
// TIP-POOL-MATH-END

const usd = (n: number) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

type Person = { id: number; name: string; hours: string; points: string };

const START: Person[] = [
  { id: 1, name: 'Server 1', hours: '30', points: '10' },
  { id: 2, name: 'Server 2', hours: '25', points: '10' },
  { id: 3, name: 'Bartender', hours: '25', points: '8' },
  { id: 4, name: 'Busser', hours: '20', points: '5' },
];

const rowGrid = {
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1fr)',
  gap: '10px',
  alignItems: 'end',
  marginBottom: '10px',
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

export function TipPoolingCalculatorPage() {
  const meta = getMeta(PATH)!;

  const [pool, setPool] = useState('1200');
  const [method, setMethod] = useState<Method>('hours');
  const [people, setPeople] = useState<Person[]>(START);
  const [nextId, setNextId] = useState(5);

  const poolN = num(pool);
  const weights = people.map((p) => weightFor(num(p.hours), num(p.points), method));
  const shares = splitPool(poolN, weights);
  const totalHours = people.reduce((a, p) => a + num(p.hours), 0);
  const valid = poolN > 0 && weights.some((w) => w > 0);

  const update = (id: number, field: 'name' | 'hours' | 'points', value: string) =>
    setPeople((list) => list.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  const remove = (id: number) => setPeople((list) => (list.length > 1 ? list.filter((p) => p.id !== id) : list));
  const add = () => {
    setPeople((list) => [...list, { id: nextId, name: `Person ${list.length + 1}`, hours: '0', points: '0' }]);
    setNextId((n) => n + 1);
  };

  const methodLabel = method === 'hours' ? 'hours worked' : method === 'points' ? 'points' : 'hours x points';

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
          { name: 'Tip Pooling Calculator', path: PATH },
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
            Enter the night's pooled tips and who worked. The calculator splits the pool by hours, by points, or by both, and shows each person's share. It runs in your browser. Nothing you type is sent anywhere or saved.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> To split a tip pool, divide each person's hours (or points) by the team total and multiply by the pool. With a $1,200 pool and 100 total hours, someone who worked 30 hours gets $360. Federal rules under 29 CFR 531.54 say managers, supervisors and the employer can never take tips from the pool. If you take a tip credit, only customarily tipped staff can share. State law can be stricter.
            </p>
          </div>
          <p>
            Tight on payroll cash between busy weekends? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-28">Updated: December 28, 2026</time>
          </div>

          <section className="prose-block" aria-labelledby="tip-calc">
            <h2 id="tip-calc">Tip Pooling Calculator</h2>
            <p>
              Leave managers and supervisors off the list. Results update as you type.
            </p>
            <div className="occ-card">
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="occ-grid">
                  <div className="occ-field">
                    <label htmlFor="tp-pool">Total tips in the pool ($)</label>
                    <input id="tp-pool" inputMode="decimal" value={pool} onChange={(e) => setPool(e.target.value)} />
                    <small>Cash and card tips going into the pool for this shift or pay period.</small>
                  </div>
                  <div className="occ-field">
                    <label htmlFor="tp-method">Split by</label>
                    <select
                      id="tp-method"
                      value={method}
                      onChange={(e) => setMethod(e.target.value as Method)}
                      style={{ width: '100%', minHeight: '48px', padding: '11px 13px', borderRadius: '10px', fontSize: '1rem', border: '1.5px solid var(--color-cream-dark, #ebe8e0)', background: 'var(--color-cream, #f8f6f1)' }}
                    >
                      <option value="hours">Hours worked</option>
                      <option value="points">Points per role</option>
                      <option value="both">Hours x points</option>
                    </select>
                    <small>Points let you weight roles, for example 10 for servers and 5 for bussers.</small>
                  </div>
                </div>

                <div style={{ ...rowGrid, marginTop: '20px', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem' }} aria-hidden="true">
                  <span>Name or role</span>
                  <span>Hours</span>
                  <span>Points</span>
                </div>
                {people.map((p, i) => (
                  <div key={p.id}>
                    <div style={rowGrid} className="occ-field">
                      <input aria-label={`Person ${i + 1} name or role`} value={p.name} onChange={(e) => update(p.id, 'name', e.target.value)} />
                      <input aria-label={`Person ${i + 1} hours`} inputMode="decimal" value={p.hours} onChange={(e) => update(p.id, 'hours', e.target.value)} />
                      <input aria-label={`Person ${i + 1} points`} inputMode="decimal" value={p.points} onChange={(e) => update(p.id, 'points', e.target.value)} />
                    </div>
                    {people.length > 1 && (
                      <button type="button" style={{ ...linkButton, marginTop: '-6px', marginBottom: '6px' }} onClick={() => remove(p.id)}>
                        Remove {p.name || `person ${i + 1}`}
                      </button>
                    )}
                  </div>
                ))}
                <button type="button" className="occ-btn" style={{ marginTop: '8px' }} onClick={add}>
                  Add a person
                </button>
              </form>
              <div className="occ-results" aria-live="polite">
                <div className="occ-headline">
                  <div className="occ-ratio">{valid ? usd(poolN) : '--'}</div>
                  <div className="occ-ratio-l">Pool split by {methodLabel}</div>
                </div>
                <p className="occ-verdict">
                  {valid
                    ? method === 'hours' && totalHours > 0
                      ? `That works out to ${usd(poolN / totalHours)} in tips per hour worked across ${totalHours.toLocaleString('en-US')} total hours.`
                      : `Each person's share is their ${methodLabel} divided by the team total, times the pool.`
                    : 'Enter a tip total and at least one person with hours or points above zero.'}
                </p>
                <div className="occ-rows">
                  {people.map((p, i) => (
                    <div className="occ-row" key={p.id}>
                      <span>{p.name || `Person ${i + 1}`}</span>
                      <span>{valid ? usd(shares[i]) : '--'}</span>
                    </div>
                  ))}
                </div>
                <p className="occ-disclaim">Shares are rounded to the cent, so they can differ from the pool by a few cents in total.</p>
              </div>
            </div>
          </section>

          <section className="prose-block">
            <h2>How Do You Calculate a Tip Pool?</h2>
            <p>
              Every method uses the same formula: a person's share = the pool times their weight divided by the total weight. The only question is what counts as weight.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Method</th>
                    <th>Weight</th>
                    <th>Good fit when</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>By hours</td><td>Hours worked</td><td>Everyone in the pool does similar work</td></tr>
                  <tr><td>By points</td><td>Points per role</td><td>Shifts are the same length but roles differ</td></tr>
                  <tr><td>Hours x points</td><td>Hours times role points</td><td>Both shift length and role differ</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Here is the calculator's default team split by hours. The pool is $1,200 and the team worked 100 hours, so tips come to $12.00 per hour.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Person</th>
                    <th>Hours</th>
                    <th>Share of hours</th>
                    <th>Tips</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Server 1</td><td>30</td><td>30%</td><td>$360.00</td></tr>
                  <tr><td>Server 2</td><td>25</td><td>25%</td><td>$300.00</td></tr>
                  <tr><td>Bartender</td><td>25</td><td>25%</td><td>$300.00</td></tr>
                  <tr><td>Busser</td><td>20</td><td>20%</td><td>$240.00</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Switch the same team to hours x points (10, 10, 8 and 5 points) and the busser's share drops to $141.18 while Server 1 gets $423.53. The point values are your call. Write them down in your tip policy and tell staff before the shift.
            </p>
          </section>

          <section className="prose-block">
            <h2>Who Can Be in a Tip Pool Under Federal Law?</h2>
            <p>
              It depends on whether you take a tip credit, meaning you pay tipped staff less than the full minimum wage and count tips toward the rest. DOL Fact Sheet #15 puts the federal minimum wage at $7.25 an hour, the minimum cash wage for tipped workers at $2.13, and the maximum federal tip credit at $5.12.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Who</th>
                    <th>You take a tip credit</th>
                    <th>You pay full minimum wage</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Servers, bartenders, bussers, runners</td><td>Yes</td><td>Yes</td></tr>
                  <tr><td>Cooks, dishwashers, other back-of-house</td><td>No</td><td>Yes</td></tr>
                  <tr><td>Managers and supervisors</td><td>No</td><td>No</td></tr>
                  <tr><td>The owner or employer</td><td>No</td><td>No</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The rule for tip credit employers is in 29 CFR 531.54(c): the pool can only include employees who customarily and regularly receive tips. The rule for everyone else is in 531.54(d): an employer that pays the full minimum wage and takes no tip credit can include dishwashers, cooks and other employees who are not usually tipped. Fact Sheet #15 defines a tipped employee as one who customarily and regularly gets more than $30 a month in tips.
            </p>
          </section>

          <section className="prose-block">
            <h2>Can Managers or Owners Take Money From the Tip Pool?</h2>
            <p>
              No. Fact Sheet #15 says the FLSA prohibits employers from keeping any portion of employees' tips for any purpose. 29 CFR 531.54 says the employer, managers and supervisors may not receive tips from a pool, with or without a tip credit.
            </p>
            <p>
              Who counts as a manager? 29 CFR 531.52 uses the duties test for executive employees. Fact Sheet #15 describes it as someone whose primary duty is managing the business and who customarily and regularly directs the work of at least two other full-time employees. A shift lead who meets that test is out of the pool even if they also wait tables.
            </p>
            <p>
              There is one narrow exception. Under 531.52(b)(2), a manager may keep tips a customer hands them directly for service the manager directly and solely provided.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Other Federal Tip Pool Rules Apply?</h2>
            <ul>
              <li><strong>No federal cap.</strong> 29 CFR 531.54(a) says the FLSA does not impose a maximum contribution percentage on mandatory tip pools.</li>
              <li><strong>Tell staff the amount.</strong> If you take a tip credit, 531.54(c) requires you to notify employees of any required tip pool contribution amount.</li>
              <li><strong>Pay out on time.</strong> If you collect and redistribute tips, pay them in full by the regular payday for that workweek or pay period, or as soon as practicable after if timing makes that impossible.</li>
              <li><strong>Card fees only.</strong> Fact Sheet #15 lets you deduct the card processing fee from a card tip, but no more than the fee itself.</li>
              <li><strong>Service charges are not tips.</strong> Fact Sheet #15 says a compulsory charge for service, such as 15% of the bill, is not a tip under the FLSA. See <Link to="/restaurant-service-charge">service charge vs. tip</Link> for how that changes the rules.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Can State Law Change Your Tip Pool?</h2>
            <p>
              Yes. Fact Sheet #15 says that where state law differs from the FLSA, the employer must follow the standard most protective to employees. Some states do not allow a tip credit at all, and some have their own rules on who can share tips. Check your state before you set point values or add kitchen staff. Our state pages cover <Link to="/california-tipped-minimum-wage">California</Link>, <Link to="/colorado-tipped-minimum-wage">Colorado</Link>, <Link to="/florida-tipped-minimum-wage">Florida</Link>, <Link to="/michigan-tipped-minimum-wage">Michigan</Link> and <Link to="/ohio-tipped-minimum-wage">Ohio</Link>. For writing the policy itself, see the <Link to="/blog/restaurant-tip-sharing-guide">restaurant tip sharing policy guide</Link>.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Does a Tip Pool Affect Your Payroll Cash?</h2>
            <p>
              Card tips land in your bank account with the sale, but they belong to your staff. If you pay pooled tips out on payday, that money can sit in your operating account for days and make cash look better than it is. Keep a running tip liability so you never spend it on a supplier bill. Labor is one of your two biggest costs, so track it with the <Link to="/prime-cost">prime cost calculator</Link>. If payroll is the bill that keeps you up at night, see <Link to="/restaurant-payroll-funding">restaurant payroll funding</Link>.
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
              <li><a href="https://www.law.cornell.edu/cfr/text/29/531.54" target="_blank" rel="noopener noreferrer">29 CFR 531.54, Tip pooling (Cornell LII)</a> (85 FR 86789, Dec. 30, 2020, as amended 86 FR 52986, Sept. 24, 2021): no maximum contribution percentage; employer, managers and supervisors may not receive pool tips; payout by the regular payday; tip credit pools limited to customarily and regularly tipped employees; notice of contribution amount; non-tip-credit pools may include cooks and dishwashers</li>
              <li><a href="https://www.law.cornell.edu/cfr/text/29/531.52" target="_blank" rel="noopener noreferrer">29 CFR 531.52, General characteristics of tips (Cornell LII)</a>: managers and supervisors may not keep employees' tips; exception for tips received directly for service they directly and solely provide; manager defined by the executive duties test</li>
              <li><a href="https://www.dol.gov/agencies/whd/fact-sheets/15-tipped-employees-flsa" target="_blank" rel="noopener noreferrer">U.S. Department of Labor, Wage and Hour Division, Fact Sheet #15: Tipped Employees Under the FLSA</a>: $30 a month tipped employee test, $2.13 cash wage, $5.12 maximum tip credit, $7.25 minimum wage, tip pool participants, manager duties test, employers may not keep tips, card fee deductions, service charges, most protective standard applies</li>
              <li>All sources checked December 28, 2026. The worked examples and calculator defaults are our own arithmetic.</li>
            </ul>
            <p>
              This page is general information, not legal advice. Tip rules vary by state and city. Talk to an employment lawyer or your state labor department before you change your tip policy.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Pick a method, write the point values into your tip policy, and run the split the same way every pay period. If your tips are handled right but payroll cash is still tight, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
