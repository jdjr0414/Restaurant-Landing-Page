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

const PATH = '/cost-to-open-a-coffee-shop';
const H1 = 'How Much Does It Cost to Open a Coffee Shop?';

/**
 * Every range on this page comes from a source fetched 2026-12-22 and listed in the Sources
 * section: published cost guides (Joe Coffee calculator, Bellwether Coffee, Crimson Cup, 7shifts),
 * supplier list prices (Chris Coffee, WebstaurantStore, Prima Coffee), the Clackamas County, OR
 * 2026 environmental health fee schedule, and SBA pages. The "range across sources" column is
 * the lowest low and highest high of the guides in the same row. No figure is invented.
 */
const faqItems = [
  {
    q: 'How much does it cost to open a cafe?',
    a: 'A small sit-down cafe costs about $80,000 to $350,000 to open, based on four published cost guides we checked in December 2026. A larger cafe with a kitchen or a drive-thru can pass $400,000. A kiosk or coffee stand is the cheapest format, at about $25,000 to $150,000.',
  },
  {
    q: 'Can I open a coffee shop with $50,000?',
    a: 'Possibly, if it is a kiosk, cart or stand. Joe Coffee puts a kiosk or pop-up at $25,000 to $75,000, and Bellwether Coffee starts its kiosk range at $50,000. No guide we checked shows a drive-thru or sit-down cafe for under $80,000.',
  },
  {
    q: 'Can I open a coffee shop with $20,000?',
    a: 'Not a typical shop. $20,000 is below the low end of every kiosk estimate we found, and it is roughly what Bellwether lists for budget equipment alone. It may cover a used machine, a grinder and some supplies for a cart or a pop-up while you save for more.',
  },
  {
    q: 'What is the biggest cost of opening a coffee shop?',
    a: 'Build-out is usually the largest line, at about $20,000 to $150,000 across the guides we checked. Equipment is next, at about $20,000 to $90,000. Taking over a space that was already a cafe is the biggest way to cut the build-out bill.',
  },
  {
    q: 'How much working capital does a new coffee shop need?',
    a: 'The guides we checked put opening working capital at about $15,000 to $100,000. Bellwether and Crimson Cup both suggest cash for 3 to 6 months of operating costs. The SBA tells new owners to count at least one year of monthly expenses when they plan their startup costs.',
  },
  {
    q: 'How do people pay to open a coffee shop?',
    a: 'Crimson Cup says its customers most often use their own savings, lines of credit and credit cards, bank loans including SBA-backed loans, loans from family or friends, crowdfunding, and partners or investors. SBA microloans go up to $50,000 and can pay for equipment, supplies, inventory and working capital, but not real estate.',
  },
];

