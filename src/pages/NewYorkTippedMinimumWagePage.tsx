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

const PATH = '/new-york-tipped-minimum-wage';
const H1 = 'Tipped Minimum Wage in New York for 2026 and 2027';

/**
 * 2026 tipped rates and hospitality tip-credit limits come from NY DOL fact sheet P717 (12/25),
 * "Tipped Worker Minimum Wage." 2027 rates and the off-ramp come from the NY DOL Minimum Wage page
 * (rates as of 01/01/2027). 2027 average-tips table comes from the NY DOL Minimum Wage for Tipped
 * Workers page. General 2026 rates come from the NY DOL minimum wage history page and the
 * Governor's December 22, 2025 release. Overtime and payroll examples are computed. All sources
 * fetched 2026-12-28.
 */
const faqItems = [
  {
    q: 'What is the tipped minimum wage in New York?',
    a: 'For tipped food service workers in hospitality, the cash wage is $11.35 an hour in New York City, Long Island and Westchester, and $10.70 an hour in the rest of the state. Tips must bring the worker to the full minimum wage of $17.00 or $16.00 an hour.',
  },
  {
    q: 'Will the New York tipped minimum wage go up on January 1, 2027?',
    a: 'No. The NY Department of Labor says one of the inflation "off-ramp" conditions was met for 2027, so the standard minimum wage does not rise on January 1, 2027. Its 2027 table shows the same $11.35 and $10.70 food service cash wages as 2026.',
  },
  {
    q: 'What is the tip credit in New York?',
    a: 'The maximum tip credit for food service workers is $5.65 an hour in New York City, Long Island and Westchester and $5.30 an hour in the rest of the state. For tipped hospitality service employees who are not food service workers, the 2026 credit is $2.85 downstate or $2.70 in the rest of the state.',
  },
  {
    q: 'When can a New York restaurant not take the tip credit?',
    a: 'No tip credit on any day a tipped worker spends more than two hours, or more than 20% of the shift, on non-tipped work. And no tip credit in a week when a food service worker\'s tips average less than $3.65 an hour in NYC, Long Island and Westchester, or $3.40 in the rest of the state.',
  },
  {
    q: 'How is overtime calculated for tipped workers in New York?',
    a: 'The DOL says overtime is paid at one and one-half times the minimum wage, less the tip credit. For a food service worker in New York City, that is $25.50 minus $5.65, or a $19.85 cash wage per overtime hour. In the rest of the state, it is $24.00 minus $5.30, or $18.70.',
  },
  {
    q: 'Can my employer keep part of my tips in New York?',
    a: 'No. The DOL says employers are not permitted to keep or retain any portion of a tip an employee receives. Since December 31, 2020, tip allowances are not permitted outside hospitality, farm work and building service, and none are allowed in building service.',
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

export function NewYorkTippedMinimumWagePage() {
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
          { name: 'New York Tipped Minimum Wage', path: PATH },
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
            New York has two tipped wage regions and two kinds of tipped workers, so the rate you owe depends on where your restaurant is and who you are paying. Here are the Department of Labor's current and 2027 numbers, the limits on the tip credit, and what a server costs per week.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> The New York tipped minimum wage for food service workers is $11.35 an hour in New York City, Long Island and Westchester and $10.70 an hour in the rest of the state. Tips must bring them to the full $17.00 or $16.00 minimum wage. These rates do not change on January 1, 2027: the Department of Labor says an inflation "off-ramp" was triggered, so there is no automatic increase.
            </p>
          </div>
          <p>
            Payroll going up faster than sales? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-28">Updated: December 28, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Is the Minimum Wage for Tipped Employees in New York?</h2>
            <p>
              These are the hospitality rates from the NY Department of Labor's tipped worker fact sheet for January 1 through December 31, 2026, and its minimum wage table as of January 1, 2027 (checked December 28, 2026):
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Region</th>
                    <th>Minimum wage</th>
                    <th>Food service cash wage</th>
                    <th>Tip credit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>NYC</td>
                    <td>$17.00</td>
                    <td>$11.35</td>
                    <td>$5.65</td>
                  </tr>
                  <tr>
                    <td>Long Island and Westchester</td>
                    <td>$17.00</td>
                    <td>$11.35</td>
                    <td>$5.65</td>
                  </tr>
                  <tr>
                    <td>Rest of state</td>
                    <td>$16.00</td>
                    <td>$10.70</td>
                    <td>$5.30</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The same numbers apply in 2026 and from January 1, 2027. Tipped "service employees" in hospitality who are not food service workers get a smaller credit in 2026: a $14.15 cash wage and $2.85 credit downstate, and a $13.30 cash wage and $2.70 credit in the rest of the state.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Isn't the New York Minimum Wage Going Up in 2027?</h2>
            <p>
              The minimum wage rose $0.50 on January 1, 2026, to $17.00 in New York City, Long Island and Westchester and $16.00 elsewhere. The Governor's office said that starting in 2027, increases would follow inflation (CPI-W for the Northeast). But the law also has "off-ramps" that can block an automatic increase, and the Department of Labor says one of those conditions was met for 2027. So the standard rate, and the tipped cash wage tied to it, stay where they are on January 1, 2027. The DOL also notes that the Governor has proposed changing the off-ramp rules, so watch for news during 2027.
            </p>
          </section>

          <section className="prose-block">
            <h2>When Can't You Take the Tip Credit?</h2>
            <p>
              The Department of Labor lists two limits for hospitality employers:
            </p>
            <ul>
              <li><strong>Side work:</strong> no tip credit on any day a tipped worker spends more than two hours, or more than 20% of the shift, on non-tipped work.</li>
              <li><strong>Low-tip weeks:</strong> no tip credit in a week when tips average less per hour than the floor below.</li>
            </ul>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Average tips per hour</th>
                    <th>NYC, LI, Westchester</th>
                    <th>Rest of state</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Restaurants and all-year hotels</td>
                    <td>$3.65</td>
                    <td>$3.40</td>
                  </tr>
                  <tr>
                    <td>Resort hotels</td>
                    <td>$9.55</td>
                    <td>$9.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The DOL lists the same floors for 2026 and for 2027. When a limit applies, you pay the full minimum wage for that day or week. You also may not keep any part of an employee's tips. For how service charges are treated differently from tips, see our <Link to="/restaurant-service-charge">service charge guide</Link>.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Does a Tipped Server Cost in New York?</h2>
            <p>
              Take a food service worker who works 30 hours a week:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>30 hrs/week</th>
                    <th>NYC, LI, Westchester</th>
                    <th>Rest of state</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Cash wage you pay</td>
                    <td>$340.50</td>
                    <td>$321.00</td>
                  </tr>
                  <tr>
                    <td>Minimum total pay</td>
                    <td>$510.00</td>
                    <td>$480.00</td>
                  </tr>
                  <tr>
                    <td>Tips needed</td>
                    <td>$169.50</td>
                    <td>$159.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Overtime uses the DOL rule of one and one-half times the minimum wage, less the tip credit: $19.85 an hour in cash for overtime in New York City, Long Island and Westchester, and $18.70 in the rest of the state. If a downstate server gets only $140 in tips in a 30-hour week, the total is $480.50, so you owe another $29.50 to reach $510.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Restaurants Absorb Higher Labor Costs?</h2>
            <p>
              Most owners review menu prices and scheduling together. The <Link to="/menu-price-calculator">menu price calculator</Link> and our <Link to="/prime-cost">prime cost guide</Link> show where labor fits. If payroll lands before the money does, see <Link to="/restaurant-payroll-funding">restaurant payroll funding</Link>. Adding a bar program? See the <Link to="/new-york-liquor-license-cost">New York liquor license cost</Link> guide.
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
              <li><a href="https://dol.ny.gov/fact-sheet-tipped-worker-minimum-wage-p717" target="_blank" rel="noopener noreferrer">NY Department of Labor, Tipped Worker Minimum Wage fact sheet (P717, 12/25)</a>: 2026 food service and service employee cash wages and tip credits by region, two-hour/20% rule, average-tips floors, no keeping tips, overtime rule</li>
              <li><a href="https://dol.ny.gov/minimum-wage-0" target="_blank" rel="noopener noreferrer">NY Department of Labor, Minimum Wage</a>: rates as of January 1, 2027, the 2027 off-ramp, the Governor's proposal to change the off-ramps</li>
              <li><a href="https://dol.ny.gov/minimum-wage-tipped-workers" target="_blank" rel="noopener noreferrer">NY Department of Labor, Minimum Wage for Tipped Workers</a>: 2027 average-tips floors, December 31, 2020 end of tip allowances in miscellaneous industries</li>
              <li><a href="https://dol.ny.gov/history-minimum-wage-new-york-state" target="_blank" rel="noopener noreferrer">NY Department of Labor, History of the General Hourly Minimum Wage</a>: 2024 to 2026 rates by region</li>
              <li><a href="https://www.governor.ny.gov/news/money-your-pockets-governor-hochul-reminds-new-yorkers-minimum-wage-increase-january-1" target="_blank" rel="noopener noreferrer">Office of the Governor, release of December 22, 2025</a>: $17.00 and $16.00 from January 1, 2026; CPI-W Northeast indexing from 2027</li>
              <li>All sources checked December 28, 2026. Overtime and weekly cost figures are our own arithmetic from the DOL rates.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Keep your payroll at $11.35 or $10.70 for food service workers into 2027, track side work so no one crosses two hours or 20% of a shift, and check weekly tip averages against the DOL floor. If labor costs squeeze cash before sales catch up, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
