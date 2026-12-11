import { useParams, Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { ArticleSchema } from '../components/ArticleSchema';
import { BreadcrumbSchema } from '../components/BreadcrumbSchema';
import { BlogFaqSchema } from '../components/BlogFaqSchema';
import { TopicFaqBlock } from '../components/TopicFaqBlock';
import { HowToSchema } from '../components/HowToSchema';
import { getBlogPost } from '../data/blogPosts';
import { getBlogContent } from '../data/blogContent';
import { RelatedArticles } from '../components/RelatedArticles';
import { FIND_MATCH_URL, AXIANT_LINK_REL, SITE_NAME, PHONE_NUMBER, PHONE_HREF } from '../config';
import '../styles/globals.css';
import '../styles/landing.css';
import '../styles/layout.css';
import '../styles/blog.css';

/** ROG-A002 (2026-12-11): posts whose body content already shows its FAQ questions (live check).
 * Every other post with faqItems renders them visibly below the body so the FAQPage JSON-LD
 * matches what the page shows (Google FAQ markup rule). */
/** Posts whose body has its own FAQ heading (different questions): the added block is titled
 * "More Questions" so the page never shows two identical headings. */
const BODY_HAS_FAQ_HEADING = new Set<string>(["average-monthly-sales-funding-amount", "bar-and-brewery-funding", "best-financing-options-for-restaurants", "food-truck-inventory-funding", "food-truck-payroll-funding", "food-truck-permit-costs", "food-truck-seasonal-cash-flow", "food-truck-second-unit", "food-truck-working-capital", "full-service-restaurant-cash-flow", "funding-options-for-new-restaurants", "how-long-restaurant-funding-takes", "how-much-restaurant-cash-advance-qualify", "how-restaurant-owners-fund-growth", "how-restaurant-owners-use-working-capital", "how-restaurants-handle-seasonal-cash-flow", "how-to-fund-restaurant-equipment-repairs", "manage-restaurant-payroll-during-slow-seasons", "mca-debt-warning-signs-restaurant", "mobile-catering-funding", "pizzeria-funding-options", "quick-service-restaurant-funding", "restaurant-accounting-software", "restaurant-accounts-payable-strategy", "restaurant-acquisition-funding", "restaurant-ada-compliance", "restaurant-allergen-compliance", "restaurant-annual-budget-planning", "restaurant-average-check-increase", "restaurant-back-of-house-staffing", "restaurant-back-to-school", "restaurant-backup-generator-cost", "restaurant-bakery-funding", "restaurant-bank-statement-requirements", "restaurant-bank-statements-required", "restaurant-bar-inventory-funding", "restaurant-bbq-smokehouse-funding", "restaurant-behind-on-rent-what-to-do", "restaurant-break-even-analysis", "restaurant-breakfast-restaurant-funding", "restaurant-bridge-loan-alternative", "restaurant-brunch-cash-flow", "restaurant-business-capital-planning", "restaurant-business-growth-strategies", "restaurant-business-loan-alternatives", "restaurant-busy-season-preparation", "restaurant-calorie-labeling", "restaurant-cap-ex-planning", "restaurant-capital-planning-guide", "restaurant-card-processing-volume", "restaurant-cash-flow-management-guide", "restaurant-cash-flow-mistakes", "restaurant-cash-flow-problems-and-solutions", "restaurant-catering-deposit", "restaurant-catering-deposit-funding", "restaurant-catering-revenue-stream", "restaurant-chef-recruitment", "restaurant-closing-due-to-cash-flow", "restaurant-coffee-shop-funding", "restaurant-cogs-tracking", "restaurant-commercial-dishwasher-repair", "restaurant-commercial-oven-broke", "restaurant-commercial-refrigerator-cost", "restaurant-commercial-water-heater-repair", "restaurant-compliance-licenses", "restaurant-concept-pivot-funding", "restaurant-consignment-inventory", "restaurant-construction-delay", "restaurant-contract-catering", "restaurant-cooking-class-revenue", "restaurant-cooking-equipment-cost", "restaurant-corporate-accounts", "restaurant-corporate-catering-income", "restaurant-cost-management-guide", "restaurant-credit-card-cash-flow-delay", "restaurant-credit-card-deposits-delayed", "restaurant-cross-training-staff", "restaurant-days-cash-on-hand", "restaurant-debt-management-guide", "restaurant-delivery-app-fees", "restaurant-delivery-direct-vs-app", "restaurant-delivery-fleet", "restaurant-depreciation-reality", "restaurant-electrical-upgrade", "restaurant-email-marketing", "restaurant-emergency-funding-options", "restaurant-employee-health-insurance", "restaurant-employee-retention-cost", "restaurant-equipment-financing-explained", "restaurant-equipment-repair-cost", "restaurant-equipment-replacement-funding", "restaurant-event-catering-capital", "restaurant-exhaust-hood-cleaning-cost", "restaurant-expansion-financing-guide", "restaurant-expense-reduction-strategies", "restaurant-factor-rate-explained", "restaurant-farm-to-table", "restaurant-fica-tip-credit", "restaurant-financial-decision-guide", "restaurant-financial-health-guide", "restaurant-financial-planning-guide", "restaurant-financial-risk-management", "restaurant-financial-survival-guide", "restaurant-fine-dining-cash-flow", "restaurant-fire-suppression", "restaurant-fixed-costs-vs-revenue", "restaurant-flood-damage-recovery", "restaurant-food-cost-2026-what-to-do", "restaurant-food-cost-crisis", "restaurant-food-hall-booth", "restaurant-food-handler-certification", "restaurant-food-truck-funding", "restaurant-franchise-fees", "restaurant-franchise-funding", "restaurant-franchise-vs-independent", "restaurant-front-of-house-labor", "restaurant-fryer-replacement-cost", "restaurant-funding-250000", "restaurant-funding-all-states", "restaurant-funding-amounts-by-state", "restaurant-funding-approval-time", "restaurant-funding-atlanta", "restaurant-funding-baltimore", "restaurant-funding-boston", "restaurant-funding-charlotte", "restaurant-funding-chicago", "restaurant-funding-dallas", "restaurant-funding-declined", "restaurant-funding-denver", "restaurant-funding-houston", "restaurant-funding-kansas-city", "restaurant-funding-las-vegas", "restaurant-funding-los-angeles", "restaurant-funding-miami", "restaurant-funding-nashville", "restaurant-funding-new-york", "restaurant-funding-no-collateral", "restaurant-funding-north-carolina", "restaurant-funding-philadelphia", "restaurant-funding-portland", "restaurant-funding-repayment-percentage", "restaurant-funding-same-day", "restaurant-funding-san-antonio", "restaurant-funding-san-diego", "restaurant-funding-seattle", "restaurant-funding-strategy-guide", "restaurant-funding-with-bad-credit", "restaurant-garden-outdoor-space", "restaurant-ghost-kitchen-guide", "restaurant-gift-card-liability", "restaurant-gift-card-program-strategy", "restaurant-gift-card-sales", "restaurant-google-reviews-guide", "restaurant-gross-profit-guide", "restaurant-group-reservations", "restaurant-growth-funding-guide", "restaurant-health-department-failed-inspection", "restaurant-health-inspection-urgent-repairs", "restaurant-hiring-cost", "restaurant-holiday-party-season", "restaurant-holiday-rush-preparation", "restaurant-hood-system-repair", "restaurant-hvac-restaurant", "restaurant-ice-machine-repair-cost", "restaurant-insurance-costs", "restaurant-insurance-premium", "restaurant-inventory-cost-control", "restaurant-inventory-software", "restaurant-inventory-software-roi", "restaurant-investment-planning-guide", "restaurant-invoice-factoring", "restaurant-invoice-financing", "restaurant-italian-restaurant-funding", "restaurant-june-checklist-2026", "restaurant-kitchen-fire-recovery", "restaurant-kitchen-remodel", "restaurant-kpi-guide", "restaurant-labor-cost-increase", "restaurant-labor-cost-percentage", "restaurant-labor-shortage-funding", "restaurant-late-vendor-payments", "restaurant-liquor-license-renewal", "restaurant-loan-vs-cash-advance", "restaurant-local-seo-guide", "restaurant-loyalty-program-cost", "restaurant-lunch-vs-dinner", "restaurant-make-payroll-friday", "restaurant-marketing-budget-funding", "restaurant-marketing-campaign-funding", "restaurant-menu-expansion", "restaurant-merchandise-revenue", "restaurant-merchant-cash-advance-explained", "restaurant-mexican-restaurant-funding", "restaurant-mid-year-financial-checkup-2026", "restaurant-minimum-monthly-revenue", "restaurant-minimum-wage-cash-flow", "restaurant-monthly-pnl-review", "restaurant-multi-unit-expansion", "restaurant-occupancy-cost-ratio", "restaurant-opening-costs-breakdown", "restaurant-opening-delayed", "restaurant-operational-finance-guide", "restaurant-organic-ingredients", "restaurant-outdoor-dining-investment", "restaurant-outdoor-patio-permit", "restaurant-overdraft-problems", "restaurant-overtime-costs", "restaurant-owner-salary-guide", "restaurant-parking-lot", "restaurant-payroll-cash-flow-timing", "restaurant-payroll-gap", "restaurant-payroll-management-guide", "restaurant-payroll-software", "restaurant-payroll-stress", "restaurant-pest-control-costs", "restaurant-pop-up-funding", "restaurant-portion-control", "restaurant-pos-system-costs", "restaurant-pos-upgrade-funding", "restaurant-power-outage-loss", "restaurant-pre-opening-costs", "restaurant-private-dining", "restaurant-private-events-revenue", "restaurant-processing-statements", "restaurant-profit-margin-guide", "restaurant-profit-margins-falling", "restaurant-qr-code-menu", "restaurant-refinance-debt", "restaurant-refrigeration-emergency", "restaurant-remodel-funding", "restaurant-renovation-closure", "restaurant-renovation-funding-options", "restaurant-rent-increase", "restaurant-rent-vs-revenue", "restaurant-reopen-after-crisis", "restaurant-repair-reserve", "restaurant-repayment-term-length", "restaurant-retention-bonus", "restaurant-revenue-down-costs-up", "restaurant-roof-repair", "restaurant-sandwich-deli-funding", "restaurant-scheduling-software-guide", "restaurant-scheduling-strategy", "restaurant-seafood-costs", "restaurant-seafood-restaurant-cash-flow", "restaurant-seasonal-budget-planning", "restaurant-second-location-costs", "restaurant-security-cameras", "restaurant-signage-branding", "restaurant-six-months-statements", "restaurant-slow-monday-cash-flow", "restaurant-slow-season-survival", "restaurant-soft-opening", "restaurant-split-shifts", "restaurant-staff-training-cost", "restaurant-steakhouse-funding", "restaurant-summer-2026-cash-flow-guide", "restaurant-summer-slump", "restaurant-supplier-price-increase", "restaurant-sushi-restaurant-cash-flow", "restaurant-sustainability-upgrades", "restaurant-table-turnover-strategy", "restaurant-takeout-packaging", "restaurant-tax-season-cash-flow", "restaurant-temporary-staff", "restaurant-theft-recovery", "restaurant-third-party-delivery", "restaurant-tip-credit-explained", "restaurant-tip-sharing-guide", "restaurant-tipped-minimum", "restaurant-tourism-seasonal", "restaurant-turnover-cost", "restaurant-upselling-training", "restaurant-utility-bills-spike", "restaurant-utility-costs", "restaurant-valuation-guide", "restaurant-vegan-plant-based-funding", "restaurant-vendor-cut-off-credit", "restaurant-walk-in-cooler-broke-what-to-do", "restaurant-walk-in-cooler-maintenance", "restaurant-walk-in-freezer-emergency", "restaurant-weather-impact", "restaurant-website-ordering", "restaurant-weekly-cash-flow-tracker", "restaurant-wine-beer-program", "restaurant-worker-shortage", "restaurant-workers-comp-cost", "restaurant-zoning-permits", "what-restaurant-mca-restructuring-actually-does", "when-restaurants-need-money-fast", "why-restaurants-cant-make-payroll", "why-restaurants-run-out-of-cash"]);
const FAQ_ALREADY_IN_BODY = new Set<string>(["quick-service-restaurant-funding", "restaurant-busy-season-preparation", "restaurant-credit-card-cash-flow-delay", "restaurant-event-catering-capital", "restaurant-financial-planning-guide", "restaurant-franchise-funding", "restaurant-funding-new-york", "restaurant-labor-shortage-funding", "restaurant-opening-costs-breakdown", "restaurant-overdraft-problems", "restaurant-payroll-gap", "restaurant-pre-opening-costs", "restaurant-refrigeration-emergency", "restaurant-rent-increase", "restaurant-second-location-costs", "restaurant-slow-season-survival", "restaurant-staff-training-cost", "restaurant-tourism-seasonal", "restaurant-wine-beer-program"]);


const META_DESC_MAX = 155;

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPost(slug) : undefined;

  if (!post) {
    return (
      <>
        <SeoHead
          title={`Post not found | ${SITE_NAME}`}
          description="The requested blog post was not found."
          canonicalPath={`/blog/${slug ?? ''}`}
          noindex
        />
        <main className="page-main">
          <div className="page-content">
            <h1>Post not found</h1>
            <p><Link to="/blog">Back to blog</Link></p>
          </div>
        </main>
      </>
    );
  }

  const content = getBlogContent(slug!, post);
  const metaDesc = post.description.length > META_DESC_MAX
    ? post.description.slice(0, META_DESC_MAX).trim().replace(/\s+\S*$/, '') + '…'
    : post.description;
  const titleTag = post.metaTitle ?? `${post.title} | ${SITE_NAME}`;
  const breadcrumbItems = [
    { name: 'Restaurant Cash Advance', path: '/restaurant-cash-advance' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  return (
    <>
      <SeoHead
        title={titleTag}
        description={metaDesc}
        canonicalPath={`/blog/${post.slug}`}
        ogType="article"
        noindex={!post.hasCustomContent}
      />
      <ArticleSchema
        headline={post.title}
        description={post.description}
        datePublished={post.publishedDate}
        urlPath={`/blog/${post.slug}`}
        keywords={post.keywords}
        dateModified={post.dateModified}
      />
      {post.faqItems && post.faqItems.length > 0 && (
        <BlogFaqSchema items={post.faqItems} urlPath={`/blog/${post.slug}`} />
      )}
      {post.howToSteps && post.howToSteps.length > 0 && (
        <HowToSchema
          name={post.title}
          description={post.description}
          urlPath={`/blog/${post.slug}`}
          steps={post.howToSteps}
        />
      )}
      <BreadcrumbSchema items={breadcrumbItems} />
      <main className="page-main">
        <article className="article">
          <div className="article__inner">
            <nav className="article__breadcrumb" aria-label="Breadcrumb">
              {breadcrumbItems.map((item, i) => (
                <span key={item.path}>
                  {i > 0 && <span className="article__breadcrumb-sep" aria-hidden> / </span>}
                  {i < breadcrumbItems.length - 1 ? (
                    <Link to={item.path} className="article__breadcrumb-link">{item.name}</Link>
                  ) : (
                    <span className="article__breadcrumb-current">{item.name}</span>
                  )}
                </span>
              ))}
            </nav>
            <header className="article__header">
              <h1 className="article__title">{post.title}</h1>
              <div className="article__meta">
                <time className="article__date" dateTime={post.publishedDate}>
                  Published: {new Date(post.publishedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </time>
                {post.dateModified && post.dateModified !== post.publishedDate && (
                  <>
                    <span className="article__meta-sep" aria-hidden> · </span>
                    <time className="article__date" dateTime={post.dateModified}>
                      Updated: {new Date(post.dateModified).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </time>
                  </>
                )}
                <span className="article__meta-sep" aria-hidden> · </span>
                <span className="article__reviewed">Editorially reviewed</span>
              </div>
            </header>
            <div className="article__body prose" {...(post.faqItems?.length ? { 'data-speakable-faq': '' } : {})}>
              {content}
              {post.faqItems?.length && !FAQ_ALREADY_IN_BODY.has(post.slug) ? (
                <section className="prose-block" id="faq">
                  <h2>{BODY_HAS_FAQ_HEADING.has(post.slug) ? 'More Questions' : 'Frequently Asked Questions'}</h2>
                  <TopicFaqBlock items={post.faqItems} />
                </section>
              ) : null}
              <RelatedArticles currentSlug={slug!} />
            </div>
            <footer className="article__footer">
              <div className="article__cta-block">
                <h3 className="article__cta-heading">
                  Ready to explore your options?
                </h3>
                <p className="article__cta-lead">
                  Restaurant owners dealing with payroll gaps, equipment emergencies, or cash flow problems use these
                  guides to understand their options — then take action.
                </p>
                <div className="article__cta-actions">
                  <a
                    href={FIND_MATCH_URL}
                    target="_blank"
                    rel={AXIANT_LINK_REL}
                    className="btn btn-primary"
                  >
                    See What Funding Options Are Available
                  </a>
                  <Link to="/consultation" className="btn btn-secondary">
                    Talk to Someone — Free Call
                  </Link>
                </div>
                <p className="article__cta-phone">
                  Or call directly:{' '}
                  <a href={PHONE_HREF} className="article__cta-phone-link">
                    {PHONE_NUMBER}
                  </a>
                </p>
              </div>
            </footer>
          </div>
        </article>
      </main>
    </>
  );
}
