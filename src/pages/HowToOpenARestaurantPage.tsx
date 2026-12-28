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

const PATH = '/how-to-open-a-restaurant';
const H1 = 'How to Open a Restaurant: 12 Steps to Opening Day';

/**
 * Licensing, registration, tax ID, zoning, insurance and food code facts come from official sources
 * fetched 2026-12-28: SBA business guide (Launch your business steps, Apply for licenses and permits,
 * Pick your business location, Get business insurance), IRS (Get an employer identification number)
 * and FDA (FDA Food Code page). Cost figures are not repeated here; the page links to the site's
 * existing cost and business plan pages instead.
 */
const faqItems = [
  {
    q: 'What are the steps to open a restaurant?',
    a: 'Pick a concept, check the numbers, write a business plan and line up funding. Then choose a location that fits local zoning, register the business, get your tax IDs, licenses, permits and insurance, open a bank account, build out the space, hire and train staff, and hold a soft opening.',
  },
  {
    q: 'What licenses do you need to open a restaurant?',
    a: 'The SBA lists restaurants among the businesses commonly regulated at the local level, so start with your city or county. Selling alcohol also needs a license from your state or local alcohol beverage control board, and the federal Alcohol and Tobacco Tax and Trade Bureau regulates alcohol. Requirements and fees vary by activity and location.',
  },
  {
    q: 'Do I need an EIN to open a restaurant?',
    a: 'You generally need an Employer Identification Number to hire employees, and most restaurants have staff. The IRS says you never have to pay a fee for an EIN, and you can apply online and get the number right away if approved.',
  },
  {
    q: 'What is the FDA Food Code?',
    a: 'It is a model set of food safety rules that FDA publishes for restaurants, grocery stores and other food service. Local, state, tribal and federal regulators use it as a template for their own rules. FDA says the 2026 Food Code is its most recent full edition.',
  },
  {
    q: 'What insurance does a restaurant need?',
    a: 'The SBA lists workers\' compensation, unemployment and disability insurance for businesses with employees, and says some states require more. It describes general liability and commercial property insurance as common coverage for a business like a restaurant.',
  },
  {
    q: 'Should I open my own restaurant or buy a franchise?',
    a: 'A franchise gives you a tested system and a disclosure document with its fees and startup costs, but you pay royalties and follow its rules. Your own restaurant gives you full control and no royalty, but you build every system yourself.',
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

export function HowToOpenARestaurantPage() {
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
          { name: 'SBA Loans for Restaurants', path: '/sba-loans-for-restaurants' },
          { name: 'How to Open a Restaurant', path: PATH },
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
            Opening a restaurant is a long list of jobs that have to happen in the right order. Do them out of order and you can end up paying rent on a space you cannot open yet. Here is the order, with the official rules for each step.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> To open a restaurant, pick a concept, price it out, write a business plan and secure funding before you sign a lease. Then choose a location that fits local zoning, register the business, get a free EIN from the IRS and any state tax IDs, apply for local licenses and permits and meet your health department's food rules (plus an alcohol license if you serve drinks), buy insurance, open a business bank account, build out the space, hire and train staff, and hold a soft opening.
            </p>
          </div>
          <p>
            Need money for the build-out or equipment? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-28">Updated: December 28, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are the Steps to Open a Restaurant?</h2>
            <p>
              Here is the full checklist in order. Each step is explained below.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>Step</th><th>What you do</th><th>Who sets the rules</th></tr>
                </thead>
                <tbody>
                  <tr><td>1. Concept</td><td>Choose the type of restaurant, menu and service style</td><td>You</td></tr>
                  <tr><td>2. Numbers</td><td>Estimate startup costs and sales</td><td>You</td></tr>
                  <tr><td>3. Business plan</td><td>Write the plan lenders will read</td><td>You and your lender</td></tr>
                  <tr><td>4. Funding</td><td>Line up cash, loans and equipment financing</td><td>Lenders</td></tr>
                  <tr><td>5. Location</td><td>Pick a site that fits zoning; sign the lease</td><td>City or county</td></tr>
                  <tr><td>6. Structure and registration</td><td>Choose an entity and name; register</td><td>Your state</td></tr>
                  <tr><td>7. Tax IDs</td><td>Get an EIN and state tax numbers</td><td>IRS and your state</td></tr>
                  <tr><td>8. Licenses and permits</td><td>Local licenses and permits, food rules, alcohol license</td><td>Local, state and federal agencies</td></tr>
                  <tr><td>9. Insurance</td><td>Workers' comp and business coverage</td><td>Federal and state rules</td></tr>
                  <tr><td>10. Bank account</td><td>Open a separate business account</td><td>Your bank</td></tr>
                  <tr><td>11. Build-out and menu</td><td>Construction, equipment, menu pricing</td><td>Building and health departments</td></tr>
                  <tr><td>12. Staff and soft opening</td><td>Hire, train, test run, then open</td><td>Federal and state labor law</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="prose-block">
            <h2>Steps 1 and 2: How Do You Pick a Concept and Check the Numbers?</h2>
            <p>
              Start with the kind of restaurant you want to run: counter service, full service, a bar, a coffee shop or a franchise. Each has a very different budget. Before you fall in love with a space, rough out what it will cost to open and what you need to sell each week to cover it. Our guides cover the details so we will not repeat them here:
            </p>
            <ul><li><Link to="/blog/restaurant-opening-costs-breakdown">Restaurant opening costs breakdown</Link> for build-out, equipment, permits and working capital.</li><li><Link to="/cost-to-open-a-bar">Cost to open a bar</Link> and <Link to="/cost-to-open-a-coffee-shop">cost to open a coffee shop</Link> for those concepts.</li><li><Link to="/blog/restaurant-franchise-vs-independent">Franchise vs. independent restaurants</Link> if you are weighing a franchise. Brand pages such as <Link to="/mcdonalds-franchise-cost">McDonald's franchise cost</Link> list FDD figures.</li></ul>
          </section>

          <section className="prose-block">
            <h2>Steps 3 and 4: How Do You Write a Plan and Fund a Restaurant?</h2>
            <p>
              Write the business plan before you talk to a landlord or a lender. It forces you to put the concept, market, menu and money on paper, and lenders will ask for it. Our <Link to="/restaurant-business-plan">restaurant business plan guide</Link> walks through the sections, the numbers and a break-even example.
            </p>
            <p>
              Then line up the money. Most new owners combine their own cash with a loan and equipment financing. Read <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link> and <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link>, and run any loan through the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link> so the payment in your plan is real. Keep cash aside for the months before sales catch up; our page on <Link to="/blog/restaurant-pre-opening-costs">restaurant pre-opening costs</Link> covers what that period costs.
            </p>
          </section>

          <section className="prose-block">
            <h2>Step 5: How Do You Choose a Restaurant Location?</h2>
            <p>
              The SBA says your location decides the taxes, zoning laws and regulations you will face, and that zoning is typically controlled at the local level. Zoning ordinances can restrict or ban certain kinds of businesses in an area, and the property you rent or buy should conform to local zoning. Call the city or county planning department about a specific address before you sign. A space that was already a restaurant can save build-out money, but confirm what the hood, grease trap and seating permits allow. For permit costs, see <Link to="/blog/restaurant-zoning-permits">restaurant zoning and building permit costs</Link>.
            </p>
          </section>

          <section className="prose-block">
            <h2>Steps 6 and 7: How Do You Register a Restaurant and Get Tax IDs?</h2>
            <p>
              The SBA's launch checklist runs in this order: choose a business structure, choose your business name, register your business, then get federal and state tax ID numbers. The structure you pick, such as an LLC or corporation, affects your taxes and personal liability, so talk to an accountant.
            </p>
            <p>
              Your federal tax ID is the Employer Identification Number (EIN). The IRS says you generally need one to hire employees, that you never have to pay a fee for an EIN, and that you should beware of websites that charge for one. You can apply online at irs.gov and, if approved, get the number right away. The SBA's checklist pairs the EIN with any state tax ID numbers your state requires.
            </p>
          </section>

          <section className="prose-block">
            <h2>Step 8: What Licenses and Permits Does a Restaurant Need?</h2>
            <p>
              There is no single restaurant license. You will likely deal with three levels of government:
            </p>
            <ul><li><strong>Local.</strong> The SBA lists restaurants among the businesses most commonly regulated at the local level, and says you may need licenses and permits from your county or city. Ask yours which licenses and permits apply to your address and concept.</li><li><strong>State.</strong> The SBA says states regulate a broader range of activities than the federal government, and points you to your Secretary of State's website to find which permits you need.</li><li><strong>Federal.</strong> Most restaurants need no federal license. Alcohol is the exception: the SBA lists the Alcohol and Tobacco Tax and Trade Bureau and local Alcohol Beverage Control Boards as the agencies for alcoholic beverage sales. See our <Link to="/liquor-license-cost">liquor license cost guide</Link>.</li></ul>
            <p>
              Your food safety rules come from your state or local health regulator. FDA publishes the Food Code as a model that local, state, tribal and federal regulators use for their own food safety rules, and FDA says the 2026 Food Code is its most recent full edition. Your health department may still be on an older version, so ask which edition it enforces and what plan review and inspection it requires before opening. The SBA notes that requirements and fees vary by business activity, location and government rules.
            </p>
          </section>

          <section className="prose-block">
            <h2>Steps 9 and 10: What Insurance and Banking Does a Restaurant Need?</h2>
            <p>
              The SBA lists workers' compensation, unemployment and disability insurance for every business with employees, and says some states require more, so check your state's website. It describes general liability insurance (injuries, property damage and lawsuits) and commercial property insurance (fire, vandalism and other damage to your property) as common coverage. Then open a separate business bank account, the next step on the SBA's checklist, so sales, payroll and loan payments do not mix with personal money.
            </p>
          </section>

          <section className="prose-block">
            <h2>Step 11: How Do You Build Out the Space and Price the Menu?</h2>
            <p>
              Build-out and equipment are usually the biggest checks you will write. Get contractor bids in writing, and order big items like hoods and walk-ins early so a late delivery does not push back your opening. While construction runs, cost out every dish. The <Link to="/food-cost-calculator">food cost calculator</Link> and the <Link to="/menu-price-calculator">menu price calculator</Link> do the plate math, and our page on <Link to="/prime-cost">prime cost</Link> shows how food and labor together set your margin.
            </p>
          </section>

          <section className="prose-block">
            <h2>Step 12: How Do You Hire Staff and Run a Soft Opening?</h2>
            <p>
              Hire your managers first and give them time to train the team on the menu, your point-of-sale system and food safety. If your servers earn tips, learn your state's tipped wage rules before you set pay; see our pages for <Link to="/california-tipped-minimum-wage">California</Link>, <Link to="/florida-tipped-minimum-wage">Florida</Link> and <Link to="/ohio-tipped-minimum-wage">Ohio</Link>. Then run a soft opening: a few days of limited hours or invited guests so the kitchen and floor can find problems before the public does. Use what you learn to fix the menu, the schedule and the ticket times.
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
              <li><a href="https://www.sba.gov/business-guide/10-steps-start-your-business" target="_blank" rel="noopener noreferrer">SBA, business guide</a>: launch steps in order (pick a location, choose a structure, choose a name, register, get federal and state tax IDs, apply for licenses and permits, open a business bank account, get business insurance).</li>
              <li><a href="https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits" target="_blank" rel="noopener noreferrer">SBA, Apply for licenses and permits</a>: restaurants commonly regulated at the local level; county or city licenses; states regulate a broader range of activities; Secretary of State website; alcoholic beverages regulated by TTB and local Alcohol Beverage Control Boards; requirements and fees vary.</li>
              <li><a href="https://www.sba.gov/business-guide/launch-your-business/pick-your-business-location" target="_blank" rel="noopener noreferrer">SBA, Pick your business location</a>: location sets taxes, zoning and regulations; zoning controlled locally; ordinances can restrict or ban businesses; property should conform to zoning; contact the planning department.</li>
              <li><a href="https://www.sba.gov/business-guide/launch-your-business/get-business-insurance" target="_blank" rel="noopener noreferrer">SBA, Get business insurance</a>: workers' compensation, unemployment and disability insurance for businesses with employees; some states require more; general liability and commercial property insurance.</li>
              <li><a href="https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number" target="_blank" rel="noopener noreferrer">IRS, Get an employer identification number</a>: EIN needed to hire employees; never a fee; beware of sites that charge; apply online and get the EIN right away if approved.</li>
              <li><a href="https://www.fda.gov/food/retail-food-protection/fda-food-code" target="_blank" rel="noopener noreferrer">FDA, FDA Food Code</a>: the Food Code is a model used by local, state, tribal and federal regulators for retail and food service; the 2026 Food Code is the most recent full edition.</li>
              <li>All sources checked December 28, 2026.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Start with the numbers and the plan, then funding, then the lease. Doing it in that order keeps you from paying rent on a space you cannot afford to build out. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
