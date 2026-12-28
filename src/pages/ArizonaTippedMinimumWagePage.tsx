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

const PATH = '/arizona-tipped-minimum-wage';
const H1 = 'Arizona Tipped Minimum Wage in 2026 and 2027';

/**
 * 2027 rate, $3.00 tip credit, small-business exemption and enforcement come from the Industrial
 * Commission of Arizona (ICA) 2027 Fair Wages and Healthy Families Act poster (PDF linked from
 * Bloomberg Tax, Oct. 9, 2026; azica.gov returns 403 to automated requests). 2026 rates come from
 * Bloomberg Tax (Oct. 9, 2026). Tip credit conditions and CPI method come from A.R.S. 23-363
 * (azleg.gov). Flagstaff: 2026 parity from Bloomberg Tax (Sept. 17, 2025, citing the city's Sept.
 * 11, 2025 release) and 2027 rate from AZFamily (Sept. 14, 2026, citing the city). Payroll
 * examples are computed. All sources fetched 2026-12-28.
 */
const faqItems = [
  {
    q: 'What is the tipped minimum wage in Arizona in 2026?',
    a: 'The Arizona tipped minimum wage is $12.15 an hour in 2026. That is the $15.15 state minimum wage less the maximum $3.00 tip credit. Tips must bring the employee to at least $15.15 for every hour worked.',
  },
  {
    q: 'What will the Arizona tipped minimum wage be on January 1, 2027?',
    a: 'On January 1, 2027, the Arizona minimum wage rises to $15.65 an hour, so the tipped minimum wage becomes $12.65 an hour. The Industrial Commission of Arizona\'s 2027 poster confirms the $15.65 rate and that the tip credit stays at a maximum of $3.00.',
  },
  {
    q: 'How does the Arizona tip credit work?',
    a: 'An employer may pay a tipped employee up to $3.00 an hour less than the minimum wage, but only if its records show that tips plus wages reached at least the minimum wage for all hours worked each week. Compliance is judged by averaging tips over the payroll period or another period that follows Commission rules.',
  },
  {
    q: 'Does Flagstaff allow a tip credit?',
    a: 'No. Starting in 2026, Flagstaff\'s minimum wage for tipped employees equals the rate for everyone else: $18.35 an hour in 2026. The city announced it will rise to $18.95 on January 1, 2027, so a Flagstaff server gets at least $18.95 in cash wages.',
  },
  {
    q: 'How is the Arizona minimum wage adjusted each year?',
    a: 'Under A.R.S. 23-363, the minimum wage rises every January 1 by the increase in the consumer price index from August of one year to August of the next, rounded to the nearest five cents. The tip credit is a fixed dollar amount, $3.00, so the tipped wage rises by the same amount as the minimum.',
  },
  {
    q: 'Are small restaurants exempt from the Arizona minimum wage?',
    a: 'Only in a narrow case. The ICA poster says the Act does not cover a small business that grosses less than $500,000 a year if that business is also exempt from the federal minimum wage under 29 U.S.C. 206(a). If you think you qualify, confirm with the ICA Labor Department before paying less.',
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

export function ArizonaTippedMinimumWagePage() {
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
          { name: 'Arizona Tipped Minimum Wage', path: PATH },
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
            Arizona uses a fixed $3.00 tip credit, so the tipped wage is always the state minimum wage minus $3.00. The minimum moves with inflation every January 1, and the 2027 rate is on the Industrial Commission's new poster. Flagstaff is the exception: it no longer allows a tip credit at all.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> The Arizona tipped minimum wage is $12.15 an hour in 2026 and rises to $12.65 an hour on January 1, 2027, when the state minimum wage goes from $15.15 to $15.65. Employers may pay up to $3.00 below the minimum only if records show tips plus wages reached the full minimum for every hour each week. In Flagstaff there is no tip credit: servers get the full $18.95 from January 1, 2027.
            </p>
          </div>
          <p>
            Payroll going up faster than sales? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-28">Updated: December 28, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are Arizona's Tipped Minimum Wage Rates?</h2>
            <p>
              The 2027 state rate is from the Industrial Commission of Arizona's 2027 poster. The 2026 rates and the Flagstaff rates are as reported from official announcements (checked December 28, 2026):
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Effective</th>
                    <th>Regular</th>
                    <th>Tipped</th>
                    <th>Tip credit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Arizona, 2026</td>
                    <td>$15.15</td>
                    <td>$12.15</td>
                    <td>$3.00</td>
                  </tr>
                  <tr>
                    <td>Arizona, Jan. 1, 2027</td>
                    <td>$15.65</td>
                    <td>$12.65</td>
                    <td>$3.00</td>
                  </tr>
                  <tr>
                    <td>Flagstaff, 2026</td>
                    <td>$18.35</td>
                    <td>$18.35</td>
                    <td>None</td>
                  </tr>
                  <tr>
                    <td>Flagstaff, Jan. 1, 2027</td>
                    <td>$18.95</td>
                    <td>$18.95</td>
                    <td>None</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Because the tip credit is a flat $3.00 rather than a percentage, the tipped wage goes up by exactly the same 50 cents as the regular minimum in 2027. Flagstaff sets its own higher rate, so check whether your city has a local minimum wage before the first 2027 payroll.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Does the Arizona Tip Credit Work?</h2>
            <p>
              Arizona Revised Statutes section 23-363(C) sets the rule:
            </p>
            <ul>
              <li>The employee must customarily and regularly receive tips or gratuities.</li>
              <li>The employer may pay up to $3.00 an hour less than the minimum wage.</li>
              <li>The employer must be able to show, from its records of charged tips or the employee's tip declaration for FICA, that tips plus wages reached at least the minimum wage for all hours worked in each week.</li>
              <li>Compliance is checked by averaging tips over the payroll period or another period that follows Commission rules.</li>
            </ul>
            <p>
              The ICA poster adds that "certain other conditions must be met," that retaliation against workers who assert their rights is prohibited, and that anyone may file a complaint with the Commission's Labor Department. For how service charges differ from tips, see our <Link to="/restaurant-service-charge">service charge guide</Link>.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Is the Arizona Minimum Wage Set Each Year?</h2>
            <p>
              Under the same statute, the minimum wage rises every January 1 by the change in the consumer price index (all urban consumers, U.S. city average) from August of the year before to August of the current year, rounded to the nearest five cents. The 2027 rate under that formula is $15.65. The tip credit is not indexed; it stays at $3.00.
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
                    <th>Flagstaff 2027</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Cash wage you pay</td>
                    <td>$364.50</td>
                    <td>$379.50</td>
                    <td>$568.50</td>
                  </tr>
                  <tr>
                    <td>Minimum total pay</td>
                    <td>$454.50</td>
                    <td>$469.50</td>
                    <td>$568.50</td>
                  </tr>
                  <tr>
                    <td>Tips needed</td>
                    <td>$90.00</td>
                    <td>$90.00</td>
                    <td>$0</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Outside Flagstaff, the cash wage goes up $15.00 a week for that server, or $780 a year before payroll taxes. Ten servers on similar hours add about $7,800 a year. A slow week can cost more: if that server gets only $70 in tips in a 2027 week, the total is $449.50, so you owe another $20 to reach $469.50.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Restaurants Absorb Higher Labor Costs?</h2>
            <p>
              Most owners review menu prices and scheduling together. The <Link to="/menu-price-calculator">menu price calculator</Link> and our <Link to="/prime-cost">prime cost guide</Link> show how labor fits next to food cost. If payroll lands before the money does, see <Link to="/restaurant-payroll-funding">restaurant payroll funding</Link> and what to do when you <Link to="/cant-make-restaurant-payroll">can't make restaurant payroll</Link>. Comparing western states? See the <Link to="/colorado-tipped-minimum-wage">Colorado tipped minimum wage</Link> and <Link to="/california-tipped-minimum-wage">California tipped minimum wage</Link> guides.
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
              <li><a href="https://www.azica.gov/sites/default/files/2026-09/2027%20THE%20FAIR%20WAGES%20AND%20HEALTHY%20FAMILIES%20ACT_1.pdf" target="_blank" rel="noopener noreferrer">Industrial Commission of Arizona, 2027 Fair Wages and Healthy Families Act poster</a>: $15.65 from January 1, 2027; maximum $3.00 tip credit and records condition; under-$500,000 small business exemption; retaliation and complaint rules</li>
              <li><a href="https://www.azleg.gov/ars/23/00363.htm" target="_blank" rel="noopener noreferrer">A.R.S. 23-363, Minimum wage</a>: $3.00 tip credit conditions, weekly records test, averaging, January 1 CPI adjustment rounded to five cents</li>
              <li><a href="https://news.bloombergtax.com/payroll/arizona-confirms-15-65-minimum-wage-for-2027" target="_blank" rel="noopener noreferrer">Bloomberg Tax, "Arizona Confirms $15.65 Minimum Wage for 2027"</a> (October 9, 2026): 2026 rates of $15.15 and $12.15, 2027 tipped rate of $12.65, link to the ICA poster</li>
              <li><a href="https://news.bloombergtax.com/payroll/flagstaff-arizona-announces-2026-minimum-wage-ends-tipped-wage" target="_blank" rel="noopener noreferrer">Bloomberg Tax, Flagstaff 2026 minimum wage</a> (September 17, 2025, citing the city's September 11, 2025 release): $18.35 in 2026, tipped rate equal to non-tipped from 2026</li>
              <li><a href="https://www.azfamily.com/2026/09/15/flagstaffs-minimum-wage-rise-2027/" target="_blank" rel="noopener noreferrer">AZFamily, "Flagstaff's minimum wage to rise in 2027"</a> (September 14, 2026): $18.35 to $18.95, citing the city's announcement</li>
              <li>All sources checked December 28, 2026. Weekly cost figures are our own arithmetic.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Update your payroll system to $12.65 and $15.65 before the first pay period of 2027 (or $18.95 with no tip credit in Flagstaff), put up the 2027 ICA poster, and keep weekly tip records that show every tipped employee reaching the full minimum. If labor costs squeeze cash before sales catch up, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
