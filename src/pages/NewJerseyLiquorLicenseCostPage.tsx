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

const PATH = '/new-jersey-liquor-license-cost';
const H1 = 'How Much Is a Liquor License in New Jersey?';

/**
 * Fees and rules come from the New Jersey Division of Alcoholic Beverage Control: the ABC Handbook
 * (October 2026 edition), the ABC Handbook for Municipal Issuing Authorities, and N.J.S.A. 33:1-12
 * (statutory fee limits; text current as of 2024-01-01 via FindLaw, the version linked from ABC's
 * legal resources). The auction example is the Township of Mantua's June 2026 public notice.
 * Computed figures are sums or percentages of those numbers. Sources checked 2026-12-22.
 */
const faqItems = [
  {
    q: 'How much is a liquor license in New Jersey?',
    a: 'The yearly license fee is set by your town, between $250 and $2,500 for a plenary retail consumption license (a bar or restaurant license), plus a $200 state filing fee. The bigger cost is getting a license at all. Towns can issue only one consumption license per 3,000 residents, so most owners buy an existing license from a current holder or bid at a town auction, and that price is set by the market, not the state.',
  },
  {
    q: 'Why are New Jersey liquor licenses so expensive?',
    a: 'Because the supply is capped. Since 1947 a town can issue only one plenary retail consumption license for every 3,000 residents, and a new one appears only when the population grows. When a town does have a new license, it usually auctions it to the highest bidder. The Township of Mantua\'s June 2026 notice set a minimum bid of $500,000 for one license.',
  },
  {
    q: 'What is a plenary retail consumption license?',
    a: 'It is the license a New Jersey bar or restaurant needs to serve alcohol by the drink. It also allows package sales from the public barroom. The town sets its fee each year by ordinance, within the $250 to $2,500 range in N.J.S.A. 33:1-12.',
  },
  {
    q: 'How much does it cost to transfer a liquor license in New Jersey?',
    a: 'The town charges 10% of its annual license fee for a person-to-person or a place-to-place transfer, or 20% if both happen at once. The Division of ABC charges a $200 filing fee, and a $75 bulk sale permit applies if you are also buying the seller\'s alcohol inventory. The town keeps its fee whether or not it approves the transfer.',
  },
  {
    q: 'Can I get a new liquor license in New Jersey instead of buying one?',
    a: 'Only if your town has room under the population cap. If it does, it usually holds a public sale and awards the license to the highest qualified bidder, or less often accepts applications under the "historical method." Otherwise you buy an existing license, or an inactive license can be moved in from another town through an intermunicipal transfer.',
  },
  {
    q: 'Can a lender take a New Jersey liquor license if I default?',
    a: 'Generally no. The ABC Handbook says a license is not generally subject to lien, levy or attachment to pay a creditor. The exceptions are federal or state tax liens, where the IRS or the New Jersey Division of Taxation can auction the right to apply for a transfer, and certain bankruptcy or insolvency proceedings.',
  },
];

