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

const PATH = '/florida-tipped-minimum-wage';
const H1 = 'Florida Tipped Minimum Wage in 2026';

/**
 * Rates and dates come from Florida Commerce (minimum wage page, the "Florida's Minimum Wage, Updated
 * September 30, 2026" announcement, the 2026-2027 Notice to Employees poster and the 2000-2026 history
 * table), Florida Constitution Art. X s. 24, Fla. Stat. s. 448.110, and U.S. DOL WHD Fact Sheet #15.
 * Earlier tipped rates and the worked examples are computed with Florida Commerce's published formula
 * (minimum wage minus the fixed $3.02 tip credit). All sources fetched 2026-12-22.
 */
const faqItems = [
  {
    q: 'What is the tipped minimum wage in Florida in 2026?',
    a: 'Florida\'s tipped minimum wage is $11.98 an hour, effective September 30, 2026. Florida Commerce calculates it as the $15.00 state minimum wage minus the $3.02 tip credit. The employee\'s cash wage plus tips must still reach at least $15.00 for every hour worked.',
  },
  {
    q: 'When does the Florida tipped minimum wage change next?',
    a: 'Florida Commerce says the $15.00 minimum wage and $11.98 tipped wage are in effect from September 30, 2026 through December 31, 2027. Under the Florida Constitution, the state calculates an inflation-adjusted rate on September 30, 2027, and it takes effect on January 1, 2028. The new rate has not been published yet.',
  },
  {
    q: 'Does the Florida tip credit go up when the minimum wage goes up?',
    a: 'No. The Florida Constitution caps the tip credit at the federal tip credit allowed in 2003, which Florida Commerce lists as $3.02. When the minimum wage rises, the tipped cash wage rises by the same amount.',
  },
  {
    q: 'What happens if tips do not bring a server up to $15.00 an hour?',
    a: 'The employer must pay the difference. The tip credit can never be more than the tips the employee actually received, so a slow shift can cost the restaurant more than the $11.98 cash wage.',
  },
  {
    q: 'How is overtime calculated for tipped employees in Florida?',
    a: 'Under the federal rules Florida follows, overtime is figured on the full minimum wage, and the tip credit for an overtime hour cannot be larger than for a regular hour. At $15.00, time and a half is $22.50 an hour, so the cash wage for an overtime hour is at least $19.48 ($22.50 minus $3.02).',
  },
  {
    q: 'What is the penalty for paying below the Florida minimum wage?',
    a: 'An employee can sue for back wages plus the same amount again as liquidated damages, along with attorney\'s fees and costs. An employer found to have willfully violated the minimum wage also faces a $1,000 fine per violation, payable to the state. Claims can be brought up to four years later, or five years for willful violations.',
  },
];

