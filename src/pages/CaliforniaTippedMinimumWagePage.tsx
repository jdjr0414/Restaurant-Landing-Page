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

const PATH = '/california-tipped-minimum-wage';
const H1 = 'California Tipped Minimum Wage in 2026 and 2027';

/**
 * State rates and the no-tip-credit rule come from the California Department of Industrial
 * Relations (DIR) minimum wage FAQ and DIR news release 2026-66 (Aug. 13, 2026); the Governor's
 * July 31, 2026 release confirms $17.40. Fast food rules come from DIR's Fast Food Minimum Wage
 * FAQ. Local rates come only from official city pages: San Diego City Attorney release (Sept. 30,
 * 2026), sf.gov Minimum Wage Ordinance page, and the City of Los Angeles wage page. The federal
 * $2.13 figure is from U.S. DOL Fact Sheet #15. Payroll examples are computed.
 * All sources fetched 2026-12-27.
 */
const faqItems = [
  {
    q: 'Does California have a tipped minimum wage?',
    a: 'No. California does not allow a tip credit, so there is no lower cash wage for servers or bartenders. DIR says an employer may not use an employee\'s tips as a credit toward the minimum wage. Tipped workers get the full minimum wage for every hour, and their tips on top.',
  },
  {
    q: 'What is the California minimum wage for servers in 2026?',
    a: 'Servers in California must be paid at least $16.90 an hour in 2026, the same as every other covered worker, for employers of any size. If the restaurant is in a city or county with a higher local minimum, the higher rate applies. Tips do not reduce that amount.',
  },
  {
    q: 'What will the California minimum wage be on January 1, 2027?',
    a: 'It rises to $17.40 an hour on January 1, 2027 for all employers, regardless of size. The Department of Finance certified the increase on July 31, 2026, and DIR announced it on August 13, 2026. The salary needed for most overtime exemptions rises to $72,384 a year at the same time.',
  },
  {
    q: 'Do fast food workers in California get $20 an hour?',
    a: 'Covered fast food workers have been owed at least $20.00 an hour since April 1, 2024 under AB 1228. Coverage applies to limited-service restaurants that are part of a chain with at least 60 establishments nationwide, with some exemptions such as certain bakeries. A Fast Food Council can set future increases.',
  },
  {
    q: 'Which California cities have a higher minimum wage than the state?',
    a: 'Several do. San Diego rises to $18.35 on January 1, 2027. San Francisco has been $19.61 since July 1, 2026, and the City of Los Angeles has been $18.42 since July 1, 2026. DIR points employers to a UC Berkeley list of local rates and tells them to pay whichever rate is highest.',
  },
  {
    q: 'Can a California restaurant pay a tipped worker $2.13 an hour?',
    a: 'No. The $2.13 cash wage is the federal floor under the Fair Labor Standards Act for states that allow a tip credit. When state and federal law differ, DIR says employers must follow the stricter standard, and California\'s full minimum wage with no tip credit is stricter.',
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

export function CaliforniaTippedMinimumWagePage() {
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
          { name: 'California Tipped Minimum Wage', path: PATH },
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
            If you are used to the tipped wage in other states, California works differently: there is no lower rate for tipped staff. The state minimum goes up on January 1, 2027, and some cities set their own higher rates. Here are the official numbers, with dates.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> California has no tipped minimum wage. Employers may not count tips toward the minimum wage, so servers and bartenders must get the full rate: $16.90 an hour in 2026 and $17.40 an hour from January 1, 2027, for employers of every size. Some cities set higher rates, such as San Diego at $18.35 from January 1, 2027. Covered fast food chains pay at least $20.00. Tips are paid on top of the wage.
            </p>
          </div>
          <p>
            Payroll going up faster than sales? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>Does California Allow a Tip Credit?</h2>
            <p>
              No. DIR's minimum wage FAQ asks whether an employer can use tips as a credit toward the minimum wage, and the answer is "No." In most states a restaurant can pay a tipped worker a lower cash wage and let tips make up the rest. Under federal law that cash wage can be as low as $2.13 an hour. In California every hour is paid at the full minimum wage, and tips are extra.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Is the California Minimum Wage in 2026 and 2027?</h2>
            <p>
              These are DIR's statewide rates, which apply to all employers regardless of size (checked December 27, 2026):
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Effective</th>
                    <th>Minimum wage</th>
                    <th>Tipped worker cash wage</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Jan. 1, 2026</td>
                    <td>$16.90</td>
                    <td>$16.90 (no tip credit)</td>
                  </tr>
                  <tr>
                    <td>Jan. 1, 2027</td>
                    <td>$17.40</td>
                    <td>$17.40 (no tip credit)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              California adjusts the statewide rate each year for inflation. The Department of Finance certified the 2027 increase on July 31, 2026. The minimum wage also sets the salary floor for most overtime exemptions: two times the state minimum for a 40-hour week. DIR puts that at $72,384 a year from January 1, 2027. At the 2026 rate the same formula gives $70,304. Learners can be paid 85% of the minimum wage during their first 160 hours in a new occupation.
            </p>
          </section>

          <section className="prose-block">
            <h2>Which California Cities Have a Higher Minimum Wage?</h2>
            <p>
              When a city or county sets a higher rate, you pay the higher one. These three come from each city's own official page; other cities have their own ordinances:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>City</th>
                    <th>Rate</th>
                    <th>Effective</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>San Diego</td>
                    <td>$17.75, then $18.35</td>
                    <td>$18.35 from Jan. 1, 2027</td>
                  </tr>
                  <tr>
                    <td>San Francisco</td>
                    <td>$19.61</td>
                    <td>Since July 1, 2026</td>
                  </tr>
                  <tr>
                    <td>City of Los Angeles</td>
                    <td>$18.42</td>
                    <td>Since July 1, 2026</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              San Diego's rate covers adult and minor employees who work at least two hours in a week inside city limits, and the city says tips and gratuities do not count toward it. San Francisco and Los Angeles adjust their rates each year by inflation. Los Angeles changes on July 1 and has a separate citywide minimum wage for hotel workers. DIR points employers to a list of local minimum wages kept by the UC Berkeley Labor Center, which DIR says it does not verify, so confirm your city's rate on its own website.
            </p>
          </section>

          <section className="prose-block">
            <h2>Who Gets the $20 Fast Food Minimum Wage?</h2>
            <p>
              Since April 1, 2024, AB 1228 has required at least $20.00 an hour for covered fast food restaurant employees. DIR says the restaurant must be a limited-service restaurant, where customers order and pay before eating, and part of a chain with at least 60 establishments nationwide. Some locations are exempt, such as a bakery that makes and sells bread on site. The law also created a Fast Food Council that can raise the rate. A restaurant with table service does not fit DIR's limited-service definition, so it follows the state or local minimum instead.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does a Server Cost Per Week in California?</h2>
            <p>
              Take a server who works 30 hours a week. With no tip credit, the wage you pay does not change with tips:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>30 hrs/week</th>
                    <th>Wage you pay</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>State rate, 2026 ($16.90)</td>
                    <td>$507.00</td>
                  </tr>
                  <tr>
                    <td>State rate, 2027 ($17.40)</td>
                    <td>$522.00</td>
                  </tr>
                  <tr>
                    <td>San Diego, 2027 ($18.35)</td>
                    <td>$550.50</td>
                  </tr>
                  <tr>
                    <td>For comparison: federal tipped cash wage ($2.13)</td>
                    <td>$63.90</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The state increase adds $15.00 a week for that server, or $780 a year before payroll taxes. A restaurant with 10 servers on similar hours should budget about $7,800 more a year in base wages. Because there is no tip credit, a slow tip week does not change what you owe, and a busy one does not lower it either.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do California Restaurants Handle Higher Labor Costs?</h2>
            <p>
              Most owners look at menu prices and scheduling together. If payroll lands before the money does, see <Link to="/restaurant-payroll-funding">restaurant payroll funding</Link> and what to do when you <Link to="/cant-make-restaurant-payroll">can't make restaurant payroll</Link>. Opening a bar or adding alcohol? See <Link to="/california-liquor-license-cost">California liquor license cost</Link>. In another state, compare the <Link to="/florida-tipped-minimum-wage">Florida tipped minimum wage</Link> and the <Link to="/michigan-tipped-minimum-wage">Michigan tipped minimum wage</Link>, where a tip credit is allowed.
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
              <li><a href="https://www.dir.ca.gov/dlse/faq_minimumwage.htm" target="_blank" rel="noopener noreferrer">California DIR, Minimum Wage FAQ</a>: $16.90 (Jan. 1, 2026) and $17.40 (Jan. 1, 2027) for all employers, no tip credit, learners at 85%, stricter standard applies, local-rate list</li>
              <li><a href="https://dir.ca.gov/DIRNews/2026/2026-66.html" target="_blank" rel="noopener noreferrer">California DIR, News Release 2026-66</a> (August 13, 2026): $17.40 from January 1, 2027, $72,384 exempt salary, Department of Finance certification on July 31, 2026</li>
              <li><a href="https://www.gov.ca.gov/2026/07/31/governor-newsom-announces-california-will-raise-statewide-minimum-wage/" target="_blank" rel="noopener noreferrer">Office of the Governor, July 31, 2026 release</a>: statewide minimum wage of $17.40 beginning January 1, 2027</li>
              <li><a href="https://www.dir.ca.gov/dlse/Fast-Food-Minimum-Wage-FAQ.htm" target="_blank" rel="noopener noreferrer">California DIR, Fast Food Minimum Wage FAQ</a>: $20.00 from April 1, 2024, limited-service and 60-establishment tests, bakery exemption, Fast Food Council</li>
              <li><a href="https://www.sandiego.gov/sites/default/files/2026-10/nr260930a.pdf" target="_blank" rel="noopener noreferrer">City of San Diego, City Attorney release</a> (September 30, 2026): $17.75 to $18.35 on January 1, 2027; two-hour coverage rule; tips do not count</li>
              <li><a href="https://www.sf.gov/information--minimum-wage-ordinance" target="_blank" rel="noopener noreferrer">City and County of San Francisco, Minimum Wage Ordinance</a>: $19.61 as of July 1, 2026, adjusted yearly by CPI</li>
              <li><a href="https://wagesla.lacity.gov/" target="_blank" rel="noopener noreferrer">City of Los Angeles, Office of Wage Standards</a>: $18.42 effective July 1, 2026; July 1 CPI-W adjustment; separate hotel worker minimum wage</li>
              <li><a href="https://www.dol.gov/agencies/whd/fact-sheets/15-tipped-employees-flsa" target="_blank" rel="noopener noreferrer">U.S. Department of Labor, Fact Sheet #15</a>: federal $2.13 tipped cash wage</li>
              <li>All sources checked December 27, 2026. Weekly cost figures and the 2026 exempt salary are our own arithmetic.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Update your payroll system to $17.40 (or your city's higher rate) before the first pay period of 2027, post the new state and local notices, and recheck salaried managers against the $72,384 exemption floor. If the increase squeezes cash before sales catch up, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
