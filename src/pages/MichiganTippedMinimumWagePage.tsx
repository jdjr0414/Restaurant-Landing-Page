import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { BreadcrumbSchema } from '../components/BreadcrumbSchema';
import { WebPageSchema } from '../components/WebPageSchema';
import { BlogFaqSchema } from '../components/BlogFaqSchema';
import { CTA } from '../components/CTA';
import { PageHero } from '../components/PageHero';
import { FIND_MATCH_URL, AXIANT_LINK_REL, PHONE_NUMBER, PHONE_HREF } from '../config';
import { getMeta } from '../staticMeta';
import '../styles/globals.css';
import '../styles/landing.css';
import '../styles/layout.css';
import '../styles/blog.css';

const PATH = '/michigan-tipped-minimum-wage';
const H1 = 'Michigan Tipped Minimum Wage in 2026 and 2027';

/**
 * Rates and dates come from the Michigan Department of Labor and Economic Opportunity (LEO): the
 * Minimum Wage and Overtime FAQ (rate table), the Dec. 8, 2025 notice for Jan. 1, 2026, the
 * Dec. 3, 2026 notice for Jan. 1, 2027, and the Feb. 21, 2025 bill-signing release. Rules come from
 * the Improved Workforce Opportunity Wage Act, MCL 408.934 and 408.934d, as amended by 2025 PA 1
 * (SB 8), immediately effective Feb. 21, 2025. Worked examples are computed from those rates.
 * All sources fetched 2026-12-22.
 */
const faqItems = [
  {
    q: 'What is the tipped minimum wage in Michigan in 2026?',
    a: 'Michigan\'s tipped minimum wage is $5.49 an hour from January 1, 2026, which is 40% of the $13.73 state minimum wage. Tips must cover the other $8.24, so the employee ends up with at least $13.73 for every hour worked. If tips fall short, the employer pays the difference.',
  },
  {
    q: 'What will the Michigan tipped minimum wage be on January 1, 2027?',
    a: 'On January 1, 2027, the tipped minimum wage rises to $6.30 an hour, 42% of the new $15.00 minimum wage. The employee must receive at least $8.70 an hour in tips for the employer to pay the tipped rate. LEO announced the change on December 3, 2026.',
  },
  {
    q: 'Is Michigan getting rid of the tip credit?',
    a: 'No. The 2025 law (Senate Bill 8, Public Act 1 of 2025) kept the tip credit and raised the tipped wage in steps: 38% of the minimum wage in 2025, 40% in 2026, 42% in 2027, then 2 points a year until it reaches 50% on January 1, 2031. After that it stays at 50%.',
  },
  {
    q: 'What conditions must an employer meet to pay the tipped wage in Michigan?',
    a: 'The employee must receive tips, the tips must at least make up the gap to the full minimum wage, and the tips must be reported for FICA purposes. The employee must keep their tips, except for voluntary sharing with others in the chain of service who are not mainly managers. The employer must also explain the rules in writing at or before hire and get the employee\'s written consent.',
  },
  {
    q: 'Do service charges count toward the minimum wage in Michigan?',
    a: 'No. Under MCL 408.934d, tips and service charges paid to an employee are in addition to wages and do not count toward wages due. An employer that adds service charges must give employees and customers written notice of how it plans to distribute them.',
  },
  {
    q: 'What happens to Michigan\'s minimum wage after 2027?',
    a: 'Starting in October 2027, the state treasurer adjusts the minimum wage each year for inflation using the Midwest CPI-U, publishes the new rate by November 1, and it takes effect the next January 1. The increase is skipped if Michigan\'s unemployment rate was 8.5% or higher the year before. The tipped wage is then 44% of the adjusted rate in 2028.',
  },
];

