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

const PATH = '/chick-fil-a-franchise-cost';
const H1 = 'How Much Does a Chick-fil-A Franchise Cost?';

/**
 * Every figure on this page comes from the Chick-fil-A, Inc. Operator Program Franchise Disclosure
 * Document issued March 31, 2026 as amended October 2, 2026 (Items 1, 5, 6 and 7), filed with the
 * Minnesota Department of Commerce (CARDS file 37426-202610-03, fetched 2026-12-22), and the
 * chick-fil-a.com/franchise page (fetched 2026-12-22). No figure is estimated by us.
 */
const faqItems = [
  {
    q: 'How much does a Chick-fil-A franchise cost?',
    a: 'The initial franchise fee is $10,000. Chick-fil-A\'s 2026 Franchise Disclosure Document (FDD) estimates the total initial investment at $317,521 to $3,463,155, but most of that is rent, equipment rental, inventory and the first three months of expenses, which the FDD says are not due until after the restaurant opens and are paid from the restaurant\'s sales.',
  },
  {
    q: 'Why is the Chick-fil-A franchise fee only $10,000?',
    a: 'Chick-fil-A controls the restaurant premises and the equipment and leases both to the Operator. The Operator does not pay to build the restaurant or buy the kitchen. In exchange, Chick-fil-A collects monthly fees from the restaurant\'s sales plus 50% of the restaurant\'s net profit, as defined in the franchise agreement.',
  },
  {
    q: 'Can I borrow the $10,000 to open a Chick-fil-A?',
    a: 'No. Chick-fil-A\'s franchise page says Operators must have $10,000 in non-gifted, non-borrowed funds for the initial franchise fee. The FDD says the $10,000 is the only initial out-of-pocket investment the Operator is required to make.',
  },
  {
    q: 'Do Chick-fil-A Operators own the restaurant?',
    a: 'Operators own and run the restaurant business, but they do not own the building or the equipment. The premises lease is attached to the franchise agreement, and the equipment is rented from Chick-fil-A for $4,000 to $8,900 a month, depending on the type of location.',
  },
  {
    q: 'Is any of the Chick-fil-A franchise fee refundable?',
    a: 'Part of it. Chick-fil-A holds $5,000 of the $10,000 fee as a working capital deposit. When the franchise agreement ends, Chick-fil-A runs a final reconciliation and returns that deposit minus any costs or losses the Operator failed to pay. The other $5,000 is non-refundable.',
  },
  {
    q: 'Can you own more than one Chick-fil-A?',
    a: 'Chick-fil-A may offer an Operator one or more additional restaurants under the same franchise agreement, for a $5,000 Additional Business Fee each. The FDD says about 25% of franchised Operators had two or more Chick-fil-A businesses as of December 31, 2025.',
  },
];