export function FloridaTippedMinimumWagePage() {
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
          { name: 'Florida Tipped Minimum Wage', path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-22" dateModified="2026-12-22" />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            Florida reached its $15.00 minimum wage on September 30, 2026, the last step of the schedule voters approved in 2020. Here is the current tipped rate, when it changes next, and what it means for a restaurant's payroll.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> The Florida tipped minimum wage is $11.98 an hour, effective September 30, 2026. That is the $15.00 state minimum wage minus a fixed $3.02 tip credit, and tips must bring the employee to at least $15.00 an hour. Florida Commerce says both rates apply through December 31, 2027. The next change is an inflation adjustment the state calculates on September 30, 2027, which takes effect January 1, 2028.
            </p>
          </div>
          <p>
            Payroll going up faster than sales? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-22">Updated: December 22, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are the Current Florida Minimum Wage Rates?</h2>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Rate</th>
                    <th>Per hour</th>
                    <th>In effect</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Tipped employee cash wage</td>
                    <td>$11.98</td>
                    <td>Sept. 30, 2026 to Dec. 31, 2027</td>
                  </tr>
                  <tr>
                    <td>Florida minimum wage</td>
                    <td>$15.00</td>
                    <td>Sept. 30, 2026 to Dec. 31, 2027</td>
                  </tr>
                  <tr>
                    <td>Maximum tip credit</td>
                    <td>$3.02</td>
                    <td>Fixed at the 2003 federal tip credit</td>
                  </tr>
                  <tr>
                    <td>Overtime cash wage for a tipped employee</td>
                    <td>$19.48</td>
                    <td>$15.00 x 1.5, minus $3.02</td>
                  </tr>
                  <tr>
                    <td>Federal tipped cash wage (for comparison)</td>
                    <td>$2.13</td>
                    <td>Florida's higher rate applies in Florida</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Florida Commerce's 2026 notice puts it this way: the direct wage equals the minimum wage ($15.00) minus the 2003 tip credit ($3.02), or $11.98 an hour as of September 30, 2026.
            </p>
          </section>

          <section className="prose-block">
            <h2>When Does the Florida Tipped Minimum Wage Change Next?</h2>
            <p>
              Not on September 30, 2027. The yearly $1.00 steps ended when the minimum wage reached $15.00. Florida Commerce says the $15.00 rate (and so the $11.98 tipped rate) runs from September 30, 2026 to December 31, 2027.
            </p>
            <p>
              After that, the Florida Constitution (Article X, Section 24) says the state calculates an adjusted minimum wage on September 30, 2027 and every September 30 after, using the CPI-W inflation rate for the 12 months before September 1. Each adjusted rate is published and takes effect on the following January 1. So the next change is January 1, 2028, and the amount is not known yet. Florida law requires the new rate to be posted on the Florida Commerce and Department of Revenue websites by October 15.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Has the Florida Tipped Wage Changed Since 2021?</h2>
            <p>
              These are Florida Commerce's minimum wage periods. The tipped column is the minimum wage minus $3.02, the same formula the state uses:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Tipped cash wage</th>
                    <th>Minimum wage</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Sept. 30, 2026 to Dec. 31, 2027</td>
                    <td>$11.98</td>
                    <td>$15.00</td>
                  </tr>
                  <tr>
                    <td>Sept. 30, 2025 to Sept. 29, 2026</td>
                    <td>$10.98</td>
                    <td>$14.00</td>
                  </tr>
                  <tr>
                    <td>Sept. 30, 2024 to Sept. 29, 2025</td>
                    <td>$9.98</td>
                    <td>$13.00</td>
                  </tr>
                  <tr>
                    <td>Sept. 30, 2023 to Sept. 29, 2024</td>
                    <td>$8.98</td>
                    <td>$12.00</td>
                  </tr>
                  <tr>
                    <td>Sept. 30, 2022 to Sept. 29, 2023</td>
                    <td>$7.98</td>
                    <td>$11.00</td>
                  </tr>
                  <tr>
                    <td>Sept. 30, 2021 to Sept. 29, 2022</td>
                    <td>$6.98</td>
                    <td>$10.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="prose-block">
            <h2>How Does the Tip Credit Work in Florida?</h2>
            <p>
              Florida's Constitution lets employers count tips toward the minimum wage for tipped employees who meet the federal Fair Labor Standards Act (FLSA) rules for the tip credit, up to the 2003 federal tip credit. Under the FLSA, a tipped employee is one who customarily and regularly receives more than $30 a month in tips.
            </p>
            <p>
              Here is a server who works 30 hours in a week:
            </p>
            <ul>
              <li>Minimum the server must end up with: 30 x $15.00 = $450.00.</li>
              <li>Cash wage you pay: 30 x $11.98 = $359.40.</li>
              <li>Most you can count from tips: 30 x $3.02 = $90.60.</li>
              <li>If the server made only $60.00 in tips that week, you owe another $30.60, because the tip credit cannot exceed the tips actually received.</li>
            </ul>
            <p>
              Before you take the tip credit, the FLSA requires you to tell tipped employees the cash wage you pay, the tip credit you claim, that the credit cannot exceed their tips, that they keep all their tips except through a valid tip pool among employees who customarily receive tips, and that no tip credit applies unless they were told these rules. The notice can be oral or written. Our guides on the <Link to="/blog/restaurant-tip-credit-explained">tip credit</Link> and <Link to="/blog/restaurant-tip-sharing-guide">tip sharing rules</Link> go further.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Did the 2026 Increase Cost a Florida Restaurant?</h2>
            <p>
              The tipped cash wage rose $1.00 an hour on September 30, 2026, from $10.98 to $11.98. For one server working 30 hours a week, that is $30 more a week, or $1,560 over 52 weeks. For a restaurant with 10 servers on that schedule, it is $15,600 a year in cash wages, before the employer's payroll taxes on that pay. Non-tipped staff at the minimum went from $14.00 to $15.00, the same $1.00 an hour.
            </p>
            <p>
              Because the next adjustment is set by inflation and not by a fixed schedule, budget for a possible increase on January 1, 2028 but wait for the October 2027 announcement before changing menu prices. For ways to keep payroll covered through a slow stretch, see <Link to="/restaurant-payroll-funding-options">restaurant payroll funding options</Link> and the <Link to="/restaurant-labor-schedule-money-drains">labor scheduling money drains</Link> guide.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Notice Must Florida Employers Post?</h2>
            <p>
              Section 448.109 of the Florida Statutes requires employers who must pay the Florida minimum wage to post a minimum wage notice in a conspicuous and accessible place in each establishment. Florida Commerce publishes the current 2026-2027 notice in English, Spanish and Creole. Federal law also requires the federal minimum wage poster from the U.S. Department of Labor.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Happens if a Restaurant Underpays?</h2>
            <p>
              Under Article X, Section 24, an employee who wins a minimum wage claim recovers the unpaid wages plus the same amount again as liquidated damages, and is awarded attorney's fees and costs. A willful violation also carries a $1,000 fine per violation, payable to the state. The time limit to sue is four years, or five years for willful violations. Florida Commerce's notice adds that an employee must first notify the employer and give it 15 days to resolve the claim before suing. Retaliating against an employee for raising a minimum wage complaint is illegal.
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
              <li><a href="https://floridajobs.org/florida-minimum-wage" target="_blank" rel="noopener noreferrer">Florida Commerce, Florida Minimum Wage</a>, including "Florida's Minimum Wage, Updated September 30, 2026," the 2026-2027 Minimum Wage Notice to Employees, and the Florida Minimum Wage History 2000-2026 table (September 2026)</li>
              <li><a href="https://www.flsenate.gov/Laws/Constitution" target="_blank" rel="noopener noreferrer">Florida Constitution, Article X, Section 24</a> (Florida minimum wage)</li>
              <li><a href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&amp;URL=0400-0499/0448/Sections/0448.110.html" target="_blank" rel="noopener noreferrer">Florida Statutes s. 448.110</a> (Florida Minimum Wage Act)</li>
              <li><a href="https://www.dol.gov/agencies/whd/fact-sheets/15-tipped-employees-flsa" target="_blank" rel="noopener noreferrer">U.S. Department of Labor, Fact Sheet #15: Tipped Employees Under the FLSA</a></li>
              <li>All sources checked December 22, 2026. This page is general information, not legal advice.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Confirm every tipped employee is at $11.98 plus tips that reach $15.00, update your tip credit notice, and post the 2026-2027 Florida notice. If the higher payroll is squeezing cash before menu prices catch up, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
