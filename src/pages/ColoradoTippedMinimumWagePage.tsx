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

const PATH = '/colorado-tipped-minimum-wage';
const H1 = 'Colorado Tipped Minimum Wage in 2026 and 2027';

/**
 * Rates come from the Colorado Department of Labor and Employment (CDLE) Division of Labor
 * Standards and Statistics: the Aug. 13, 2026 press release ($15.71 / $12.69 for 2027) and the
 * state and local minimum wage table on cdle.colorado.gov/dlss (2025-2027, with tip credits).
 * Denver figures are confirmed on Denver Labor's minimum wage page. Tip-credit rules come from
 * CDLE INFO #3C (Dec. 18, 2025) and the CDLE fact sheet on COMPS Order #41 (Dec. 23, 2026).
 * The Governor's office release on the 2022 increase shows the January 1 annual adjustment under
 * Colo. Const. art. XVIII, sec. 15. Payroll examples are computed. All sources fetched 2026-12-27.
 */
const faqItems = [
  {
    q: 'What is the tipped minimum wage in Colorado in 2026?',
    a: 'Colorado\'s tipped minimum wage is $12.14 an hour in 2026, which is $3.02 below the $15.16 state minimum wage. Tips must make up at least that $3.02 so the employee earns $15.16 or more for every hour. Cities with their own minimum wage, such as Denver, have higher tipped rates.',
  },
  {
    q: 'What will the Colorado tipped minimum wage be in 2027?',
    a: 'From January 1, 2027, the state tipped minimum wage is $12.69 an hour and the full minimum wage is $15.71, a 3.6% increase. CDLE announced both rates on August 13, 2026. The tip credit stays at $3.02.',
  },
  {
    q: 'What is the Denver tipped minimum wage for 2027?',
    a: 'Denver\'s tipped minimum wage for food and beverage workers is $16.82 an hour from January 1, 2027, $3.02 below Denver\'s $19.84 minimum wage. In 2026 the rates are $16.27 and $19.29. Denver allows the tip credit only in the food and beverage industry.',
  },
  {
    q: 'What is the maximum tip credit in Colorado?',
    a: 'The Colorado Constitution caps the tip credit at $3.02 an hour, so you can never pay more than $3.02 below the full minimum wage, however high tips are. A local government with a higher minimum wage can allow a larger tip credit. Edgewater is the example: its 2027 tipped rate is $13.69 against a $19.84 minimum.',
  },
  {
    q: 'Can a Colorado restaurant use a service charge for the tip credit?',
    a: 'No. CDLE says mandatory charges such as a 20% service charge are not tips, so they cannot be used to pay the tipped rate. You can use service charge money to fund wages. From January 1, 2027, COMPS Order #41 says a charge counts as a tip when a reasonable customer would believe it goes to the employee for their service.',
  },
  {
    q: 'Can cooks share in the tip pool in Colorado?',
    a: 'They can, but only if you give up the tip credit. CDLE says that if you require tip sharing with untipped staff such as cooks or dishwashers, you cannot claim a tip credit for anyone in the pool and must pay everyone the full minimum wage. Owners, managers and supervisors can never share in a tip pool.',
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

export function ColoradoTippedMinimumWagePage() {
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
          { name: 'Colorado Tipped Minimum Wage', path: PATH },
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
            Colorado's tipped wage moves every January 1 with inflation, and Denver, Edgewater and Boulder set their own. New tip and service charge rules also start January 1, 2027. Here are the state and local rates from CDLE, the rules for using the tip credit, and what the change costs per server.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> Colorado's tipped minimum wage is $12.14 an hour in 2026 and $12.69 from January 1, 2027. That is $3.02 below the full state minimum of $15.16 in 2026 and $15.71 in 2027, and tips must cover the gap. In Denver the tipped rate for food and beverage workers is $16.27 in 2026 and $16.82 from January 1, 2027, against a $19.84 minimum. If tips fall short in a workweek, the employer pays the difference.
            </p>
          </div>
          <p>
            Payroll going up faster than sales? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are Colorado's Tipped Minimum Wage Rates?</h2>
            <p>
              These are CDLE's published state and local rates (checked December 27, 2026). The tipped rate is the lowest cash wage you can pay when tips make up the rest. The 2027 rates apply from January 1, 2027:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Where</th>
                    <th>2026 full</th>
                    <th>2026 tipped</th>
                    <th>2027 full</th>
                    <th>2027 tipped</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Colorado (no local minimum)</td>
                    <td>$15.16</td>
                    <td>$12.14</td>
                    <td>$15.71</td>
                    <td>$12.69</td>
                  </tr>
                  <tr>
                    <td>Denver</td>
                    <td>$19.29</td>
                    <td>$16.27</td>
                    <td>$19.84</td>
                    <td>$16.82</td>
                  </tr>
                  <tr>
                    <td>Edgewater</td>
                    <td>$18.17</td>
                    <td>$13.50</td>
                    <td>$19.84</td>
                    <td>$13.69</td>
                  </tr>
                  <tr>
                    <td>Boulder County (unincorporated only)</td>
                    <td>$16.82</td>
                    <td>$13.80</td>
                    <td>$17.43</td>
                    <td>$14.41</td>
                  </tr>
                  <tr>
                    <td>City of Boulder</td>
                    <td>$16.82</td>
                    <td>$13.80</td>
                    <td>$18.17</td>
                    <td>$15.15</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The state rate rose 3.6% for 2027, and CDLE notes it is 41.5% above the 2019 minimum of $11.10. Colorado indexes its rate to the CPI-U, while Denver uses the CPI-W. Edgewater is the one city in the table with a tip credit above $3.02: $4.67 in 2026 and $6.15 in 2027 by our math. Denver, Edgewater and Boulder (city and county) allow the tip credit only for food and beverage workers.
            </p>
          </section>

          <section className="prose-block">
            <h2>When Can a Colorado Employer Pay the Tipped Wage?</h2>
            <p>
              CDLE's INFO #3C sets out the limits. You can pay the tipped rate only when all of these hold:
            </p>
            <ul>
              <li>The worker is a "tipped employee," meaning they regularly receive more than $1.64 an hour in tips.</li>
              <li>The cash wage is no more than $3.02 below the full minimum (more only where a local law allows it), no matter how high tips are.</li>
              <li>Cash wage plus tips reaches the full minimum wage in each workweek. If not, you add the difference in that pay period.</li>
              <li>The credit comes from real tips, not mandatory charges like a service charge.</li>
              <li>You do not take tips away: no sharing with managers or owners, and no using tips for card processing fees or other business costs.</li>
            </ul>
            <p>
              Side work has limits too. Non-tipped duties must directly support the tipped work, such as refilling condiments or setting tables, not cleaning bathrooms. They also cannot take more than 20% of the employee's weekly hours or run more than 30 minutes at a stretch. Time beyond that is paid at the full minimum wage.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Changes for Tips on January 1, 2027?</h2>
            <p>
              CDLE adopted COMPS Order #41 on November 11, 2026, and it takes effect January 1, 2027. The main changes for restaurants:
            </p>
            <ul>
              <li><strong>New definition of a tip:</strong> a payment is a tip if a reasonable customer would believe it goes to the employee for their service. The label you give a charge does not decide it, so some "mandatory service charges" can count as tips.</li>
              <li><strong>Tip pool disclosures:</strong> employees in a tip pool must get written or electronic access to their tip information.</li>
              <li><strong>Notices:</strong> customers must be told in writing about tip sharing before they decide on a tip, and employees must get written notice of how the pool is split.</li>
            </ul>
            <p>
              Separately, House Bill 25-1090 requires food and beverage businesses that charge a mandatory service charge to give customers a clear and conspicuous description of how it is distributed. CDLE says that if you use and distribute a service charge the way you described it to customers, it will not treat the charge as a tip.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Does Overtime Work for Tipped Employees?</h2>
            <p>
              Colorado requires overtime after 40 hours in a week or 12 hours in a day or shift. For a tipped employee, the overtime rate is time-and-a-half of the full minimum wage, and the tip credit then lowers it by up to $3.02. CDLE's 2026 example: $22.74 an hour for statewide overtime, or $19.72 with the tip credit. In Denver it is $28.94, or $25.92 with the tip credit. Apply the same method to the 2027 rates.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does the 2027 Increase Cost a Restaurant?</h2>
            <p>
              Take a server who works 30 hours a week at the tipped rate:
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
                    <td>Statewide cash wage</td>
                    <td>$364.20</td>
                    <td>$380.70</td>
                  </tr>
                  <tr>
                    <td>Denver cash wage</td>
                    <td>$488.10</td>
                    <td>$504.60</td>
                  </tr>
                  <tr>
                    <td>Tips needed (any city with a $3.02 credit)</td>
                    <td>$90.60</td>
                    <td>$90.60</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Because the tip credit is fixed at $3.02, the whole increase lands on the cash wage: $16.50 more a week for that server, or $858 a year before payroll taxes. Ten servers on similar hours add about $8,580 a year. On a slow week, CDLE's own example shows the gap is yours: if tips fall to $2.00 an hour, you add $1.02 an hour so the total reaches the full minimum.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Restaurants Absorb Higher Labor Costs?</h2>
            <p>
              Most owners review menu prices and scheduling together. If payroll lands before the money does, see <Link to="/restaurant-payroll-funding">restaurant payroll funding</Link> and what to do when you <Link to="/cant-make-restaurant-payroll">can't make restaurant payroll</Link>. Running a bar? See <Link to="/bar-financing">bar financing</Link>. In another state? Compare the <Link to="/florida-tipped-minimum-wage">Florida tipped minimum wage</Link> and the <Link to="/michigan-tipped-minimum-wage">Michigan tipped minimum wage</Link>.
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
              <li><a href="https://cdle.colorado.gov/press-releases/press-release-colorado-minimum-wage-will-increase-to-1571/hour-in-2027" target="_blank" rel="noopener noreferrer">CDLE press release, "Colorado Minimum Wage will Increase to $15.71/hour in 2027"</a> (August 13, 2026): $15.71 and $12.69, 3.6% increase, $11.10 in 2019, CPI-U vs. CPI-W</li>
              <li><a href="https://cdle.colorado.gov/dlss" target="_blank" rel="noopener noreferrer">CDLE Division of Labor Standards and Statistics</a>: state and local minimum wage table for 2025, 2026 and 2027 with tip credits</li>
              <li><a href="https://denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Auditors-Office/Denver-Labor/Citywide-Minimum-Wage/Minimum-Wage" target="_blank" rel="noopener noreferrer">Denver Labor, Denver's Minimum Wage</a>: $19.29 in 2026, $19.84 from January 1, 2027, $16.27 tipped with $3.02 credit, food and beverage only</li>
              <li><a href="https://cdle.colorado.gov/sites/cdle/files/info_%233c_tips_gratuities%29_and_tipped_employees_under_colorado_wage_law_12.18.25.pdf" target="_blank" rel="noopener noreferrer">CDLE, INFO #3C: Tips and Tipped Employees</a> (December 18, 2025): $3.02 cap, $1.64 tipped-employee test, workweek make-up rule and example, service charges, tip pools, 80/20 and 30-minute rule, overtime examples, local food-and-beverage limits, Edgewater $4.67</li>
              <li><a href="https://cdle.colorado.gov/sites/g/files/lrnvjt4661/files/fact_sheet_clarifications_and_changes_about_tips%2C_service_charges%2C_and_tip_pools_under_comps_order_%2341_12.23.26.pdf" target="_blank" rel="noopener noreferrer">CDLE, Fact Sheet on COMPS Order #41</a> (December 23, 2026): adopted November 11, 2026, effective January 1, 2027; reasonable-customer tip definition; tip pool disclosures; HB 25-1090</li>
              <li><a href="https://governorsoffice.colorado.gov/news/6971-new-colorado-minimum-wage-goes-effect-jan-1" target="_blank" rel="noopener noreferrer">Colorado Governor's Office, "New Colorado Minimum Wage Goes Into Effect Jan. 1"</a>: January 1 annual CPI adjustment under Colo. Const. art. XVIII, sec. 15</li>
              <li>All sources checked December 27, 2026. Weekly cost figures and the Edgewater 2027 tip credit are our own arithmetic.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Update payroll to $12.69 and $15.71 (or your city's rates) before the first pay period of 2027, check that your tip pool notices meet the new COMPS Order #41 rules, and review how any service charge is described to guests. If the increase squeezes cash before sales catch up, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