export function CostToOpenACoffeeShopPage() {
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
          { name: 'Restaurant Funding by Business Type', path: '/restaurant-funding-by-business-type' },
          { name: 'Cost to Open a Coffee Shop', path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-22" dateModified="2026-12-22" />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            Most cost guides give one big range and stop there. This page breaks the cost down by the kind of shop you want to open, shows each line item, and lists where every number came from. The figures are estimates from published guides and supplier price lists, checked on December 22, 2026.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> Opening a coffee shop costs about $25,000 to $400,000 or more, based on four published cost guides. A kiosk or coffee stand runs about $25,000 to $150,000. A drive-thru runs about $80,000 to $250,000. A small sit-down cafe runs about $80,000 to $350,000, and a larger cafe with a kitchen or drive-thru can pass $400,000. Build-out and equipment are the two biggest costs. These are estimates, not quotes.
            </p>
          </div>
          <p>
            Need help paying for equipment or a build-out? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-22">Updated: December 22, 2026</time>
          </div>

          <section className="prose-block">
            <h2>How Much Does Each Type of Coffee Shop Cost to Open?</h2>
            <p>
              The format you pick sets most of the budget. We compared four guides that publish a range for each format. They do not agree, so the table shows the full spread first and then each guide.
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Shop type</th>
                    <th>Range across all four guides</th>
                    <th>Joe Coffee</th>
                    <th>Bellwether Coffee</th>
                    <th>Crimson Cup</th>
                    <th>7shifts</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Kiosk, cart or stand</td>
                    <td>$25,000 to $150,000</td>
                    <td>$25,000 to $75,000</td>
                    <td>$50,000 to $100,000</td>
                    <td>$90,000 to $150,000</td>
                    <td>$60,000 to $125,000</td>
                  </tr>
                  <tr>
                    <td>Drive-thru only</td>
                    <td>$80,000 to $250,000</td>
                    <td>$80,000 to $200,000</td>
                    <td>Not listed</td>
                    <td>$100,000 to $250,000</td>
                    <td>$80,000 to $230,000</td>
                  </tr>
                  <tr>
                    <td>Small sit-down cafe</td>
                    <td>$80,000 to $350,000</td>
                    <td>$80,000 to $200,000</td>
                    <td>$100,000 to $200,000 (500 to 1,000 sq ft)</td>
                    <td>$100,000 to $350,000 (seating only)</td>
                    <td>$80,000 to $300,000 (sit-down shop)</td>
                  </tr>
                  <tr>
                    <td>Full cafe (bigger room, kitchen or drive-thru)</td>
                    <td>$80,000 to $400,000+</td>
                    <td>$150,000 to $350,000 (medium cafe)</td>
                    <td>$150,000 to $300,000 (1,000 to 2,000 sq ft); $200,000 to $400,000+ with a kitchen</td>
                    <td>$120,000 to $400,000 (seating plus drive-thru)</td>
                    <td>$80,000 to $400,000 (drive-thru with seating)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Joe Coffee also gives a "most common" figure for each format: $35,000 to $50,000 for a kiosk, $100,000 to $150,000 for a drive-thru, $120,000 to $160,000 for a small cafe and $200,000 to $280,000 for a medium cafe. Bellwether says most owners spend $80,000 to $300,000.
            </p>
            <p>
              Why the gap? Crimson Cup's kiosk range is far higher than Joe Coffee's, and none of the guides show how they got their numbers. Rent, the condition of the space and local labor costs move the total more than anything else. Treat the table as a starting point, then price your own space.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Are the Line Items in a Coffee Shop Budget?</h2>
            <p>
              Two guides break the budget into line items. Here they are side by side:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Cost</th>
                    <th>Joe Coffee</th>
                    <th>Bellwether Coffee (low / mid / high)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Build-out and leasehold improvements</td>
                    <td>$30,000 to $150,000</td>
                    <td>$20,000 / $50,000 / $150,000</td>
                  </tr>
                  <tr>
                    <td>Equipment</td>
                    <td>$25,000 to $90,000</td>
                    <td>$20,000 / $45,000 / $80,000</td>
                  </tr>
                  <tr>
                    <td>Furniture and fixtures</td>
                    <td>Not listed</td>
                    <td>$5,000 / $15,000 / $30,000</td>
                  </tr>
                  <tr>
                    <td>Rent deposits (Joe Coffee: first and last month plus security)</td>
                    <td>$10,000 to $40,000</td>
                    <td>$5,000 / $10,000 / $25,000</td>
                  </tr>
                  <tr>
                    <td>Opening inventory (coffee, milk, cups, lids)</td>
                    <td>Not listed</td>
                    <td>$5,000 / $10,000 / $20,000</td>
                  </tr>
                  <tr>
                    <td>Licenses and permits</td>
                    <td>$1,500 to $5,000</td>
                    <td>$1,000 / $3,000 / $8,000</td>
                  </tr>
                  <tr>
                    <td>Professional fees (attorney, accountant, designer)</td>
                    <td>Not listed</td>
                    <td>$2,000 / $5,000 / $15,000</td>
                  </tr>
                  <tr>
                    <td>POS and technology</td>
                    <td>Not listed</td>
                    <td>$2,000 / $5,000 / $12,000</td>
                  </tr>
                  <tr>
                    <td>Marketing and branding</td>
                    <td>Not listed</td>
                    <td>$3,000 / $8,000 / $15,000</td>
                  </tr>
                  <tr>
                    <td>Working capital</td>
                    <td>$15,000 to $60,000</td>
                    <td>$20,000 / $50,000 / $100,000 (3 to 6 months)</td>
                  </tr>
                  <tr>
                    <td><strong>Total</strong></td>
                    <td>See shop types above</td>
                    <td><strong>$83,000 / $201,000 / $455,000</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Bellwether's middle column is a useful sample budget for a small cafe: $201,000 all in. Note that its detailed inventory list adds up to $3,000 to $10,000, lower than the $5,000 to $20,000 in its summary table, so even one source is not exact.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Does the Build-Out Cost So Much?</h2>
            <p>
              The space you lease matters more than almost any other choice. Bellwether gives these build-out ranges by starting point:
            </p>
            <ul>
              <li><strong>Taking over an existing cafe:</strong> $15,000 to $40,000, about 2 to 6 weeks.</li>
              <li><strong>Converting a retail space:</strong> $40,000 to $80,000, about 8 to 14 weeks.</li>
              <li><strong>Raw or shell space:</strong> $80,000 to $150,000 or more, about 16 to 24 weeks.</li>
            </ul>
            <p>
              Joe Coffee says a second-generation food service space can cut build-out costs by $50,000 to $100,000. The big pieces are plumbing ($5,000 to $20,000 per Bellwether), electrical ($5,000 to $25,000), the counter or bar ($5,000 to $25,000) and HVAC changes ($3,000 to $15,000). Bellwether lists build-out overruns of 10% to 30% as a common hidden cost, so keep a buffer.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Much Does Coffee Shop Equipment Cost?</h2>
            <p>
              The espresso machine and grinders are the core of the bar. We checked real list prices at commercial suppliers on December 22, 2026:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Example list price</th>
                    <th>Where</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Nuova Simonelli Appia Life, 2-group volumetric (220V)</td>
                    <td>$8,990</td>
                    <td>WebstaurantStore</td>
                  </tr>
                  <tr>
                    <td>La Marzocco Linea PB, 2-group</td>
                    <td>$22,050</td>
                    <td>Chris Coffee</td>
                  </tr>
                  <tr>
                    <td>La Marzocco Linea PB, 3-group</td>
                    <td>$26,080</td>
                    <td>Chris Coffee</td>
                  </tr>
                  <tr>
                    <td>Commercial espresso grinders (Fiorenzato, Mazzer, Victoria Arduino)</td>
                    <td>$1,235 to $5,495 each</td>
                    <td>Prima Coffee</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Bellwether's ranges line up with those prices: $5,000 to $35,000 for the espresso machine, $1,500 to $8,000 per grinder, $2,000 to $20,000 for refrigeration, $1,500 to $8,000 for an ice machine and $2,000 to $15,000 for a dishwasher.
            </p>
            <p>
              Leasing or financing equipment spreads the cost out. Joe Coffee estimates it cuts the upfront bill by $20,000 to $40,000, in exchange for a monthly payment. Bellwether says used equipment can save 30% to 50%. See our <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing guide</Link> for how equipment loans and leases work.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Do Coffee Shop Permits and Licenses Cost?</h2>
            <p>
              Permit fees are small next to the build-out, but they vary by city and county. Joe Coffee puts the total at $1,500 to $5,000, and Bellwether at $1,000 to $8,000. Bellwether's line items include a business license ($50 to $500 a year), a food service license ($100 to $1,000), a building permit ($500 to $5,000), a sign permit ($50 to $500) and a music license ($300 to $800 a year).
            </p>
            <p>
              Here is one real fee schedule as an example. Clackamas County, Oregon (2026 fees, effective January 1, 2026) charges:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Restaurant license type</th>
                    <th>Annual license fee</th>
                    <th>Plan review fee (new restaurant)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Limited service</td>
                    <td>$602</td>
                    <td>$809</td>
                  </tr>
                  <tr>
                    <td>0 to 15 seats</td>
                    <td>$876</td>
                    <td>$809</td>
                  </tr>
                  <tr>
                    <td>16 to 50 seats</td>
                    <td>$970</td>
                    <td>$809</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Your county health department sets its own fees. Many also require plan review before you open: King County, Washington, for example, requires plan review approval and a pre-opening inspection for coffee shops and espresso carts. Call your health department before you sign a lease.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Much Cash Should You Keep After Opening?</h2>
            <p>
              Opening day is not the finish line. A new shop needs cash to pay rent, payroll and suppliers while sales build. Bellwether estimates monthly operating costs of $15,000 to $50,000 for a cafe and suggests holding 4 to 6 months of expenses. Crimson Cup tells its customers to have enough cash to cover the first six months. The SBA goes further and tells new owners to count at least one year of monthly expenses when they plan startup costs.
            </p>
            <p>
              Bellwether calls undercapitalization a leading cause of cafe failure. Our guide to <Link to="/restaurant-first-year-cash-flow-surprises">first-year cash flow surprises</Link> covers what tends to go wrong.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Owners Pay to Open a Coffee Shop?</h2>
            <p>
              Crimson Cup, which supplies coffee shops, lists the most common funding sources among its customers:
            </p>
            <ul>
              <li>Checking, savings and investment accounts</li>
              <li>Lines of credit and credit cards</li>
              <li>Bank business loans, including SBA-backed loans</li>
              <li>Loans from family or friends</li>
              <li>Crowdfunding</li>
              <li>Partners or silent investors</li>
            </ul>
            <p>
              For a smaller shop, the SBA microloan program lends up to $50,000, and the average microloan is about $13,000. It can pay for equipment, furniture, inventory, supplies and working capital, with terms up to seven years. It cannot be used to buy real estate. For larger amounts, see <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link>. You can also mix sources, such as your own cash for the deposit and build-out and an equipment lease for the espresso bar.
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
            <p>All sources were checked on December 22, 2026. Ranges from cost guides are each publisher's own estimates; none of them shows its underlying data.</p>
            <ul>
              <li><a href="https://joe.coffee/tools/startup-cost-calculator/" target="_blank" rel="noopener noreferrer">Joe Coffee, Coffee Shop Startup Cost Calculator (2026 pricing)</a></li>
              <li><a href="https://bellwethercoffee.com/blog/coffee-shop-startup-costs" target="_blank" rel="noopener noreferrer">Bellwether Coffee, coffee shop startup costs (2026)</a></li>
              <li><a href="https://www.crimsoncup.com/running-a-coffee-shop/how-much-does-it-cost-to-open-a-coffee-shop" target="_blank" rel="noopener noreferrer">Crimson Cup Coffee &amp; Tea, how much does it cost to open a coffee shop</a></li>
              <li><a href="https://www.7shifts.com/blog/coffee-shop-opening-cost/" target="_blank" rel="noopener noreferrer">7shifts, coffee shop opening cost (April 14, 2025)</a></li>
              <li><a href="https://www.webstaurantstore.com/espresso-machine-2gr-appi/238APLV2B.html" target="_blank" rel="noopener noreferrer">WebstaurantStore, Nuova Simonelli Appia Life two-group volumetric espresso machine</a></li>
              <li><a href="https://www.chriscoffee.com/products/la-marzocco-linea-pb-commercial-espresso-machine" target="_blank" rel="noopener noreferrer">Chris Coffee, La Marzocco Linea PB commercial espresso machine</a></li>
              <li><a href="https://prima-coffee.com/equipment/mahlkonig/e65s-mahlk-pp" target="_blank" rel="noopener noreferrer">Prima Coffee, commercial espresso grinder listings</a></li>
              <li><a href="https://www.clackamas.us/publichealth/ehfees" target="_blank" rel="noopener noreferrer">Clackamas County, Oregon, environmental health fees (effective January 1, 2026)</a></li>
              <li><a href="https://kingcounty.gov/en/dept/dph/certificates-permits-licenses/food-business-permits/permanent-food-business-permit" target="_blank" rel="noopener noreferrer">Public Health Seattle and King County, permanent food business permit</a></li>
              <li><a href="https://www.sba.gov/funding-programs/loans/microloans" target="_blank" rel="noopener noreferrer">U.S. Small Business Administration, microloans</a></li>
              <li><a href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs" target="_blank" rel="noopener noreferrer">U.S. Small Business Administration, calculate your startup costs</a></li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Pick your format first, then get real quotes: a lease, a contractor's bid on the build-out, and equipment prices. Add 3 to 6 months of operating cash on top. If the total is more than you have on hand, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider. For a full restaurant rather than a coffee shop, see the <Link to="/blog/restaurant-opening-costs-breakdown">restaurant opening costs breakdown</Link>.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