export function ChickFilAFranchiseCostPage() {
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
          { name: 'Franchise Financing', path: '/restaurant-franchise-financing' },
          { name: 'Chick-fil-A Franchise Cost', path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-22" dateModified="2026-12-22" />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            Chick-fil-A is the rare franchise where the fee is small and the total investment is large, because the company, not the Operator, pays for the building and the kitchen. Here is what the current Franchise Disclosure Document says you pay up front, what comes out of sales later, and how the profit split works.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A Chick-fil-A franchise costs $10,000 up front, the initial franchise fee. Chick-fil-A's 2026 Franchise Disclosure Document (FDD) estimates the total initial investment at $317,521 to $3,463,155, but it also says the $10,000 is the only initial out-of-pocket investment the Operator must make. The rest (rent, equipment rental, inventory, insurance and three months of expenses) is due after the restaurant opens. Chick-fil-A leases you the restaurant and equipment, takes monthly fees from sales, and keeps 50% of the net profit.
            </p>
          </div>
          <p>
            Planning a franchise or a second location and need capital for the parts the franchisor does not cover? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-22">Updated: December 22, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Is in the Chick-fil-A Initial Investment?</h2>
            <p>
              Item 7 of the FDD lists the estimated initial investment for a Chick-fil-A restaurant of any type: free-standing, mall, in-line, drive-thru only, captive venue (stadiums, campuses and similar sites) or delivery kitchen. These are the FDD's ranges, issued March 31, 2026 as amended October 2, 2026:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Cost</th>
                    <th>FDD estimate</th>
                    <th>When it is due</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Initial franchise fee</td>
                    <td>$10,000</td>
                    <td>When you sign the franchise agreement</td>
                  </tr>
                  <tr>
                    <td>Opening inventory</td>
                    <td>$22,950 to $107,000</td>
                    <td>After the restaurant opens</td>
                  </tr>
                  <tr>
                    <td>First month's equipment rental</td>
                    <td>$4,000 to $8,900</td>
                    <td>After the restaurant opens</td>
                  </tr>
                  <tr>
                    <td>First month's lease or sublease of the premises</td>
                    <td>$3,500 to $100,655</td>
                    <td>After the restaurant opens</td>
                  </tr>
                  <tr>
                    <td>First month's insurance</td>
                    <td>$321 to $22,500</td>
                    <td>After the restaurant opens</td>
                  </tr>
                  <tr>
                    <td>Additional funds for the first 3 months</td>
                    <td>$280,000 to $3,463,155</td>
                    <td>During the first 3 months of operation</td>
                  </tr>
                  <tr>
                    <td><strong>Total estimated initial investment</strong></td>
                    <td><strong>$317,521 to $3,463,155</strong></td>
                    <td>As listed in the FDD</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The "additional funds" line covers your expenses, repairs, maintenance and utilities for the first three months, not any draw you take for yourself. The FDD says Chick-fil-A based it on the results of restaurants opened in 2025, and that costs can run higher for a flagship urban site in a large metro area.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Is the Up-Front Cost So Low?</h2>
            <p>
              Most franchises make the owner buy or lease the site, pay for construction and buy the equipment. Chick-fil-A does it the other way around. The restaurant premises are controlled by Chick-fil-A (or an affiliate that leases a site to Chick-fil-A), and the lease is attached to your franchise agreement. The kitchen equipment is leased to you too. That is why there is no building or equipment line in the Item 7 table above.
            </p>
            <p>
              The trade-off is control and profit. Chick-fil-A takes a set of fees off the top of sales every month and then splits the remaining net profit with you 50/50. Chick-fil-A's franchise page also asks for full-time, hands-on, day-to-day operation of the restaurant, so this is not a passive investment.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Fees Does a Chick-fil-A Operator Pay Every Month?</h2>
            <p>
              Item 6 of the FDD lists these ongoing charges for a franchise agreement that starts on or after January 1, 2027:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Fee</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Base Franchise Fee</td>
                    <td>9.25% of gross receipts, minus the monthly equipment rental</td>
                  </tr>
                  <tr>
                    <td>Equipment rental</td>
                    <td>Currently $4,000 to $8,900 a month, by location type</td>
                  </tr>
                  <tr>
                    <td>Royalty</td>
                    <td>5% of gross receipts</td>
                  </tr>
                  <tr>
                    <td>Business Services Fee</td>
                    <td>0.25% of gross receipts</td>
                  </tr>
                  <tr>
                    <td>Software, Technology and Data Processing Fee</td>
                    <td>0.5% of gross receipts</td>
                  </tr>
                  <tr>
                    <td>Additional Franchise Fee</td>
                    <td>50% of the restaurant's net profit, as defined in the agreement</td>
                  </tr>
                  <tr>
                    <td>Rent</td>
                    <td>Varies by site; under Chick-fil-A's internal rent policy, rent for a traditional location will not exceed 6% of annual gross receipts</td>
                  </tr>
                  <tr>
                    <td>Advertising fund</td>
                    <td>Can be 0% to 3.25% of gross receipts; Chick-fil-A has charged 0% since June 30, 1989</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Two caps matter. The FDD says the Base Franchise Fee, equipment rental, Royalty, Business Services Fee and Software Fee together will not exceed 15% of a restaurant's gross receipts in any month. It also says the Base Franchise Fee, Royalty, Business Services Fee, Software Fee and advertising support fee can each rise by no more than 35% of the prior year's amount. The rent policy is an internal Chick-fil-A policy, not a contract term, and the FDD says it can change.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Does the 50/50 Profit Split Work?</h2>
            <p>
              The franchise agreement defines Operating Profit as gross receipts minus ordinary and necessary expenses. Your own pay is not counted as an expense, and neither is pay to family members above normal wages for similar work. From there:
            </p>
            <ol>
              <li>The Base Franchise Fee is subtracted.</li>
              <li>For your first restaurant, a $1,000 monthly Base Profit is set aside for you, along with any offsets carried during the year.</li>
              <li>What is left is Net Profit. Chick-fil-A takes 50% as the Additional Franchise Fee and you keep 50% as Additional Profit.</li>
              <li>You can receive up to $1,500 a month as Extra Profit, which is an advance on your share.</li>
            </ol>
            <p>
              An additional restaurant has no $1,000 Base Profit and no Extra Profit advance. Its Net Profit is simply its Operating Profit minus its Base Franchise Fee, split 50/50.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Else Do You Pay Chick-fil-A or Its Affiliates?</h2>
            <ul>
              <li><strong>Insurance:</strong> payments to Chick-fil-A, directly or as program administrator, estimated at about $3,850 to $270,000 a year, starting after opening.</li>
              <li><strong>Food and supplies:</strong> almost all opening inventory comes from an approved distributor. If Chick-fil-A's affiliate CFA Supply is your distributor, opening inventory bought from it is estimated at about $15,000 to $65,000.</li>
              <li><strong>Additional restaurants:</strong> $5,000 for each additional business Chick-fil-A offers you.</li>
              <li><strong>Advertising support:</strong> optional in-house agency services at a current blended rate of $100 an hour.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>How Do Chick-fil-A Operators Pay for Opening?</h2>
            <p>
              The fee has to come from your own money: the franchise page asks for $10,000 in non-gifted, non-borrowed funds. After that, the FDD shows rent, equipment rental, inventory and the first three months of expenses being paid from the restaurant's receipts, so a Chick-fil-A Operator usually does not need a build-out loan the way other franchise owners do.
            </p>
            <p>
              Where outside money does come in is personal: moving costs, the gap before your first profit distribution, or a business you already own. If you are comparing Chick-fil-A with franchises that require you to fund construction and equipment, see <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>, <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link> and the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link> to size a payment against sales.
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
              <li>Chick-fil-A, Inc., Operator Program Franchise Disclosure Document, issued March 31, 2026 as amended October 2, 2026: Items 1, 5, 6 and 7. Filed with the Minnesota Department of Commerce; search "Chick-fil-A" in the <a href="https://cards.web.commerce.state.mn.us/franchise-registrations?doSearch=true&amp;franchiseName=Chick-fil-A" target="_blank" rel="noopener noreferrer">Minnesota CARDS franchise registrations database</a> (Clean FDD, file 37426-202610-03).</li>
              <li><a href="https://www.chick-fil-a.com/franchise" target="_blank" rel="noopener noreferrer">Chick-fil-A franchise opportunities page</a> (fee funding and operator requirements).</li>
              <li>All sources checked December 22, 2026. Franchise terms change; ask Chick-fil-A for the FDD that applies to you.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Read the full FDD before you apply, and compare the 50/50 profit split with the build-out cost of other brands. If you are funding a franchise that requires you to pay for the site and equipment, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