export function MichiganTippedMinimumWagePage() {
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
          { name: 'Payroll Funding', path: '/restaurant-payroll-funding' },
          { name: 'Michigan Tipped Minimum Wage', path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-22" dateModified="2026-12-22" />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            Michigan's tipped wage changes every January 1 through 2031 under the law signed in February 2025. The next step takes effect January 1, 2027. Here are the current and January 2027 rates, the full schedule, the conditions for using the tip credit, and what the change costs a restaurant per server.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> The Michigan tipped minimum wage is $5.49 an hour in 2026, 40% of the $13.73 minimum wage, so tips must cover at least $8.24 an hour. On January 1, 2027 it rises to $6.30 an hour, 42% of the new $15.00 minimum wage, with at least $8.70 an hour in tips. If tips fall short, the employer pays the difference. The tipped share then climbs 2 points a year to 50% in 2031.
            </p>
          </div>
          <p>
            Payroll going up faster than sales? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-22">Updated: December 22, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are Michigan's Minimum Wage Rates?</h2>
            <p>
              These are the rates in LEO's Minimum Wage and Overtime FAQ, confirmed by its December 2025 and December 2026 announcements (checked December 22, 2026):
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Effective</th>
                    <th>Minimum</th>
                    <th>Tipped</th>
                    <th>Tips needed</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Feb. 21, 2025</td>
                    <td>$12.48</td>
                    <td>$4.74</td>
                    <td>$7.74</td>
                  </tr>
                  <tr>
                    <td>Jan. 1, 2026</td>
                    <td>$13.73</td>
                    <td>$5.49</td>
                    <td>$8.24</td>
                  </tr>
                  <tr>
                    <td>Jan. 1, 2027</td>
                    <td>$15.00</td>
                    <td>$6.30</td>
                    <td>$8.70</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              "Tips needed" is the tip credit: the hourly tips an employee must actually receive for the employer to pay the tipped rate. Workers aged 16 and 17 can be paid 85% of the minimum wage: $10.61 from February 21, 2025, $11.67 in 2026 and $12.75 from January 1, 2027. Newly hired employees under 20 can be paid a $4.25 training wage for their first 90 days, and LEO says that rate is unchanged in 2027.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Does the Tipped Wage Change Through 2031?</h2>
            <p>
              MCL 408.934d sets the tipped wage as a share of the full minimum wage:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Beginning</th>
                    <th>Tipped wage as % of minimum</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Feb. 21, 2025</td><td>38%</td></tr>
                  <tr><td>Jan. 1, 2026</td><td>40%</td></tr>
                  <tr><td>Jan. 1, 2027</td><td>42%</td></tr>
                  <tr><td>Jan. 1, 2028</td><td>44%</td></tr>
                  <tr><td>Jan. 1, 2029</td><td>46%</td></tr>
                  <tr><td>Jan. 1, 2030</td><td>48%</td></tr>
                  <tr><td>Jan. 1, 2031 and after</td><td>50%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The dollar amounts after 2027 are not set yet. The $15.00 minimum wage is the last fixed step in MCL 408.934. Starting in October 2027, the state treasurer raises it each year by the 12-month change in the Midwest consumer price index (CPI-U), publishes the new rate by November 1, and it takes effect the next January 1. No increase happens if Michigan's unemployment rate was 8.5% or higher the year before. The tipped wage is then the year's percentage of whatever that adjusted rate is.
            </p>
          </section>

          <section className="prose-block">
            <h2>When Can a Michigan Employer Pay the Tipped Wage?</h2>
            <p>
              Only when all of these conditions in MCL 408.934d are met:
            </p>
            <ul>
              <li>The employee receives tips in the course of the job.</li>
              <li>The tips equal or exceed the gap between the tipped rate and the full minimum wage.</li>
              <li>The tips are proven by the employee's declaration for FICA (Social Security and Medicare) purposes.</li>
              <li>The employee keeps all of their tips. Voluntary sharing is allowed with coworkers who are part of the chain of service and whose duties are not mainly managerial or supervisory.</li>
              <li>The employer explained these rules to the employee in writing at or before hire, and the employee gave written consent.</li>
            </ul>
            <p>
              Tips belong to the employee whether you pay the tipped rate or the full rate. Tips and service charges paid to an employee do not count toward wages due. If you add a service charge to checks, you must tell employees and customers in writing how you plan to distribute it. Keep records showing compliance for at least three years after an employee's last pay period.
            </p>
            <p>
              The law covers employers with two or more employees, for employees 16 and older. LEO says employers subject to both the state and federal minimum wage should follow the stricter standard.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does the 2027 Increase Cost a Restaurant?</h2>
            <p>
              Take a server who works 30 hours a week:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>30 hrs/week</th>
                    <th>2026</th>
                    <th>2027</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Cash wage you pay</td>
                    <td>$164.70</td>
                    <td>$189.00</td>
                  </tr>
                  <tr>
                    <td>Minimum total pay</td>
                    <td>$411.90</td>
                    <td>$450.00</td>
                  </tr>
                  <tr>
                    <td>Tips needed</td>
                    <td>$247.20</td>
                    <td>$261.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The cash wage goes up $24.30 a week for that server, or about $1,264 a year before payroll taxes. A restaurant with 10 servers on similar hours should budget roughly $12,600 more a year in base wages. And on a slow week the gap is yours to fill: if that server earns only $200 in tips in 2027, the total is $389, so you owe another $61 to reach $450.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Did Michigan's Tipped Wage Change?</h2>
            <p>
              In <em>Mothering Justice v. Attorney General</em> (July 31, 2024), the Michigan Supreme Court revived the 2018 wage initiative, effective February 21, 2025, which would have phased out the tip credit. On February 21, 2025, the governor signed Senate Bill 8 (Public Act 1 of 2025), which took effect immediately. It set the minimum wage at $12.48, then $13.73 in 2026 and $15.00 in 2027, and kept the tip credit with the 38% to 50% schedule above.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Restaurants Absorb Higher Labor Costs?</h2>
            <p>
              Most owners combine a menu price review with tighter scheduling. Our guide to <Link to="/restaurant-labor-schedule-money-drains">labor schedule money drains</Link> covers the scheduling side. If payroll lands before the money does, see <Link to="/restaurant-payroll-funding">restaurant payroll funding</Link> and what to do when you <Link to="/cant-make-restaurant-payroll">can't make restaurant payroll</Link>. In another state? See the <Link to="/florida-tipped-minimum-wage">Florida tipped minimum wage</Link> guide.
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
              <li><a href="https://www.michigan.gov/leo/bureaus-agencies/ber/wage-and-hour/frequently-asked-questions/wage-and-hour/minimum-wage-and-overtime-faq" target="_blank" rel="noopener noreferrer">Michigan LEO, Minimum Wage and Overtime FAQ</a> (rate table, coverage, tipped-wage conditions)</li>
              <li><a href="https://www.michigan.gov/leo/news/2026/12/03/michigan-minimum-wage-set-to-increase-on-jan-2027" target="_blank" rel="noopener noreferrer">Michigan LEO, "Michigan's Minimum Wage Set to Increase on Jan. 1, 2027"</a> (December 3, 2026)</li>
              <li><a href="https://www.michigan.gov/leo/news/2025/12/08/michigans-minimum-wage-set-to-increase-on-jan-1-2026" target="_blank" rel="noopener noreferrer">Michigan LEO, "Michigan's Minimum Wage Set to Increase on Jan. 1, 2026"</a> (December 8, 2025)</li>
              <li><a href="https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-408-934" target="_blank" rel="noopener noreferrer">MCL 408.934, Minimum hourly wage rate</a> and <a href="https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-408-934d" target="_blank" rel="noopener noreferrer">MCL 408.934d, tipped employees</a> (as amended by 2025 PA 1, effective February 21, 2025)</li>
              <li><a href="https://www.michigan.gov/leo/news/2025/02/21/governor-whitmer-signs-bipartisan-bills-expanding-paid-sick-leave-and-increasing-minimum-wage" target="_blank" rel="noopener noreferrer">Michigan LEO, Senate Bill 8 signing release</a> (February 21, 2025)</li>
              <li>All sources checked December 22, 2026.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Update your payroll system for $6.30 and $15.00 before the first pay period of 2027, confirm you have each tipped employee's written notice and consent on file, and check your menu prices against the new labor cost. If the increase squeezes cash before sales catch up, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
