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

const PATH = '/illinois-tipped-minimum-wage';
const H1 = 'Illinois Tipped Minimum Wage in 2026 and 2027';

/**
 * State rates and the 40% gratuity allowance come from the Illinois Department of Labor minimum
 * wage page and the Minimum Wage Law, 820 ILCS 105/4 (ilga.gov). Chicago rates come from the City
 * of Chicago minimum wage information page (as of July 1, 2026) and the Mayor's Office release of
 * October 6, 2023 on the One Fair Wage ordinance. HB 2982 status comes from the ILGA bill status
 * page. Payroll examples are computed. All sources fetched 2026-12-28.
 */
const faqItems = [
  {
    q: 'What is the tipped minimum wage in Illinois?',
    a: 'The Illinois tipped minimum wage is $9.00 an hour. Employers may pay tipped workers 60% of the $15.00 state minimum wage, which means a tip credit of up to $6.00 an hour. Tips must bring the worker to at least $15.00 for every hour, or the employer pays the difference.',
  },
  {
    q: 'Will the Illinois tipped minimum wage change on January 1, 2027?',
    a: 'No change is scheduled. The Minimum Wage Law sets the adult rate at $15 an hour on and after January 1, 2025, with no later step, so the state rate stays $15.00 and the tipped rate stays $9.00 on January 1, 2027. Chicago and some other cities set their own higher rates.',
  },
  {
    q: 'Is Illinois getting rid of the tip credit?',
    a: 'Not statewide, as of December 28, 2026. House Bill 2982 would have ended the tip credit on July 1, 2027, but its last action was April 11, 2025, when it was sent back to the House Rules Committee. Chicago is a different story: its One Fair Wage ordinance, approved in October 2023, phases out the city\'s tipped subminimum wage over five years.',
  },
  {
    q: 'What is the tipped minimum wage in Chicago?',
    a: 'As of July 1, 2026, the Chicago minimum wage is $17.05 an hour and the tipped minimum wage is $12.96 an hour for employers with 4 or more employees. If wages plus tips fall short of $17.05, the employer must make up the difference. Chicago\'s rates change each July 1.',
  },
  {
    q: 'What is the tipped wage for workers under 18 in Illinois?',
    a: 'Workers under 18 who have worked no more than 650 hours for the employer in the calendar year have a $13.00 minimum. The gratuity allowance is up to 40% of the applicable minimum wage, so their tipped cash wage works out to $7.80 an hour. Tips must still bring them to $13.00.',
  },
  {
    q: 'What does an Illinois employer have to prove to use the tip credit?',
    a: 'The law says the employer must provide substantial evidence that the tips claimed, up to 40% of the minimum wage, were actually received by the employee in that period and that none of the tips went back to the employer. Keep tip records for every pay period.',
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

export function IllinoisTippedMinimumWagePage() {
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
          { name: 'Illinois Tipped Minimum Wage', path: PATH },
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
            Illinois sets its tipped wage as a percentage of the state minimum wage, and the state minimum has been $15.00 since January 1, 2025. Chicago runs its own, higher schedule. Here are the state and Chicago numbers, what the law requires before you take a tip credit, and where the push to end the tip credit stands.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> The Illinois tipped minimum wage is $9.00 an hour, 60% of the $15.00 state minimum wage, and no change is scheduled for January 1, 2027. Tips plus the $9.00 cash wage must reach $15.00 for every hour, or you pay the difference. Chicago is higher: $12.96 tipped and $17.05 regular since July 1, 2026, for employers with 4 or more employees. A statewide bill to end the tip credit has stalled.
            </p>
          </div>
          <p>
            Payroll going up faster than sales? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-28">Updated: December 28, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are the Illinois Minimum Wage Rates for Tipped Workers?</h2>
            <p>
              These are the rates from the Illinois Department of Labor and the City of Chicago (checked December 28, 2026):
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Where</th>
                    <th>Regular</th>
                    <th>Tipped</th>
                    <th>Tip credit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Illinois, 2026</td>
                    <td>$15.00</td>
                    <td>$9.00</td>
                    <td>$6.00</td>
                  </tr>
                  <tr>
                    <td>Illinois, Jan. 1, 2027</td>
                    <td>$15.00</td>
                    <td>$9.00</td>
                    <td>$6.00</td>
                  </tr>
                  <tr>
                    <td>Under 18 (650-hour rule)</td>
                    <td>$13.00</td>
                    <td>$7.80</td>
                    <td>$5.20</td>
                  </tr>
                  <tr>
                    <td>Chicago, from July 1, 2026</td>
                    <td>$17.05</td>
                    <td>$12.96</td>
                    <td>$4.09</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The under-18 row applies to workers under 18 who have worked no more than 650 hours for you in the calendar year; their tipped rate is our arithmetic (60% of $13.00). The Chicago tip credit is the gap between the two Chicago rates. Chicago's rates apply to employers with 4 or more employees.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Does the Illinois Tip Credit Work?</h2>
            <p>
              Section 4(c) of the Minimum Wage Law lets an employer of a tipped worker take an allowance for gratuities of up to 40% of the applicable minimum wage. The Department of Labor puts it the other way around: you may pay 60% of the minimum wage to employees who receive tips. On a $15.00 minimum, that is a $9.00 cash wage and a $6.00 credit.
            </p>
            <ul>
              <li>The job has to be one where tips have customarily and usually been part of the pay.</li>
              <li>You must be able to give substantial evidence that the employee actually received the tips you are counting, in that pay period.</li>
              <li>No part of those tips can be returned to you.</li>
              <li>If tips plus the cash wage fall short of $15.00 an hour, you pay the difference.</li>
            </ul>
            <p>
              Overtime is due after 40 hours a week at time and one-half the regular rate, per the Department of Labor. For how service charges differ from tips, see our guide to <Link to="/restaurant-service-charge">service charges vs. tips</Link>.
            </p>
          </section>

          <section className="prose-block">
            <h2>Is Illinois Phasing Out the Tip Credit?</h2>
            <p>
              Not at the state level. House Bill 2982 in the 104th General Assembly would have ended the employer tip allowance on and after July 1, 2027. The ILGA bill status page shows it passed a House committee in March 2025, then on April 11, 2025, it was re-referred to the Rules Committee, and nothing has happened since. Until a bill passes and is signed, the 60% rule stays in place.
            </p>
            <p>
              Chicago did act. The City Council approved the One Fair Wage ordinance on October 6, 2023, to phase out the city's subminimum wage for tipped workers over five years. That is why Chicago's tipped rate ($12.96) sits much closer to its regular rate ($17.05) than the state's does. If you operate in Chicago, check the city's Office of Labor Standards each spring before the July 1 change.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does a Tipped Server Cost Per Week?</h2>
            <p>
              Take a server who works 30 hours a week:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>30 hrs/week</th>
                    <th>Illinois</th>
                    <th>Chicago</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Cash wage you pay</td>
                    <td>$270.00</td>
                    <td>$388.80</td>
                  </tr>
                  <tr>
                    <td>Minimum total pay</td>
                    <td>$450.00</td>
                    <td>$511.50</td>
                  </tr>
                  <tr>
                    <td>Tips needed</td>
                    <td>$180.00</td>
                    <td>$122.70</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              A Chicago server costs $118.80 more per 30-hour week in cash wages than one elsewhere in Illinois, or about $6,178 a year before payroll taxes. Slow weeks matter too: outside Chicago, if that server gets only $150 in tips, the total is $420, so you owe another $30 to reach $450.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Restaurants Absorb Higher Labor Costs?</h2>
            <p>
              Most owners look at menu prices and scheduling together. The <Link to="/menu-price-calculator">menu price calculator</Link> and our <Link to="/prime-cost">prime cost guide</Link> show how labor and food cost add up. If payroll lands before the money does, see <Link to="/restaurant-payroll-funding">restaurant payroll funding</Link> and what to do when you <Link to="/cant-make-restaurant-payroll">can't make restaurant payroll</Link>. In a neighboring state? See the <Link to="/michigan-tipped-minimum-wage">Michigan tipped minimum wage</Link> guide.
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
              <li><a href="https://labor.illinois.gov/laws-rules/fls/minimum-wage-law.html" target="_blank" rel="noopener noreferrer">Illinois Department of Labor, Minimum Wage Law</a>: $15.00 adult rate, $9 tipped rate (60% of minimum), $13 youth rate, overtime after 40 hours</li>
              <li><a href="https://www.ilga.gov/Documents/legislation/ilcs/documents/082001050K4.htm" target="_blank" rel="noopener noreferrer">Illinois Minimum Wage Law, 820 ILCS 105/4</a>: $15 on and after January 1, 2025; youth $13 and 650-hour rule; gratuity allowance up to 40% and the substantial-evidence requirement</li>
              <li><a href="https://www.ilga.gov/ftp/legislation/104/BillStatus/HTML/10400HB2982.html" target="_blank" rel="noopener noreferrer">Illinois General Assembly, HB 2982 bill status</a>: proposed end of the tip allowance on July 1, 2027; last action April 11, 2025 (re-referred to Rules Committee)</li>
              <li><a href="https://www.chicago.gov/city/en/depts/bacp/supp_info/minimumwageinformation.html" target="_blank" rel="noopener noreferrer">City of Chicago, Minimum Wage Information</a>: $17.05 and $12.96 tipped as of July 1, 2026, employers with 4 or more employees</li>
              <li><a href="https://www.chicago.gov/city/en/depts/mayor/press_room/press_releases/2023/october/one-fair-wage-approved.html" target="_blank" rel="noopener noreferrer">City of Chicago, "One Fair Wage Ordinance Approved by City Council"</a> (October 6, 2023): five-year phase-out of the tipped subminimum wage</li>
              <li>All sources checked December 28, 2026. Under-18 tipped rate and weekly cost figures are our own arithmetic.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Confirm your payroll system uses $9.00 and $15.00 for 2027 (or the Chicago rates if you are in the city), keep weekly tip records for every tipped employee, and watch for Chicago's July 1 update. If labor costs squeeze cash before sales catch up, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
