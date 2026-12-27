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

const PATH = '/restaurant-service-charge';
const H1 = 'Service Charge vs. Tip: What Restaurant Owners Need to Know';

/**
 * Rules come from the IRS "Tip recordkeeping and reporting" page (last reviewed Nov. 6, 2026),
 * U.S. DOL Wage and Hour Division Fact Sheet #15, Colorado CDLE INFO #3C (Dec. 18, 2025) and the
 * CDLE fact sheet on COMPS Order #41 (Dec. 23, 2026). The party-of-eight example is computed.
 * All sources fetched 2026-12-27.
 */
const faqItems = [
  {
    q: 'What is the difference between a service charge and a tip?',
    a: 'A tip is an amount the customer chooses to pay and sets the size of, and it belongs to the employee. A service charge is a fee the restaurant puts on the bill, such as an automatic 18% for large parties. The IRS treats a service charge as the restaurant\'s income, and any part paid to staff as wages.',
  },
  {
    q: 'Is an automatic gratuity a tip or a service charge?',
    a: 'For federal tax purposes it is a service charge. The IRS lists automatic charges for large parties, required gratuities in a contract or invoice, and payment screens that force a tip above zero as service charges. Calling it a "gratuity" does not change that.',
  },
  {
    q: 'Does a restaurant have to give the service charge to the servers?',
    a: 'Under federal tax rules, no. The IRS says an employer may distribute service charges in any way it chooses or keep all or part of them, and the full amount is the employer\'s gross income either way. State rules can add duties. Colorado, for example, says that if you tell customers a charge goes to servers, the servers must be paid it.',
  },
  {
    q: 'Can service charges count toward the tip credit?',
    a: 'No. The U.S. Department of Labor says a compulsory charge for service, such as 15% of the bill, is not a tip, so it cannot be used for the tip credit that lets you pay a $2.13 cash wage. Service charge money you pay out as wages can count toward your minimum wage and overtime obligations.',
  },
  {
    q: 'How do you report service charges paid to employees?',
    a: 'As regular wages. The IRS says distributed service charges go on the employee\'s Form W-2 and are subject to income tax, Social Security and Medicare withholding. Keep each employee\'s name, address and Social Security number, plus the amount and date of each payment and the taxes withheld.',
  },
  {
    q: 'Do service charges qualify for the no tax on tips deduction?',
    a: 'No. The IRS says mandatory service charges are not tips and are not eligible for the qualified tips deduction, which runs for tax years 2025 through 2028 and is capped at $25,000 per return. If a customer adds an extra amount on top of an automatic charge, only that voluntary extra is a tip.',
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

export function RestaurantServiceChargePage() {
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
          { name: 'Restaurant Service Charge', path: PATH },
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
            A tip and a service charge can look the same on a receipt. For payroll and taxes they are two different things. Here is how federal rules tell them apart, what each one means for your payroll, and where state law adds more.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A tip is money the customer chooses to leave and decides the amount of, and it belongs to the employee. A service charge is a fee the restaurant adds to the bill, such as an automatic 18% for large parties. The IRS says service charges are not tips: they are the restaurant's income, and any part paid to staff is wages, taxed through payroll and reported on the W-2. Under federal wage law, a service charge also cannot be used for the tip credit.
            </p>
          </div>
          <p>
            Payroll costs climbing faster than sales? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-27">Updated: December 27, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Is the Difference Between a Service Charge and a Tip?</h2>
            <p>
              The IRS draws the line on one question: did the customer decide whether to pay and how much? If yes, it is a tip. If the restaurant set it, it is a service charge. Here is what follows from that under federal rules:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Question</th>
                    <th>Tip</th>
                    <th>Service charge</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Who sets the amount?</td>
                    <td>The customer</td>
                    <td>The restaurant</td>
                  </tr>
                  <tr>
                    <td>Whose money is it?</td>
                    <td>The employee's</td>
                    <td>The restaurant's gross income</td>
                  </tr>
                  <tr>
                    <td>How is it paid to staff?</td>
                    <td>Employee reports it; you withhold on reported tips</td>
                    <td>As wages on the W-2, if you pay it out</td>
                  </tr>
                  <tr>
                    <td>Can you keep it?</td>
                    <td>No</td>
                    <td>Yes, under federal tax rules</td>
                  </tr>
                  <tr>
                    <td>Counts toward the federal tip credit?</td>
                    <td>Yes</td>
                    <td>No</td>
                  </tr>
                  <tr>
                    <td>Qualified tips deduction (2025-2028)?</td>
                    <td>Can qualify</td>
                    <td>No</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              On keeping tips, the Department of Labor is direct: an employer may not require an employee to give tips to the employer, a supervisor or a manager, whether or not the employer takes a tip credit. A service charge is different. The IRS says you may distribute it in any way you choose, or keep all or part of it.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Counts as a Service Charge?</h2>
            <p>
              The IRS gives these examples of service charges, also called auto-gratuities:
            </p>
            <ul>
              <li>An automatic charge added to the bill, such as a mandatory 18% for large parties.</li>
              <li>A required gratuity written into a contract or invoice, such as a banquet or catering agreement.</li>
              <li>A payment screen that makes the customer pick a tip greater than zero before paying.</li>
            </ul>
            <p>
              Suggested tip amounts are still tips. If the receipt shows 15%, 18% and 20% as examples but the customer can write any amount or leave the line blank, whatever they pay is a tip. And the label does not decide it: the IRS says calling a payment a "tip" is not determinative, citing Revenue Ruling 2012-18. If a customer pays an automatic 18% and then adds a little more, only the extra is a tip.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Service Charges Change Your Payroll?</h2>
            <p>
              Take a party of eight with a $400 check and an automatic 18% charge. That is $72. If you pass all $72 to the server, here is how it is handled each way:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>$72 on a $400 check</th>
                    <th>As a tip</th>
                    <th>As a service charge</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>In your gross receipts?</td>
                    <td>No</td>
                    <td>Yes, all $72</td>
                  </tr>
                  <tr>
                    <td>On the server's W-2 as</td>
                    <td>Reported tips</td>
                    <td>Wages</td>
                  </tr>
                  <tr>
                    <td>Who reports it first?</td>
                    <td>The server, to you</td>
                    <td>You, through payroll</td>
                  </tr>
                  <tr>
                    <td>Business deduction?</td>
                    <td>Not in your receipts</td>
                    <td>Amount paid out may be deductible under IRC 162</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              For distributed service charges, the IRS says to keep a record of each employee's name, address and Social Security number, the amount and date of each payment, and the income, Social Security and Medicare taxes withheld. In an audit, examiners may ask how your POS separates sales with service charges from sales where guests tip, and may trace a sample check from the bill to payroll.
            </p>
            <p>
              Tips run on a different track. Employees must report cash tips to you by the 10th of the month after they get them, unless the total is under $20 for the month. If you run a large food or beverage establishment (in general, food or drinks served for on-premises consumption, not fast food, where tipping is customary, with more than 10 employees on a typical business day), you file Form 8027 each year, and if reported tips come in under 8% of gross receipts you must allocate the difference among tipped staff. The FICA tip credit under IRC 45B is figured on tips, so ask your tax preparer how a switch to service charges changes it before you make the move.
            </p>
          </section>

          <section className="prose-block">
            <h2>Can a Service Charge Count Toward the Tipped Minimum Wage?</h2>
            <p>
              Not under federal law. The Fair Labor Standards Act lets you pay a tipped worker a cash wage as low as $2.13 an hour and count up to $5.12 an hour of tips toward the $7.25 federal minimum. The Department of Labor says a compulsory charge for service, for example 15% of the bill, is not a tip, so it cannot fill that gap. Service charge money you pay employees can count toward your minimum wage and overtime obligations as wages.
            </p>
            <p>
              Some states go further. Colorado's labor division puts it this way: a $10 sandwich plus a 20% service charge is a $12 sandwich. You can use service charges to fund wages, but not to claim the tip credit. And if you tell customers an automatic charge goes to servers, for example by calling it a "gratuity," the servers must be paid it as wages.
            </p>
            <p>
              Colorado also has new rules that take effect January 1, 2027 under COMPS Order #41, adopted November 11, 2026. A payment is a tip if a reasonable customer would believe it goes to the employee for their service, so some mandatory charges can count as tips depending on how they are presented. Colorado food and beverage businesses that charge a mandatory service charge must also give customers a clear and conspicuous description of how it is distributed under House Bill 25-1090. If you run a tipped staff, check your own state's rules too. See our state guides for the <Link to="/florida-tipped-minimum-wage">Florida tipped minimum wage</Link> and the <Link to="/michigan-tipped-minimum-wage">Michigan tipped minimum wage</Link>.
            </p>
          </section>

          <section className="prose-block">
            <h2>Do Service Charges Qualify for the No Tax on Tips Deduction?</h2>
            <p>
              No. The deduction for qualified tips, added under IRC 224, covers tax years 2025 through 2028. The IRS says mandatory service charges are not tips and do not qualify. The deduction is up to $25,000 per return and phases out above $150,000 of modified adjusted gross income ($300,000 for joint filers). Only voluntary cash tips in occupations the IRS lists as customarily tipped count.
            </p>
            <p>
              That matters for hiring and retention. A server who used to receive large-party tips may lose part of that deduction if those tips become a service charge paid as wages. It is worth explaining any change to your staff before it shows up on their W-2.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Should You Check Before Adding a Service Charge?</h2>
            <ul>
              <li><strong>Payroll setup:</strong> service charges paid to staff run through payroll as wages, with withholding, not through the tip report.</li>
              <li><strong>Tip credit:</strong> if you pay a tipped cash wage, make sure actual tips, not service charges, cover the gap to the full minimum wage.</li>
              <li><strong>Disclosure:</strong> tell guests what the charge is and, where your state requires it, how it is distributed.</li>
              <li><strong>POS records:</strong> keep service-charge sales and tipped sales separate so you can show the split in an audit.</li>
              <li><strong>Cash flow:</strong> service charges you pay out add to your payroll tax bill. Our <Link to="/restaurant-payroll-funding">restaurant payroll funding</Link> guide covers what to do if payroll lands before deposits, and <Link to="/cant-make-restaurant-payroll">can't make restaurant payroll</Link> covers the emergency steps.</li>
            </ul>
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
              <li><a href="https://www.irs.gov/businesses/small-businesses-self-employed/tip-recordkeeping-and-reporting" target="_blank" rel="noopener noreferrer">IRS, Tip recordkeeping and reporting</a> (last reviewed November 6, 2026): service charges are not tips, examples, W-2 and record rules, employer may keep or distribute, suggested tip lines, the $20 and 10th-of-the-month reporting rules, Form 8027 and the 8% allocation, the IRC 224 qualified tips deduction, the IRC 45B FICA tip credit</li>
              <li><a href="https://www.dol.gov/agencies/whd/fact-sheets/15-tipped-employees-flsa" target="_blank" rel="noopener noreferrer">U.S. Department of Labor, Fact Sheet #15: Tipped Employees Under the FLSA</a>: $2.13 cash wage, $5.12 maximum tip credit, compulsory service charges are not tips, employers and managers may not keep tips</li>
              <li><a href="https://cdle.colorado.gov/sites/cdle/files/info_%233c_tips_gratuities%29_and_tipped_employees_under_colorado_wage_law_12.18.25.pdf" target="_blank" rel="noopener noreferrer">Colorado CDLE, INFO #3C: Tips and Tipped Employees</a> (December 18, 2025): no tip credit from mandatory charges, the $12 sandwich example, "gratuity" charges owed to servers</li>
              <li><a href="https://cdle.colorado.gov/sites/g/files/lrnvjt4661/files/fact_sheet_clarifications_and_changes_about_tips%2C_service_charges%2C_and_tip_pools_under_comps_order_%2341_12.23.26.pdf" target="_blank" rel="noopener noreferrer">Colorado CDLE, Fact Sheet on Tips, Service Charges and Tip Pools under COMPS Order #41</a> (December 23, 2026): rules adopted November 11, 2026, effective January 1, 2027; reasonable-customer test; HB 25-1090 disclosure</li>
              <li>All sources checked December 27, 2026. The party-of-eight example is our own arithmetic.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Decide whether a charge is truly mandatory or a suggestion, set it up in your POS and payroll to match, and tell guests and staff how it works. If a payroll tax bump or a slow month leaves you short, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