export function NewJerseyLiquorLicenseCostPage() {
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
          { name: 'Liquor License Financing', path: '/restaurant-liquor-license-financing' },
          { name: 'New Jersey Liquor License Cost', path: PATH },
        ]}
      />
      <WebPageSchema name={H1} description={meta.description} urlPath={PATH} datePublished="2026-12-22" dateModified="2026-12-22" />
      <BlogFaqSchema items={faqItems} urlPath={PATH} />
      <PageHero />
      <main className="page-main supporting-page">
        <div className="page-content">
          <h1 className="page-title">{H1}</h1>
          <p className="page-lead">
            In New Jersey the license fee is the small number. Your town sets it, the state caps it, and it rarely tops a few thousand dollars a year. The large number is what you pay to get a license in the first place, because towns can only have so many. Here is how both parts work.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> A New Jersey bar or restaurant license (plenary retail consumption) carries a yearly town fee of $250 to $2,500, set by local ordinance, plus a $200 state filing fee. Towns may issue only one such license per 3,000 residents, so most owners buy an existing license privately or win one at a town auction. Those prices are set by the market; Mantua Township's June 2026 auction notice set a $500,000 minimum bid.
            </p>
          </div>
          <p>
            Buying a license and building out a bar at the same time? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-22">Updated: December 22, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Are the New Jersey Liquor License Fees?</h2>
            <p>
              Retail licenses are issued and renewed by your municipality (the governing body or a local ABC board), and the state Division of Alcoholic Beverage Control (ABC) collects a filing fee. These are the fee rules in N.J.S.A. 33:1-12 and ABC's handbooks (checked December 22, 2026):
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>License or fee</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Bar or restaurant license, town fee</td>
                    <td>$250 to $2,500/yr</td>
                  </tr>
                  <tr>
                    <td>Seasonal license</td>
                    <td>75% of town fee</td>
                  </tr>
                  <tr>
                    <td>Liquor store license, town fee</td>
                    <td>$125 to $2,500/yr</td>
                  </tr>
                  <tr>
                    <td>State filing fee</td>
                    <td>$200</td>
                  </tr>
                  <tr>
                    <td>Transfer, owner or location</td>
                    <td>10% of town fee</td>
                  </tr>
                  <tr>
                    <td>Bulk sale permit</td>
                    <td>$75</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The seasonal license runs May 1 to November 14. The transfer fee is 20% when both the owner and the location change. The bulk sale permit applies when you also buy the seller's alcohol stock. The state filing fee is due with each new license, renewal or transfer application.
            </p>
            <p>
              A town changes its fee by ordinance, and the statute limits a year-over-year change to 20% of the prior year's fee or $500, whichever is less. Ask your municipal clerk for your town's current fee; it is the only way to know where in the $250 to $2,500 range you fall.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Do New Jersey Liquor Licenses Cost So Much to Buy?</h2>
            <p>
              The fee table is not what drives the price. Supply is. Under the ABC Act, a town can issue one plenary retail consumption license for every 3,000 residents and one distribution license for every 7,500. Licenses issued before the cap took effect were grandfathered, and every town may issue at least one of each. ABC's handbook says that because of the cap, new licenses are only issued in towns whose population grows.
            </p>
            <p>
              That leaves three ways to get a license:
            </p>
            <ul>
              <li><strong>Buy an existing license</strong> from a current holder, then get the town to approve the transfer to you and your location.</li>
              <li><strong>Bid on a new license</strong> when a town has one to issue. ABC says towns usually hold a public sale and award it to the highest bidder, and they can attach conditions, such as running a restaurant.</li>
              <li><strong>Move in an inactive license</strong> from another town through an intermunicipal transfer. Your municipal clerk can explain whether this is possible where you are.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>What Does a New Jersey Liquor License Sell For?</h2>
            <p>
              Private sales are negotiated between buyer and seller, and the state does not publish their prices. Town auctions are public, so their notices give one checkable data point. In June 2026 the Township of Mantua (Gloucester County) advertised one plenary retail consumption license with these terms:
            </p>
            <ul>
              <li>Minimum acceptable bid: $500,000.</li>
              <li>Bid deposit: 20% of the bid with the sealed bid, plus a complete ABC application and the $200 filing fee.</li>
              <li>Bids due August 12, 2026.</li>
              <li>The winner must open and operate a restaurant or bar within two years, or the license is rescinded.</li>
              <li>Bidders must certify how they will fund 100% of the bid and show a lease, option or ownership interest in a zoned location.</li>
            </ul>
            <p>
              One town's minimum bid is not a statewide price. Prices differ by town and by how many licenses are available, so get recent sales for your town from a licensing attorney or broker before you sign a lease that depends on a license.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Would a Restaurant Pay in Fees?</h2>
            <p>
              Here are the fees, not counting the purchase price, for a restaurant buying an existing consumption license in a town at the low end and the high end of the range:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr>
                    <th>Fee</th>
                    <th>$250 town</th>
                    <th>$2,500 town</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Transfer (10%)</td>
                    <td>$25</td>
                    <td>$250</td>
                  </tr>
                  <tr>
                    <td>State filing fee</td>
                    <td>$200</td>
                    <td>$200</td>
                  </tr>
                  <tr>
                    <td>Bulk sale permit</td>
                    <td>$75</td>
                    <td>$75</td>
                  </tr>
                  <tr>
                    <td>Yearly renewal</td>
                    <td>$450</td>
                    <td>$2,700</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The renewal row is the town fee plus the $200 state fee. If the license is also moving to your address, the transfer fee doubles to 20% ($50 or $500). Plan for other costs the fee table does not show: the two legal notices of intent to transfer, fingerprinting, attorney fees for the transfer, and the build-out.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Does a Liquor License Transfer Work in New Jersey?</h2>
            <p>
              The town that issued the license must approve the transfer by resolution. ABC's handbook lists these steps:
            </p>
            <ol>
              <li>The buyer files a full retail license application with the town and pays the transfer fee and the $200 state filing fee.</li>
              <li>The buyer publishes two legal notices of intent to transfer, which give the public a chance to object.</li>
              <li>The seller gives the town a written consent to transfer.</li>
              <li>The buyer gets a Certificate of Sales Tax Authority and an Alcoholic Beverage Retail Licensee Clearance Certificate from the Division of Taxation.</li>
              <li>If anyone objects in writing, the town holds a hearing. Then the governing body or ABC board approves or denies the transfer by resolution.</li>
            </ol>
            <p>
              Once you hold the license, it renews every year effective July 1. File the renewal and fees with the town by June 30. If you miss the 30 days after that, the town can no longer act on it and you must petition the ABC Director by July 30, or the license lapses and ceases to exist.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Owners Pay for a New Jersey Liquor License?</h2>
            <p>
              The yearly fees come out of operating cash. The purchase is the hard part, and ABC's handbook says a license is not generally subject to lien, levy or attachment by a creditor, so lenders usually look at the whole business: sales history, the real estate or lease, equipment, and the owners' credit. Owners combine savings, seller terms, a <Link to="/restaurant-term-loans">restaurant term loan</Link>, or an <Link to="/sba-loans-for-restaurants">SBA loan for restaurants</Link> when the license comes with buying a restaurant. Town auctions also require proof of funds, so line up the money before you bid.
            </p>
            <p>
              See <Link to="/restaurant-liquor-license-financing">restaurant liquor license financing</Link> for how each option works and <Link to="/bar-financing">bar financing</Link> if alcohol is your main business. Comparing states? See the <Link to="/texas-liquor-license-cost">Texas</Link> and <Link to="/florida-liquor-license-cost">Florida</Link> liquor license cost guides.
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
              <li><a href="https://www.njoag.gov/wp-content/uploads/2026/11/NJ-ABC-Handbook-10_2026-1.pdf" target="_blank" rel="noopener noreferrer">New Jersey Division of ABC, ABC Handbook (October 2026)</a> (buying a license, population limits, license transfer, renewal and lapse, municipal fees, liens), linked from the <a href="https://www.njoag.gov/about/divisions-and-offices/division-of-alcoholic-beverage-control-home/licensing-bureau-applications-and-information/retail/" target="_blank" rel="noopener noreferrer">ABC Retail licensing page</a></li>
              <li><a href="https://nj.gov/oag/abc/downloads/abcmunicipalhandbook.pdf" target="_blank" rel="noopener noreferrer">New Jersey Division of ABC, Handbook for Municipal Issuing Authorities</a> (statutory fee limits, 10% and 20% transfer fees, $200 State filing fee, $75 bulk sale fee, public sale method)</li>
              <li><a href="https://codes.findlaw.com/nj/title-33-intoxicating-liquors/nj-st-sect-33-1-12/" target="_blank" rel="noopener noreferrer">N.J.S.A. 33:1-12</a> (fee limits and the 20% or $500 limit on yearly changes; text current as of January 1, 2024)</li>
              <li><a href="https://mantuatownship.com/wp-content/uploads/2026/06/Public-Notice-Liquor-License-Bid-Published-June-10-2026.pdf" target="_blank" rel="noopener noreferrer">Township of Mantua, Notice of Public Bidding for One Plenary Retail Consumption License</a> (published June 10, 2026)</li>
              <li>All sources checked December 22, 2026.</li>
            </ul>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Ask your municipal clerk for the town's license fee and whether any license is available, then price existing licenses before you commit to a location. If the license, build-out and opening inventory add up to more than your cash on hand, <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
