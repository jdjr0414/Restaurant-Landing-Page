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

const PATH = '/popeyes-franchise-cost';
const H1 = "How Much Does a Popeyes Franchise Cost?";

/**
 * Sources, all fetched 2026-12-28: the official Popeyes franchising site (franchising.popeyes.com,
 * content served by the site's own content API: qualification criteria, approval process, markets, FAQ,
 * FDD disclaimer) and Restaurant Brands International's Form 10-K for the year ended December 31, 2025
 * (filed with the SEC February 20, 2026: Popeyes restaurant counts and system-wide sales, US and Canada
 * franchise terms that apply across RBI brands). The current Popeyes FDD could not be obtained from a
 * public source today, so the page quotes no Item 5 or Item 7 figures.
 */
const faqItems = [
  {
    q: "How much does it cost to open a Popeyes?",
    a: "Popeyes does not post a franchise fee or total startup cost on its franchising site. Its FAQ says costs vary with location, configuration, store size and the amount and terms of financing. The full estimate is in Item 7 of the Franchise Disclosure Document, which Popeyes must give you at least 14 days before you sign or pay.",
  },
  {
    q: "How much money do you need to own a Popeyes?",
    a: "The Popeyes franchising site lists a minimum of $500,000 in liquid assets and $1,000,000 in net worth. You also need restaurant experience, preferably in quick-service chicken, on you or your team.",
  },
  {
    q: "What royalty does Popeyes charge?",
    a: "Popeyes does not publish its rate on the franchising site. Its parent, Restaurant Brands International, says royalties for standard restaurants in the US and Canada typically range from 3.0% to 6.0% of gross sales across its brands, and advertising fund contributions range from 2.0% to 5.0%.",
  },
  {
    q: "How long is a Popeyes franchise agreement?",
    a: "Restaurant Brands International says its US and Canada franchise agreements generally run 10 or 20 years, with renewals of 5 to 20 years for an additional franchise fee. Your exact term is in your franchise agreement and FDD.",
  },
  {
    q: "Where is Popeyes looking for franchisees?",
    a: "The franchising site says Popeyes is looking to develop throughout the US and Canada. It lists California, Illinois, Florida and Texas as priority markets, and says the target areas are updated often.",
  },
  {
    q: "How do you become a Popeyes franchisee?",
    a: "Apply online, then go through a discovery call, an application review, an in-person interview with the Popeyes leadership team and final approval. The review covers your quick-service experience, background and credit checks, a business plan and your legal entity documents.",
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

export function PopeyesFranchiseCostPage() {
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
          { name: "Popeyes Franchise Cost", path: PATH },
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
            Popeyes sells franchises across the US, but it keeps its fee and startup numbers inside its disclosure document. Here is what Popeyes and its parent company publish, and what you will only see once you apply.
          </p>
          <div className="quick-answer" role="note" aria-label="Quick answer">
            <p>
              <strong>Quick answer:</strong> Popeyes does not post its franchise fee or total startup cost on its franchising site. Those figures are in its Franchise Disclosure Document, which federal rules say you must get at least 14 days before you sign or pay. What Popeyes does publish: you need at least $500,000 in liquid assets and $1,000,000 in net worth, plus restaurant experience, preferably in quick-service chicken. Its parent, Restaurant Brands International, says US and Canada royalties typically run 3% to 6% of gross sales across its brands, plus 2% to 5% for advertising.
            </p>
          </div>
          <p>
            Pricing a franchise build-out? <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>See restaurant funding options</a> or call <a href={PHONE_HREF}>{PHONE_NUMBER}</a>.
          </p>
          <div className="article__meta">
            <time className="article__date" dateTime="2026-12-28">Updated: December 28, 2026</time>
          </div>

          <section className="prose-block">
            <h2>What Does Popeyes Publish About Franchise Costs?</h2>
            <p>
              Here is every cost-related figure we could confirm from Popeyes' own franchising site and its parent company's annual report, and the ones that are not public:
            </p>
            <div className="comparison__table-wrap">
              <table className="comparison__table">
                <thead>
                  <tr><th>Item</th><th>What the official source says</th><th>Source</th></tr>
                </thead>
                <tbody>
                  <tr><td>Liquid assets</td><td>At least $500,000</td><td>Popeyes franchising site</td></tr>
                  <tr><td>Net worth</td><td>At least $1,000,000</td><td>Popeyes franchising site</td></tr>
                  <tr><td>Franchise fee</td><td>Not posted; in the FDD (Item 5)</td><td>Popeyes franchising site</td></tr>
                  <tr><td>Total startup cost</td><td>Not posted; varies by location, configuration, size and financing</td><td>Popeyes franchising site FAQ</td></tr>
                  <tr><td>Royalty</td><td>3.0% to 6.0% of gross sales, typical for standard US and Canada restaurants across RBI brands</td><td>RBI 2025 Form 10-K</td></tr>
                  <tr><td>Advertising fund</td><td>2.0% to 5.0% of gross sales across RBI brands</td><td>RBI 2025 Form 10-K</td></tr>
                  <tr><td>Agreement term</td><td>Generally 10 or 20 years; renewals of 5 to 20 years for an added fee</td><td>RBI 2025 Form 10-K</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The royalty and advertising ranges cover all of Restaurant Brands International's brands (Tim Hortons, Burger King, Popeyes and Firehouse Subs), not Popeyes alone. RBI says the royalty depends partly on whether it owns or subleases the property to the franchisee. Your actual rates will be in the Popeyes FDD and franchise agreement.
            </p>
          </section>

          <section className="prose-block">
            <h2>Why Can't You Find the Popeyes Franchise Fee on Its Website?</h2>
            <p>
              The Popeyes franchising site says its content is not an offer to sell a franchise, and that an offer can only be made by delivering a Franchise Disclosure Document. Under the FTC Franchise Rule, the FDD is where a franchisor lists its initial fees (Item 5), other fees (Item 6), estimated initial investment (Item 7) and any financial performance representations (Item 19), and you must get it at least 14 calendar days before you sign a binding agreement or pay anything. We could not get the current Popeyes FDD from a public source when we checked on December 28, 2026, so this page quotes no FDD figures and no FDD issue year. Figures you see elsewhere may come from older FDDs. Ask Popeyes for the current one and read Items 5, 6, 7 and 19 before you commit.
            </p>
          </section>

          <section className="prose-block">
            <h2>Who Can Get Approved for a Popeyes Franchise?</h2>
            <p>
              The franchising site lists three kinds of qualifications:
            </p>
            <ul><li><strong>Commitment.</strong> You want an active operating role with a growing brand and you are a results-focused self-starter.</li><li><strong>Experience.</strong> You have restaurant experience, preferably in quick-service chicken, with a proven record of Southern hospitality. You also have, or have built before, the infrastructure and resources to run a business.</li><li><strong>Financial resources.</strong> At least $500,000 in liquid assets and $1,000,000 in net worth.</li></ul>
            <p>
              Popeyes says it is seeking entrepreneurs with a track record of running their own businesses, preferably in quick-service restaurants. This is not a passive investment.
            </p>
          </section>

          <section className="prose-block">
            <h2>What Are the Steps to Open a Popeyes?</h2>
            <ol><li>Apply online through the Popeyes franchising site.</li><li>Have a discovery call about your background and goals.</li><li>Go through application review: quick-service experience, background and credit checks, a business plan and your legal entity documents.</li><li>Meet the Popeyes leadership team in person.</li><li>Get final approval, then start franchisee training and site selection.</li></ol>
            <p>
              The business plan step is where your numbers get tested. Our guide to writing a <Link to="/restaurant-business-plan">restaurant business plan</Link> covers the sections and the break-even math.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Big Is Popeyes, and How Many Stores Are Franchised?</h2>
            <p>
              At the end of 2025, Restaurant Brands International reported 3,578 Popeyes restaurants in the US and Canada. Of those, 3,483 were franchised and 95 were company restaurants, so about 97% are franchised (our math). Popeyes system-wide sales in the US and Canada were $6.076 billion in 2025. Worldwide, there were 5,413 Popeyes restaurants in 51 countries and territories. The franchising site lists California, Illinois, Florida and Texas as priority markets for new development.
            </p>
          </section>

          <section className="prose-block">
            <h2>How Do Popeyes Franchisees Pay for the Build-Out?</h2>
            <p>
              Popeyes' own FAQ says the cost depends partly on the amount and terms of your financing. Most owners use some mix of cash, an SBA or bank loan, and equipment financing, and lenders will want your FDD budget, lease and operating history. See <Link to="/restaurant-franchise-financing">restaurant franchise financing</Link>, <Link to="/sba-loans-for-restaurants">SBA loans for restaurants</Link> and <Link to="/restaurant-equipment-financing-guide">restaurant equipment financing</Link>, and test a payment against expected sales with the <Link to="/restaurant-loan-calculator">restaurant loan calculator</Link>. Comparing chicken brands? See what the FDDs say about <Link to="/wingstop-franchise-cost">Wingstop franchise cost</Link> and <Link to="/chick-fil-a-franchise-cost">Chick-fil-A franchise cost</Link>.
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
              <li><a href="https://franchising.popeyes.com/" target="_blank" rel="noopener noreferrer">Popeyes Franchising (official site)</a>: qualification criteria ($500,000 liquid assets, $1,000,000 net worth, restaurant experience), five-step approval process, development markets and priority markets, FAQ on costs, and the statement that a franchise offer is made only through a Franchise Disclosure Document.</li>
              <li><a href="https://www.sec.gov/Archives/edgar/data/1618756/000161875626000017/qsr-20251231.htm" target="_blank" rel="noopener noreferrer">Restaurant Brands International Inc., Form 10-K for the year ended December 31, 2025</a> (filed February 20, 2026): US and Canada franchise agreement terms, royalty range of 3.0% to 6.0%, advertising contributions of 2.0% to 5.0%; Popeyes restaurant counts (3,578 US and Canada; 3,483 franchised, 95 company; 5,413 worldwide in 51 countries and territories) and $6.076 billion US and Canada system-wide sales.</li>
              <li><a href="https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-436" target="_blank" rel="noopener noreferrer">FTC Franchise Rule, 16 CFR Part 436</a>: disclosure document due at least 14 calendar days before signing or paying (436.2); Items 5, 6, 7 and 19 (436.5).</li>
              <li>All sources checked December 28, 2026. No Popeyes Franchise Disclosure Document was available to us from a public source that day.</li>
            </ul>
            <p>
              This site is not affiliated with, endorsed by or sponsored by Popeyes or Restaurant Brands International. Brand names are trademarks of their owners.
            </p>
          </section>

          <section className="prose-block">
            <h2>Next Steps</h2>
            <p>
              Check that you meet the $500,000 liquid and $1,000,000 net worth minimums, then ask Popeyes for its current FDD and read the fee and startup tables closely. Once you have a site and a budget, line up the money. <a href={FIND_MATCH_URL} target="_blank" rel={AXIANT_LINK_REL}>Review restaurant financing options</a>. Not all applicants qualify; terms vary by provider.
            </p>
          </section>
        </div>
      </main>
      <CTA />
    </>
  );
}
