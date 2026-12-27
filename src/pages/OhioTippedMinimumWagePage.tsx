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

const PATH = '/ohio-tipped-minimum-wage';
const H1 = 'Ohio Tipped Minimum Wage in 2026 and 2027';

/**
 * 2027 rates and rules come from the Ohio Department of Commerce 2027 Minimum Wage poster
 * (REV. 9/30/26). The tip-credit floor, CPI adjustment, records and damages come from Ohio
 * Constitution Article II, Section 34a. 2026 rates and Commerce's Sept. 30, 2026 announcement
 * wording come from Spectrum News (Sept. 30, 2026) and OHIO Today (Ohio University, Dec. 4,
 * 2026), both citing Commerce. Federal figures are from U.S. DOL Fact Sheet #15. Payroll
 * examples are computed. All sources fetched 2026-12-27.
 */
const faqItems = [
  {
    q: 'What is the tipped minimum wage in Ohio in 2026?',
    a: 'Ohio\'s tipped minimum wage is $5.50 an hour in 2026, half of the $11.00 state minimum wage. Tips must bring the employee to at least $11.00 for every hour worked. If they do not, the employer pays the difference.',
  },
  {
    q: 'What will the Ohio tipped minimum wage be on January 1, 2027?',
    a: 'On January 1, 2027, the tipped minimum wage rises to $5.70 an hour plus tips, and the non-tipped minimum wage rises to $11.40. The Ohio Department of Commerce announced the 3.5% increase on September 30, 2026, and its 2027 poster lists both rates.',
  },
  {
    q: 'How is the Ohio tipped wage calculated?',
    a: 'The Ohio Constitution lets an employer pay a tipped employee less than the minimum wage, but not less than half of it, if tips plus wages equal or exceed the full minimum. Half of $11.40 is $5.70. The minimum wage itself rises each year with inflation, announced September 30 and effective the next January 1.',
  },
  {
    q: 'Who counts as a tipped employee in Ohio?',
    a: 'Commerce defines a tipped employee as someone in an occupation where they customarily and regularly receive more than $30 a month in tips. Employers using the tip credit must be able to show that cash wages plus tips reach at least the full minimum wage.',
  },
  {
    q: 'Do small restaurants in Ohio have to pay the state minimum wage?',
    a: 'Not if they are under the gross receipts threshold. The 2027 Commerce poster says employers grossing less than $419,000 a year pay no less than the federal minimum wage of $7.25, and so do employees under age 16. Commerce\'s announcement, as quoted by Spectrum News, put the line at $420,000 or less, so check with Commerce if you are close.',
  },
  {
    q: 'What happens if an Ohio employer underpays the minimum wage?',
    a: 'Under the Ohio Constitution, the employer owes the back wages plus damages of an additional two times the back wages, and must also pay the employee\'s costs and reasonable attorney\'s fees. Employers must keep pay and hours records for at least three years after the employee\'s last day.',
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

export function OhioTippedMinimumWagePage() {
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
          { name: 'Ohio Tipped Minimum Wage', path: PATH },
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
            Ohio ties its tipped wage to half the state minimum wage, and the minimum wage moves with inflation every January 1. The 2027 rates are set. Here are the current and 2027 numbers from the Department of Commerce, the rules behind them, and what the change costs per server.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> Ohio's tipped minimum wage is $5.50 an hour in 2026 and rises to $5.70 an hour on January 1, 2027, half the new $11.40 state minimum wage. Tips plus the cash wage must reach the full $11.40 for every hour, or the employer pays the difference. Employers grossing less than $419,000 a year, and workers under 16, follow the federal $7.25 minimum instead.
            </p>
          </div>
          <p>
            Payroll going up faster than sales? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are Ohio's Minimum Wage Rates?</h2>
            <p>
              The 2027 rates are from the Department of Commerce's 2027 Minimum Wage poster. The 2026 rates are as reported from Commerce's announcements (checked December 27, 2026):
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Effective</th>
                    <th>Non-tipped</th>
                    <th>Tipped</th>
                    <th>Tips needed</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Jan. 1, 2026</td>
                    <td>$11.00</td>
                    <td>$5.50</td>
                    <td>$5.50</td>
                  </tr>
                  <tr>
                    <td>Jan. 1, 2027</td>
                    <td>$11.40</td>
                    <td>$5.70</td>
                    <td>$5.70</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              "Tips needed" is the hourly tips the employee must actually receive for you to pay the tipped rate. Because Ohio's tipped wage is half the minimum, the tip credit is the other half and grows each year along with the cash wage. Commerce called the 2027 change a 3.5% increase.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Is Ohio's Tipped Wage Set?</h2>
            <p>
              Article II, Section 34a of the Ohio Constitution sets the rules:
            </p>
            <ul>
              <li>An employer may pay a tipped employee less than the minimum wage, but not less than half of it, if tips plus wages equal or exceed the full minimum wage.</li>
              <li>On September 30 each year, the state minimum wage rises by the prior 12 months' inflation (CPI), rounded to the nearest five cents, effective the next January 1.</li>
              <li>Employees of businesses under the gross receipts threshold, and employees under 16, are paid the federal minimum instead. The threshold also rises each year with CPI.</li>
            </ul>
            <p>
              Commerce's poster defines a tipped employee as someone in an occupation where they customarily and regularly receive more than $30 a month in tips. If you use the tip credit, you must be able to show that cash wages plus tips reach at least the full minimum wage.
            </p>
          </section>

          <section className="prose-block">
            <h2>Does the Ohio Minimum Wage Apply to Small Restaurants?</h2>
            <p>
              It depends on your annual gross receipts. The 2027 Commerce poster says employers who gross less than $419,000 pay no less than the federal minimum wage of $7.25 an hour. Commerce's September 30, 2026 announcement, as quoted by Spectrum News, used "$420,000 or less" for 2027 and gave $405,000 as the 2026 threshold. The poster and the announcement differ by $1,000, so if your receipts are close to that line, confirm with Commerce. Under the federal Fair Labor Standards Act, the tipped cash wage floor is $2.13 an hour with a maximum tip credit of $5.12.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Records and Overtime Rules Apply?</h2>
            <p>
              The poster requires overtime at one and one-half times the employee's rate for hours over 40 in a workweek, except for employers grossing less than $150,000 a year. You must keep records for at least three years showing each employee's name, address, occupation, rate of pay, amount paid each pay period, and hours worked each day and week. The Constitution adds that the records must be kept for at least three years after the employee's last day. If you underpay, the employee can recover the back wages plus an additional two times that amount, along with costs and reasonable attorney's fees.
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
                    <td>$165.00</td>
                    <td>$171.00</td>
                  </tr>
                  <tr>
                    <td>Minimum total pay</td>
                    <td>$330.00</td>
                    <td>$342.00</td>
                  </tr>
                  <tr>
                    <td>Tips needed</td>
                    <td>$165.00</td>
                    <td>$171.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The cash wage goes up $6.00 a week for that server, or $312 a year before payroll taxes. Ten servers on similar hours add about $3,120 a year. A slow week can cost more than the raise: if that server gets only $150 in tips in a 2027 week, the total is $321, so you owe another $21 to reach $342.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Restaurants Absorb Higher Labor Costs?</h2>
            <p>
              Most owners review menu prices and scheduling together. If payroll lands before the money does, see <Link to="/restaurant-payroll-funding">restaurant payroll funding</Link> and what to do when you <Link to="/cant-make-restaurant-payroll">can't make restaurant payroll</Link>. In a neighboring state? See the <Link to="/michigan-tipped-minimum-wage">Michigan tipped minimum wage</Link> and the <Link to="/pennsylvania-liquor-license-cost">Pennsylvania liquor license cost</Link> guides.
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
              <li><a href="https://dam.assets.ohio.gov/image/upload/com.ohio.gov/DICO/WageAndHour/2027_Minumum_Wage_Poster.pdf" target="_blank" rel="noopener noreferrer">Ohio Department of Commerce, 2027 Minimum Wage poster</a> (REV. 9/30/26): $11.40 non-tipped, $5.70 plus tips, $30/month tipped test, under-$419,000 and under-16 rule, $7.25 federal rate, overtime and $150,000 exception, three-year records</li>
              <li><a href="https://codes.ohio.gov/ohio-constitution/section-2.34a" target="_blank" rel="noopener noreferrer">Ohio Constitution, Article II, Section 34a</a>: not less than half the minimum for tipped employees, September 30 CPI adjustment effective January 1, gross receipts threshold indexing, under-16 rule, records, two times back wages</li>
              <li><a href="https://spectrumnews1.com/oh/columbus/news/2026/09/30/ohio-s-minimum-wage-set-to-increase-3-5--next-year" target="_blank" rel="noopener noreferrer">Spectrum News, "Ohio's minimum wage set to increase 3.5% next year"</a> (September 30, 2026): 2026 rates $11.00 and $5.50, 2026 threshold $405,000, Commerce quote on $420,000 for 2027</li>
              <li><a href="https://www.ohio.edu/news/2026/12/minimum-wage-increases-jan-1-2027" target="_blank" rel="noopener noreferrer">OHIO Today, Ohio University, "Minimum wage increases Jan. 1, 2027"</a> (December 4, 2026): 2026 and 2027 rates, citing the Commerce release</li>
              <li><a href="https://www.dol.gov/agencies/whd/fact-sheets/15-tipped-employees-flsa" target="_blank" rel="noopener noreferrer">U.S. Department of Labor, Fact Sheet #15</a>: federal $2.13 cash wage and $5.12 maximum tip credit</li>
              <li>All sources checked December 27, 2026. Weekly cost figures are our own arithmetic.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Update your payroll system to $5.70 and $11.40 before the first pay period of 2027, put up the 2027 Commerce poster, and check that your tip records show each tipped employee reaching the full minimum every week. If the increase squeezes cash before sales catch up, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
