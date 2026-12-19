/* MediaHedge reader-navigation enhancements for Obsidian Publish. */

(() => {
  "use strict";

  const legacyWikiPathPattern = /\/wiki\/?$/;
  if (legacyWikiPathPattern.test(window.location.pathname)) {
    const homeUrl = new URL(window.location.href);
    homeUrl.pathname = homeUrl.pathname.replace(legacyWikiPathPattern, "/MediaHedge+Knowledgebase");
    homeUrl.search = "";
    homeUrl.hash = "";
    window.location.replace(homeUrl.href);
    return;
  }

  // BEGIN GENERATED READER LABELS
  const readerLabels = new Map([
    ["MediaHedge Knowledgebase.md", "Welcome & Start Here"],
    ["wiki", "Finance Library"],
    ["wiki/concepts", "Financing Essentials"],
    ["wiki/entities", "Programs & Organizations"],
    ["wiki/syntheses", "Guides & Decision Maps"],
    ["wiki/concepts/cash-control-and-waterfalls.md", "Cash Control & Waterfalls"],
    ["wiki/concepts/chain-of-title-and-rights.md", "Chain of Title and Rights Clearance"],
    ["wiki/concepts/completion-protection.md", "Completion Protection"],
    ["wiki/concepts/defaults-workouts-and-recoveries.md", "Defaults, Workouts & Recoveries"],
    ["wiki/concepts/distribution-economics.md", "Distribution Economics"],
    ["wiki/concepts/equity-financing-and-recoupment.md", "Equity Financing and Recoupment"],
    ["wiki/concepts/financier-return-economics.md", "Financing-Partner Return Economics"],
    ["wiki/concepts/forward-flow-governance.md", "Financing-Partner Governance"],
    ["wiki/concepts/full-financing.md", "Full Financing"],
    ["wiki/concepts/gap-collateral.md", "Gap Collateral"],
    ["wiki/concepts/grants-and-soft-money.md", "Grants, Fiscal Sponsorship and Soft Money"],
    ["wiki/concepts/incentive-monetization.md", "Turning Production Incentives into Cash"],
    ["wiki/concepts/international-coproduction.md", "International Coproduction"],
    ["wiki/concepts/ip-monetization-beyond-screen.md", "Monetizing IP Beyond the Screen"],
    ["wiki/concepts/loan-sizing.md", "Loan Sizing"],
    ["wiki/concepts/monitoring-and-servicing.md", "Monitoring & Servicing"],
    ["wiki/concepts/portfolio-construction.md", "Portfolio Construction"],
    ["wiki/concepts/pre-sales-collateral.md", "Pre-Sales Collateral"],
    ["wiki/concepts/production-insurance.md", "Production Insurance"],
    ["wiki/concepts/proposed-federal-film-tv-credit.md", "Proposed Federal Film and Television Credit"],
    ["wiki/concepts/protection-stack.md", "Protection Stack"],
    ["wiki/concepts/section-168k-film-tv-deductions.md", "Section 168(k): Film and Television Deductions"],
    ["wiki/concepts/security-package.md", "Security Package"],
    ["wiki/concepts/surety-credit-protection.md", "Surety & Credit Protection"],
    ["wiki/concepts/tax-credit-collateral.md", "Tax-Credit Collateral"],
    ["wiki/concepts/television-and-streaming-finance.md", "Television and Streaming Finance"],
    ["wiki/entities/california-film-incentives.md", "California Film and Television Incentives"],
    ["wiki/entities/georgia-film-incentives.md", "Georgia Film and Television Incentives"],
    ["wiki/entities/illinois-film-incentives.md", "Illinois Film and Television Incentives"],
    ["wiki/entities/louisiana-film-incentives.md", "Louisiana Film and Television Incentives"],
    ["wiki/entities/massachusetts-film-incentives.md", "Massachusetts Film and Television Incentives"],
    ["wiki/entities/mediahedge.md", "About the Publisher"],
    ["wiki/entities/new-jersey-film-incentives.md", "New Jersey Film and Television Incentives"],
    ["wiki/entities/new-mexico-film-incentives.md", "New Mexico Film and Television Incentives"],
    ["wiki/entities/new-york-film-incentives.md", "New York Film and Television Incentives"],
    ["wiki/glossary.md", "Plain-English Glossary"],
    ["wiki/overview.md", "How Film Lending Works"],
    ["wiki/syntheses/completion-bond-companies.md", "Film and TV Completion Bond Companies"],
    ["wiki/syntheses/credit-lifecycle.md", "Film-Finance Credit Lifecycle"],
    ["wiki/syntheses/film-finance-external-directories.md", "Film Finance and Funding Directories"],
    ["wiki/syntheses/film-finance-worked-example.md", "Film Finance Worked Example and Model"],
    ["wiki/syntheses/filmhedge-research-library.md", "FilmHedge Research Library"],
    ["wiki/syntheses/film-tv-equity-investors-and-funds.md", "Film and TV Equity Investors and Film Funds"],
    ["wiki/syntheses/film-tv-grants-and-public-funds.md", "Film and TV Grants and Public Funding Providers"],
    ["wiki/syntheses/film-tv-lenders.md", "Film and TV Finance Lenders"],
    ["wiki/syntheses/finance-and-ip-directory.md", "Film Finance and IP Partner Directory"],
    ["wiki/syntheses/financier-diligence-route.md", "Financier's Guide"],
    ["wiki/syntheses/international-film-tax-incentives.md", "International Film and Television Incentives"],
    ["wiki/syntheses/media-finance-lending-landscape.md", "Media Finance Lending Landscape"],
    ["wiki/syntheses/one-film-from-term-sheet-to-final-payment.md", "One Film from Term Sheet to Final Payment"],
    ["wiki/syntheses/policy-rails-and-control-matrix.md", "Policy & Control Guide"],
    ["wiki/syntheses/producer-financing-route.md", "A Producer’s Guide to Financing"],
    ["wiki/syntheses/production-insurance-providers.md", "Film and TV Production Insurance Providers"],
    ["wiki/syntheses/repayment-and-risk-map.md", "Repayment & Risk Map"],
    ["wiki/syntheses/site-navigator.md", "Site Navigator"],
    ["wiki/syntheses/us-film-tax-incentives.md", "U.S. Film and Television Tax Incentives"]
  ]);
  // END GENERATED READER LABELS

  // BEGIN GENERATED SEO METADATA
  const seoPages = new Map([
    ["MediaHedge Knowledgebase.md", { title: "Media Finance Guide", seoTitle: "Media Finance Guide | Film and Television Finance", description: "Understand film and television finance: build a finance plan, value collateral, size loans, control cash, manage production risks and measure returns.", updated: "2026-12-19", type: "operations" }],
    ["wiki/concepts/cash-control-and-waterfalls.md", { title: "Cash Control and Waterfalls", seoTitle: "Cash Control and Waterfalls | Media Finance Guide", description: "Learn how payment directions, collection accounts, account control, contractual waterfalls and reconciliation turn proceeds into prioritized loan repayment.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/chain-of-title-and-rights.md", { title: "Chain of Title and Rights Clearance", seoTitle: "Chain of Title and Rights Clearance | Media Finance Guide", description: "Build a film rights record covering underlying material, creator agreements, music, archive permissions, options and the rights available to financiers and buyers.", updated: "2026-11-15", type: "concept" }],
    ["wiki/concepts/completion-protection.md", { title: "Completion Protection", seoTitle: "Completion Protection | Media Finance Guide", description: "Understand how completion bonds and guaranties support production and delivery, what remedies they may provide and why they do not guarantee loan repayment.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/defaults-workouts-and-recoveries.md", { title: "Defaults, Workouts and Recoveries", seoTitle: "Defaults, Workouts and Recoveries | Media Finance Guide", description: "Explore how lenders diagnose film-finance distress, preserve collateral and claims, govern workouts and select remedies that maximize risk-adjusted recovery.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/distribution-economics.md", { title: "Distribution Economics", seoTitle: "Distribution Economics | Media Finance Guide", description: "Trace film revenue from audiences and buyers to producer receipts, distribution deductions, minimum guarantees and investor recoupment.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/equity-financing-and-recoupment.md", { title: "Equity Financing and Recoupment", seoTitle: "Equity Financing and Recoupment | Media Finance Guide", description: "Understand film equity, ownership, investor priority, preferred returns, profit participation and the terms that determine when investors receive cash.", updated: "2026-11-18", type: "concept" }],
    ["wiki/concepts/financier-return-economics.md", { title: "Financing-Partner Return Economics", seoTitle: "Financing-Partner Return Economics | Media Finance Guide", description: "Evaluate film-finance returns through actual dated cash flows, fees, duration, prepayment, extensions, defaults, recoveries, expenses and capital utilization.", updated: "2026-11-15", type: "concept" }],
    ["wiki/concepts/forward-flow-governance.md", { title: "Financing-Partner Governance", seoTitle: "Financing-Partner Governance | Media Finance Guide", description: "See how originators and capital providers divide eligibility decisions, delegated authority, funding, servicing and risk oversight in forward-flow programs.", updated: "2026-11-15", type: "concept" }],
    ["wiki/concepts/full-financing.md", { title: "Full Financing", seoTitle: "Full Financing | Media Finance Guide", description: "Learn why a film or television production must have complete, verified and properly timed sources to cover production, delivery, reserves and contingency.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/gap-collateral.md", { title: "Gap Collateral", seoTitle: "Gap Collateral | Media Finance Guide", description: "Understand gap financing against discounted unsold film and television rights, including valuation, eligibility, concentration and repayment risks.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/grants-and-soft-money.md", { title: "Grants, Fiscal Sponsorship and Soft Money", seoTitle: "Grants, Fiscal Sponsorship and Soft Money | Media Finance Guide", description: "Compare grants, fiscal sponsorship, public investment, incentives and in-kind support, and integrate each source into a film finance plan without double-counting.", updated: "2026-11-18", type: "concept" }],
    ["wiki/concepts/incentive-monetization.md", { title: "Turning Production Incentives into Cash", seoTitle: "Turning Film Incentives Into Cash | Media Finance Guide", description: "Follow refundable credits, credit sales, state purchases and grants from eligible spending to net cash, with deductions, verification and timing kept distinct.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/international-coproduction.md", { title: "International Coproduction", seoTitle: "International Coproduction | Media Finance Guide", description: "Structure international film partnerships around contribution schedules, rights, approvals, local support, currency exposure and a single reconciled finance plan.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/ip-monetization-beyond-screen.md", { title: "Monetizing IP Beyond the Screen", seoTitle: "Monetizing IP Beyond the Screen | Media Finance Guide", description: "Evaluate games, merchandise, publishing and other film IP licenses through rights ownership, partner economics, royalties, approvals and collection terms.", updated: "2026-11-15", type: "concept" }],
    ["wiki/concepts/loan-sizing.md", { title: "Loan Sizing", seoTitle: "Loan Sizing | Media Finance Guide", description: "Learn how eligible collateral value, advance rates, concentration limits, leverage, budget exposure, tenor and liquidity constraints determine loan size.", updated: "2026-11-18", type: "concept" }],
    ["wiki/concepts/monitoring-and-servicing.md", { title: "Monitoring and Servicing", seoTitle: "Monitoring and Servicing | Media Finance Guide", description: "See how active servicing tracks production progress, collateral, cash, covenants and recovery timing while escalating material variances for decision.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/portfolio-construction.md", { title: "Portfolio Construction", seoTitle: "Portfolio Construction | Media Finance Guide", description: "Learn how film-finance portfolios manage concentration by distributor, incentive program, guarantor, producer, platform, collateral market and collection timing.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/pre-sales-collateral.md", { title: "Pre-Sales Collateral", seoTitle: "Pre-Sales Collateral | Media Finance Guide", description: "Understand how executed distribution agreements create minimum-guarantee receivables and how financiers verify, discount and control pre-sales collateral.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/production-insurance.md", { title: "Production Insurance", seoTitle: "Production Insurance | Media Finance Guide", description: "Learn how film-production insurance transfers defined casualty, personnel, liability and specialty risks without becoming a completion or repayment guaranty.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/proposed-federal-film-tv-credit.md", { title: "Proposed Federal Film and Television Credit", seoTitle: "Proposed Federal Film and Television Credit | Media Finance Guide", description: "Read the introduced federal film and television credit proposal, its eligibility tests, rates, transfer provisions and limits. It is not enacted law.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/protection-stack.md", { title: "Protection Stack", seoTitle: "Protection Stack | Media Finance Guide", description: "Explore how collateral diligence, loan sizing, cash control, completion protection, insurance and servicing address different film-finance risks.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/section-168k-film-tv-deductions.md", { title: "Section 168(k): Film and Television Deductions", seoTitle: "Section 168(k) Film and TV Deductions | Media Finance Guide", description: "Understand Section 168(k) film and television deductions, eligibility, release timing, Section 181 differences and why a deduction is not production cash.", updated: "2026-11-15", type: "concept" }],
    ["wiki/concepts/security-package.md", { title: "Security Package", seoTitle: "Security Package | Media Finance Guide", description: "Understand how a film-finance security package establishes priority, preserves collateral, captures proceeds and supports practical enforcement for each repayment asset.", updated: "2026-11-15", type: "concept" }],
    ["wiki/concepts/surety-credit-protection.md", { title: "Surety and Credit Protection", seoTitle: "Surety and Credit Protection | Media Finance Guide", description: "Learn how surety bonds and media-credit guarantees support specifically defined payment or performance obligations and where their loan protection ends.", updated: "2026-11-15", type: "concept" }],
    ["wiki/concepts/tax-credit-collateral.md", { title: "Tax-Credit Collateral", seoTitle: "Tax-Credit Collateral | Media Finance Guide", description: "Understand how production incentives become potential collateral through program eligibility, qualified spending, verification, assignment, timing and monetization.", updated: "2026-12-19", type: "concept" }],
    ["wiki/concepts/television-and-streaming-finance.md", { title: "Television and Streaming Finance", seoTitle: "Television and Streaming Finance | Media Finance Guide", description: "Compare commissioned, licensed, deficit-financed and service productions through ownership, payment timing, retained rights and production obligations.", updated: "2026-12-19", type: "concept" }],
    ["wiki/entities/california-film-incentives.md", { title: "California Film and Television Incentives", seoTitle: "California Film and Television Incentives | Media Finance Guide", description: "Compare California Program 4.0 categories, qualified-spend ceilings, independent-film transfers and the conditional five-year refund election.", updated: "2026-12-19", type: "entity" }],
    ["wiki/entities/georgia-film-incentives.md", { title: "Georgia Film and Television Incentives", seoTitle: "Georgia Film and Television Incentives | Media Finance Guide", description: "Understand Georgia’s transferable production credit, promotional uplift, spending threshold and mandatory audit before modeling sale proceeds.", updated: "2026-12-19", type: "entity" }],
    ["wiki/entities/illinois-film-incentives.md", { title: "Illinois Film and Television Incentives", seoTitle: "Illinois Film and Television Incentives | Media Finance Guide", description: "Review Illinois production-credit expense categories, resident and nonresident wage limits, conditional bonuses and the transfer process.", updated: "2026-12-19", type: "entity" }],
    ["wiki/entities/louisiana-film-incentives.md", { title: "Louisiana Film and Television Incentives", seoTitle: "Louisiana Film and Television Incentives | Media Finance Guide", description: "Separate Louisiana’s production-credit rate, state buyback and current issuance and claim caps, including the conflict with older program-page figures.", updated: "2026-12-19", type: "entity" }],
    ["wiki/entities/massachusetts-film-incentives.md", { title: "Massachusetts Film and Television Incentives", seoTitle: "Massachusetts Film Incentives | Media Finance Guide", description: "Compare Massachusetts payroll and production-expense credits, eligibility tests, transfer options and the 90% refund of eligible excess credit.", updated: "2026-12-19", type: "entity" }],
    ["wiki/entities/mediahedge.md", { title: "MediaHedge", seoTitle: "MediaHedge | Media Finance Guide", description: "Learn about MediaHedge and FilmHedge, the publishers of this guide, and how their origination, underwriting and servicing roles relate to film finance.", updated: "2026-12-19", type: "entity" }],
    ["wiki/entities/new-jersey-film-incentives.md", { title: "New Jersey Film and Television Incentives", seoTitle: "New Jersey Film and Television Incentives | Media Finance Guide", description: "Understand New Jersey’s location-based film credit, allocation categories and conditional 95% studio-partner state-purchase route.", updated: "2026-12-19", type: "entity" }],
    ["wiki/entities/new-mexico-film-incentives.md", { title: "New Mexico Film and Television Incentives", seoTitle: "New Mexico Film and Television Incentives | Media Finance Guide", description: "Review New Mexico’s refundable production credit, expense-specific uplifts and the distinction between earning a credit and fiscal-year payment capacity.", updated: "2026-12-19", type: "entity" }],
    ["wiki/entities/new-york-film-incentives.md", { title: "New York Film and Television Incentives", seoTitle: "New York Film and Television Incentives | Media Finance Guide", description: "Review New York’s main and independent-film production credits, qualified-cost limits, regional additions and application timing.", updated: "2026-12-19", type: "entity" }],
    ["wiki/glossary.md", { title: "Film-Finance Glossary", seoTitle: "Film-Finance Glossary | Media Finance Guide", description: "Learn the film-finance, private-credit, collateral, production, servicing and return terms used throughout the Media Finance Guide.", updated: "2026-12-19", type: "glossary" }],
    ["wiki/overview.md", { title: "How Film and Television Lending Works", seoTitle: "How Film and Television Lending Works | Media Finance Guide", description: "Understand how film and television lenders connect production funding, collateral, loan sizing, cash control, risk protection and repayment.", updated: "2026-12-19", type: "overview" }],
    ["wiki/syntheses/completion-bond-companies.md", { title: "Film and TV Completion Bond Companies", seoTitle: "Film and TV Completion Bond Companies", description: "Find film and television completion guarantors and public contacts, with practical distinctions between the service platform, legal issuer and lender beneficiary.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/credit-lifecycle.md", { title: "Film-Finance Credit Lifecycle", seoTitle: "Film-Finance Credit Lifecycle | Media Finance Guide", description: "Follow the film-finance credit lifecycle from screening and underwriting through closing, funding, production, servicing, recovery and portfolio reporting.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/film-finance-external-directories.md", { title: "Film Finance and Funding Directories", seoTitle: "Film Finance and Funding Directories", description: "Explore additional film-finance, grant and industry-provider directories, with notes on geography, membership access, contact routes and source-verification limits.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/film-finance-worked-example.md", { title: "Film Finance Worked Example and Model", seoTitle: "Film Finance Worked Example and Model | Media Finance Guide", description: "Follow a hypothetical film from gross funding and weekly production cash through distribution, senior repayment, equity recoupment and downside analysis.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/filmhedge-research-library.md", { title: "FilmHedge Research Library", seoTitle: "FilmHedge Research Library | Media Finance Guide", description: "Find FilmHedge research on U.S. incentives, production budgets, private credit and lender outcomes, with charts, study methods, data coverage and links to the full reports.", updated: "2026-11-15", type: "synthesis" }],
    ["wiki/syntheses/film-tv-equity-investors-and-funds.md", { title: "Film and TV Equity Investors and Film Funds", seoTitle: "Film and TV Equity Investors and Film Funds", description: "Find film and television investment funds and strategic cofinanciers, with public contacts and distinctions between project equity, slate capital and investor access.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/film-tv-grants-and-public-funds.md", { title: "Film and TV Grants and Public Funding Providers", seoTitle: "Film and TV Grants and Public Funding Providers", description: "Find documentary and narrative grants, public-media support and national film funds, with public contacts, application routes and clear funding-type distinctions.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/film-tv-lenders.md", { title: "Film and TV Finance Lenders", seoTitle: "Film and TV Finance Lenders", description: "Find film and television banks and specialty lenders, compare their financing roles, and reach verified public business contacts and submission routes.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/finance-and-ip-directory.md", { title: "Film Finance and IP Partner Directory", seoTitle: "Film Finance and IP Partner Directory | Media Finance Guide", description: "Find equity and strategic investors, grant programs, public funding, investor-access platforms and partners for licensing film IP beyond the screen.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/financier-diligence-route.md", { title: "Financier's Guide", seoTitle: "Financier's Guide | Media Finance Guide", description: "Use eight financier-focused questions to evaluate financeability, repayment, sizing, control, protection, monitoring, recovery and portfolio economics.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/international-film-tax-incentives.md", { title: "International Film and Television Incentives", seoTitle: "International Film and TV Incentives | Media Finance Guide", description: "Compare film and television incentives across borders by claimant, eligible spend, filing date and net cash, with a worked currency example.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/media-finance-lending-landscape.md", { title: "Media Finance Lending Landscape", seoTitle: "Media Finance Lending Landscape | Media Finance Guide", description: "Compare banks, specialty lenders, private-credit managers, account banks, insurers, completion guarantors and surety providers across media finance.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/one-film-from-term-sheet-to-final-payment.md", { title: "One Film from Term Sheet to Final Payment", seoTitle: "One Film from Term Sheet to Final Payment | Media Finance Guide", description: "Follow a fictional film through a loan offer, a damaged set, disputed delivery, foreign payments, an incentive delay and the final distribution.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/policy-rails-and-control-matrix.md", { title: "Policy and Control Guide", seoTitle: "Policy and Control Guide | Media Finance Guide", description: "Connect film-finance collateral, loan sizing, production funding and closing conditions to clear approval, servicing and exception controls.", updated: "2026-11-15", type: "synthesis" }],
    ["wiki/syntheses/producer-financing-route.md", { title: "A Producer’s Guide to Financing", seoTitle: "A Producer’s Guide to Financing | Media Finance Guide", description: "Prepare a film for financing with a clear package, rights record, budget, finance plan, distribution strategy, data room and documented closing conditions.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/production-insurance-providers.md", { title: "Film and TV Production Insurance Providers", seoTitle: "Film and TV Production Insurance Providers", description: "Find film and television production insurers, underwriting platforms and brokers, with verified public contact routes and guidance on choosing the right counterparty.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/repayment-and-risk-map.md", { title: "Repayment and Risk Map", seoTitle: "Repayment and Risk Map | Media Finance Guide", description: "Compare contracted receivables, tax incentives, unsold rights, insurance, completion support and surety as distinct repayment and protection paths.", updated: "2026-11-15", type: "synthesis" }],
    ["wiki/syntheses/site-navigator.md", { title: "Site Navigator", seoTitle: "Site Navigator | Media Finance Guide", description: "Navigate the Media Finance Guide as a connected map of financeability, collateral, control, protection, servicing, recovery and portfolio economics.", updated: "2026-12-19", type: "synthesis" }],
    ["wiki/syntheses/us-film-tax-incentives.md", { title: "U.S. Film and Television Tax Incentives", seoTitle: "U.S. Film Tax Incentives | Media Finance Guide", description: "Compare selected U.S. film incentive programs by eligible spending, cash route, funding constraints and the evidence needed to support production financing.", updated: "2026-12-19", type: "synthesis" }]
  ]);
  // END GENERATED SEO METADATA

  const navigatorPath = "wiki/syntheses/site-navigator.md";
  const homePagePath = "MediaHedge Knowledgebase.md";
  const canonicalOrigin = "https://mediafinance.guide";
  const siteName = "Media Finance Guide";
  const socialImageUrl = "https://publish-01.obsidian.md/access/ab225bc87f274ad75f0e37d5bcd53bff/assets/mediahedge-banner.jpg";
  const searchListId = "mh-search-suggestions";
  const searchStatusId = "mh-search-status";
  const relevantNavigationSelector = ".nav-view-outer, .search-view-outer, .search-view-container, .search-results";
  let updateScheduled = false;
  let seoUpdateScheduled = false;
  let navigationObserver;
  let seoObserver;
  let layoutObserver;
  let observedNavigationRoot;
  let observedContentRoot;

  const normalizePath = (path) => (path || "").replaceAll("\\", "/");

  const labelForPath = (path) => readerLabels.get(normalizePath(path));

  const categoryLabelForPath = (path) => {
    const normalized = normalizePath(path).replace(/\.md$/, "");
    const categoryPath = ["wiki/concepts", "wiki/entities", "wiki/syntheses", "wiki"]
      .find((candidate) => normalized === candidate || normalized.startsWith(`${candidate}/`));
    return categoryPath ? labelForPath(categoryPath) : undefined;
  };

  const pagePathForLocation = () => {
    const fixturePagePath = window.location.protocol === "file:"
      ? document.documentElement.dataset.mhSeoPage
      : undefined;
    if (fixturePagePath && seoPages.has(fixturePagePath)) return fixturePagePath;

    let decodedPath;
    try {
      decodedPath = decodeURIComponent(window.location.pathname);
    } catch {
      return undefined;
    }
    const route = decodedPath.replaceAll("+", " ").replace(/^\/+|\/+$/g, "");
    if (!route || route === "MediaHedge Knowledgebase") return homePagePath;

    const pagePath = `${route}.md`;
    return seoPages.has(pagePath) ? pagePath : undefined;
  };

  const canonicalUrlForPage = (pagePath) => {
    const route = pagePath
      .replace(/\.md$/, "")
      .split("/")
      .map((segment) => encodeURIComponent(segment).replaceAll("%20", "+"))
      .join("/");
    return `${canonicalOrigin}/${route}`;
  };

  const setMeta = (attribute, name, content) => {
    let meta = document.head.querySelector(`meta[${attribute}="${name}"]`);
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute(attribute, name);
      document.head.append(meta);
    }
    if (meta.content !== content) meta.content = content;
  };

  const setCanonical = (href) => {
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    if (canonical.href !== href) canonical.href = href;
  };

  const setStructuredData = (pagePath, metadata, canonicalUrl) => {
    const organizationId = `${canonicalOrigin}/#organization`;
    const websiteId = `${canonicalOrigin}/#website`;
    const organization = {
      "@type": "Organization",
      "@id": organizationId,
      name: "MediaHedge",
      url: "https://mediahedge.com/",
      logo: {
        "@type": "ImageObject",
        url: socialImageUrl
      }
    };
    const website = {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${canonicalOrigin}/`,
      name: siteName,
      alternateName: "Media Finance Guide",
      description: seoPages.get(homePagePath)?.description || metadata.description,
      publisher: { "@id": organizationId },
      inLanguage: "en-US"
    };
    const graph = [organization, website];

    if (pagePath === homePagePath) {
      graph.push({
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: metadata.title,
        description: metadata.description,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        dateModified: metadata.updated,
        inLanguage: "en-US"
      });
    } else {
      graph.push({
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
        headline: metadata.title,
        description: metadata.description,
        image: [socialImageUrl],
        dateModified: metadata.updated,
        author: { "@id": organizationId },
        publisher: { "@id": organizationId },
        isPartOf: { "@id": websiteId },
        inLanguage: "en-US"
      });
      graph.push({
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Media Finance Guide",
            item: canonicalUrlForPage(homePagePath)
          },
          {
            "@type": "ListItem",
            position: 2,
            name: metadata.title,
            item: canonicalUrl
          }
        ]
      });
      graph.push({
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: metadata.title,
        description: metadata.description,
        breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
        isPartOf: { "@id": websiteId },
        dateModified: metadata.updated,
        inLanguage: "en-US"
      });
    }

    let script = document.getElementById("mh-seo-jsonld");
    if (!script) {
      script = document.createElement("script");
      script.id = "mh-seo-jsonld";
      script.type = "application/ld+json";
      document.head.append(script);
    }
    const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c");
    if (script.textContent !== json) script.textContent = json;
  };

  const enhanceReaderContent = (pagePath, metadata) => {
    const article = getContentRoot()?.querySelector(".markdown-rendered");
    const heading = [...(article?.querySelectorAll("h1") || [])]
      .find((node) => !node.matches(".page-header") && !node.closest(".mod-header.mod-ui"));
    if (!article || !heading) return;

    article.id = "mh-reader-content";
    article.tabIndex = -1;
    let skip = document.querySelector(".mh-skip-link");
    if (!skip) {
      skip = document.createElement("a");
      skip.className = "mh-skip-link";
      skip.href = "#mh-reader-content";
      skip.textContent = "Skip to Article";
      skip.addEventListener("click", (event) => {
        const currentArticle = document.getElementById("mh-reader-content");
        if (!currentArticle) return;
        event.preventDefault();
        currentArticle.focus({ preventScroll: true });
        currentArticle.scrollTop = 0;
      });
      document.body.prepend(skip);
    }

    let meta = article.querySelector(".mh-page-meta");
    if (!meta) {
      meta = document.createElement("div");
      meta.className = "mh-page-meta";
      const category = document.createElement("span");
      category.className = "mh-page-category";
      const date = document.createElement("time");
      date.title = "Page edit date; not a policy verification date";
      meta.append(category, date);
      // Obsidian owns the sizer's section children. A new sibling section is
      // repeatedly removed by virtualization, shifting the scroll anchor.
      heading.before(meta);
    }
    const category = meta.querySelector(".mh-page-category");
    const label = categoryLabelForPath(pagePath) || "Media Finance Guide";
    if (category.textContent !== label) category.textContent = label;
    const date = meta.querySelector("time");
    const dateLabel = `Page Updated ${metadata.updated}`;
    if (date.textContent !== dateLabel) date.textContent = dateLabel;
    if (date.dateTime !== metadata.updated) date.dateTime = metadata.updated;

    article.querySelectorAll('.image-embed:has(img[src*=".svg"]), .image-embed:has(img[src*="assets/research/"])').forEach((frame) => {
      const img = frame.querySelector("img");
      const isResearch = img.src.includes("assets/research/");
      let source;
      try { source = new URL(img.src, window.location.href); } catch { return; }
      if (!["https:", "http:", "file:"].includes(source.protocol)) return;
      frame.classList.add("mh-scroll-region");
      frame.tabIndex = 0;
      frame.setAttribute("role", "region");
      frame.setAttribute("aria-label", `${img.alt || "Evidence graphic"}. Scroll horizontally to explore.`);
      let controls = frame.nextElementSibling;
      if (!controls?.classList.contains("mh-diagram-tools")) {
        controls = document.createElement("span");
        controls.className = "mh-diagram-tools";
        const hint = document.createElement("span");
        hint.className = "mh-diagram-hint";
        hint.textContent = "Scroll to Explore →";
        const link = document.createElement("a");
        link.textContent = isResearch ? "Open Full Graphic ↗" : "Open Full Diagram ↗";
        link.target = "_blank";
        link.rel = "noopener";
        controls.append(hint, link);
        frame.after(controls);
      }
      const link = controls.querySelector("a");
      if (link.href !== source.href) link.href = source.href;
      link.setAttribute("aria-label", `Open full ${isResearch ? "graphic" : "diagram"}: ${img.alt || "conceptual illustration"} (new tab)`);
    });
    article.querySelectorAll(".el-table, .table-wrapper").forEach((wrapper) => {
      wrapper.tabIndex = 0;
      wrapper.setAttribute("role", "region");
      wrapper.setAttribute("aria-label", "Comparison table; scroll horizontally if needed");
      wrapper.classList.add("mh-scroll-region");
    });
  };

  const applySeoMetadata = () => {
    seoUpdateScheduled = false;
    const pagePath = pagePathForLocation();
    const metadata = pagePath ? seoPages.get(pagePath) : undefined;
    if (!metadata) return;

    const canonicalUrl = canonicalUrlForPage(pagePath);
    const socialType = pagePath === homePagePath ? "website" : "article";
    document.documentElement.lang = "en";
    if (document.title !== metadata.seoTitle) document.title = metadata.seoTitle;
    setCanonical(canonicalUrl);
    setMeta("name", "description", metadata.description);
    setMeta("name", "robots", "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1");
    setMeta("property", "og:type", socialType);
    setMeta("property", "og:site_name", siteName);
    setMeta("property", "og:title", metadata.seoTitle);
    setMeta("property", "og:description", metadata.description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:image", socialImageUrl);
    setMeta("property", "og:image:alt", "MediaHedge film and television finance knowledgebase");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", metadata.seoTitle);
    setMeta("name", "twitter:description", metadata.description);
    setMeta("name", "twitter:image", socialImageUrl);
    setMeta("name", "twitter:image:alt", "MediaHedge film and television finance knowledgebase");
    setStructuredData(pagePath, metadata, canonicalUrl);
    enhanceReaderContent(pagePath, metadata);
  };

  const scheduleSeoMetadata = () => {
    if (seoUpdateScheduled) return;
    seoUpdateScheduled = true;
    window.queueMicrotask(applySeoMetadata);
  };

  const setHighlightedLabel = (element, label, query) => {
    const normalizedQuery = query || "";
    if (element.dataset.mhReaderLabel === label &&
        element.dataset.mhReaderQuery === normalizedQuery &&
        element.textContent === label) return;

    const rememberRendering = () => {
      element.dataset.mhReaderLabel = label;
      element.dataset.mhReaderQuery = normalizedQuery;
    };
    if (!query) {
      if (element.textContent !== label) element.textContent = label;
      rememberRendering();
      return;
    }

    const matchIndex = label.toLocaleLowerCase().indexOf(query.toLocaleLowerCase());
    if (matchIndex < 0) {
      element.textContent = label;
      rememberRendering();
      return;
    }

    const match = document.createElement("span");
    match.className = "suggestion-highlight";
    match.textContent = label.slice(matchIndex, matchIndex + query.length);
    element.replaceChildren(
      label.slice(0, matchIndex),
      match,
      label.slice(matchIndex + query.length)
    );
    rememberRendering();
  };

  const labelNavigation = () => {
    document.querySelectorAll(".nav-view-outer .tree-item-self[data-path]").forEach((item) => {
      const label = labelForPath(item.dataset.path);
      const inner = item.querySelector(":scope > .tree-item-inner");
      if (!label || !inner) return;

      const labelTarget = inner.querySelector(":scope > a") || inner;
      if (labelTarget.textContent !== label) labelTarget.textContent = label;
      item.setAttribute("aria-label", label);
      item.setAttribute("title", label);
      if (item.classList.contains("mod-collapsible")) {
        item.tabIndex = 0;
        item.setAttribute("role", "button");
        item.setAttribute("aria-expanded", String(!item.parentElement.classList.contains("is-collapsed")));
        if (item.dataset.mhKeyboardBound !== "true") {
          item.dataset.mhKeyboardBound = "true";
          item.addEventListener("keydown", (event) => {
            if (event.target !== item || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            item.click();
          });
        }
      }
    });
  };

  const ensureNavigatorShortcut = () => {
    const rootSelf = document.querySelector('.nav-view-outer .tree-item-self.mod-root[data-path=""]');
    const rootChildren = rootSelf?.parentElement?.querySelector(":scope > .tree-item-children");
    if (!rootChildren) return;

    const home = rootChildren.querySelector(':scope > .tree-item > .tree-item-self[data-path="MediaHedge Knowledgebase.md"]')?.parentElement;
    let shortcut = rootChildren.querySelector(':scope > .tree-item[data-mh-navigator-shortcut="true"]');

    if (!shortcut) {
      shortcut = document.createElement("div");
      shortcut.className = "tree-item mh-navigator-shortcut";
      shortcut.dataset.mhNavigatorShortcut = "true";

      const item = document.createElement("div");
      item.className = "tree-item-self is-clickable";
      item.dataset.path = navigatorPath;

      const inner = document.createElement("div");
      inner.className = "tree-item-inner";

      const link = document.createElement("a");
      link.href = new URL("/wiki/syntheses/site-navigator", window.location.origin).href;
      link.textContent = "Site Navigator";

      inner.append(link);
      item.append(inner);
      shortcut.append(item);
    }

    if (home && rootChildren.firstElementChild !== home) rootChildren.prepend(home);
    if (home?.nextElementSibling !== shortcut) home?.insertAdjacentElement("afterend", shortcut);
    if (!home && rootChildren.firstElementChild !== shortcut) rootChildren.prepend(shortcut);

    let currentPath;
    try {
      currentPath = decodeURIComponent(window.location.pathname).replaceAll("+", " ");
    } catch {
      currentPath = "";
    }
    const shortcutItem = shortcut.querySelector(".tree-item-self");
    const isNavigatorActive = currentPath.endsWith("/wiki/syntheses/site-navigator");
    if (shortcutItem && shortcutItem.classList.contains("mod-active") !== isNavigatorActive) {
      shortcutItem.classList.toggle("mod-active", isNavigatorActive);
    }
  };

  const enhanceSearch = () => {
    const container = document.querySelector(".search-view-container");
    const input = container?.querySelector("input.search-bar");
    if (!container || !input) return;

    if (!container.querySelector(".mh-search-label")) {
      const label = document.createElement("label");
      label.className = "mh-search-label";
      label.htmlFor = "mh-site-search";
      label.textContent = "Search the Guide";
      container.prepend(label);
    }

    if (!container.querySelector(`#${searchStatusId}`)) {
      const status = document.createElement("span");
      status.id = searchStatusId;
      status.className = "mh-search-status";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      status.setAttribute("aria-atomic", "true");
      container.append(status);
    }

    input.id = "mh-site-search";
    input.placeholder = "Search pages and topics…";
    input.setAttribute("aria-label", "Search the Media Finance Guide");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-controls", searchListId);
    input.setAttribute("aria-describedby", searchStatusId);
    if (!input.hasAttribute("aria-expanded")) input.setAttribute("aria-expanded", "false");
    input.setAttribute("aria-haspopup", "listbox");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("role", "combobox");

    if (input.dataset.mhComboboxBound !== "true") {
      input.dataset.mhComboboxBound = "true";
      input.addEventListener("input", scheduleReaderNavigation);
      input.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !event.isComposing && input.value) {
          event.preventDefault();
          input.value = "";
          input.dispatchEvent(new Event("input", { bubbles: true }));
        }
        window.setTimeout(scheduleReaderNavigation, 0);
      });
    }
  };

  const enhanceSearchResults = () => {
    const input = document.querySelector("input.search-bar");
    const results = document.querySelector(".search-results");
    const status = document.getElementById(searchStatusId);
    if (!input) return;

    const query = input.value.trim();
    const items = [...document.querySelectorAll(".search-results .suggestion-item")];
    const selectedItem = items.find((item) =>
      item.matches(".is-selected, .mod-active") || item.contains(document.activeElement)
    );

    if (results) {
      results.id = searchListId;
      results.setAttribute("role", "listbox");
      results.setAttribute("aria-label", "Search suggestions");
    }

    items.forEach((item, index) => {
      const title = item.querySelector(".suggestion-title");
      const note = item.querySelector(".suggestion-note");
      if (!title || !note) return;

      item.id = `mh-search-option-${index + 1}`;
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", item === selectedItem ? "true" : "false");

      const titleText = title.textContent.trim();
      const noteText = note.textContent.trim();
      const rawTitle = titleText === title.dataset.mhReaderLabel
        ? title.dataset.mhRawTitle || titleText : titleText;
      const rawPath = noteText === note.dataset.mhReaderCategory
        ? note.dataset.mhRawPath || noteText : noteText;
      title.dataset.mhRawTitle = rawTitle;
      note.dataset.mhRawPath = rawPath;

      const pagePath = !rawPath ? `${rawTitle}.md` : rawPath.endsWith(`/${rawTitle}`)
        ? `${rawPath}.md`
        : `${rawPath}/${rawTitle}.md`;
      const readerTitle = labelForPath(pagePath) || labelForPath(`${rawPath}.md`);
      if (readerTitle) setHighlightedLabel(title, readerTitle, query);

      const categoryLabel = categoryLabelForPath(rawPath);
      if (categoryLabel && note.textContent !== categoryLabel) note.textContent = categoryLabel;
      note.dataset.mhReaderCategory = categoryLabel || "";
      if (categoryLabel && !note.classList.contains("mh-reader-category")) {
        note.classList.add("mh-reader-category");
      }

      item.querySelectorAll(".suggestion-detail").forEach((detail) => {
        const detailText = detail.textContent.trim();
        const isTechnicalDetail = /(^|\/)assets\//i.test(detailText) || /\.(svg|png|jpe?g|webp)$/i.test(detailText);
        if (detail.classList.contains("mh-technical-search-detail") !== isTechnicalDetail) {
          detail.classList.toggle("mh-technical-search-detail", isTechnicalDetail);
        }
      });
    });

    const isExpanded = query.length > 0 && items.length > 0 &&
      !!results?.getClientRects().length && getComputedStyle(results).visibility !== "hidden";
    input.setAttribute("aria-expanded", String(isExpanded));
    if (isExpanded && selectedItem?.id) {
      input.setAttribute("aria-activedescendant", selectedItem.id);
    } else {
      input.removeAttribute("aria-activedescendant");
    }

    if (status) {
      const announcement = !query
        ? ""
        : items.length > 0
          ? `${items.length} suggestion${items.length === 1 ? "" : "s"} available. Use the up and down arrow keys to review them.`
          : "No suggestions found.";
      if (status.textContent !== announcement) status.textContent = announcement;
    }
  };

  const applyReaderNavigation = () => {
    updateScheduled = false;
    enhanceSearch();
    enhanceSearchResults();
    ensureNavigatorShortcut();
    labelNavigation();
  };

  const scheduleReaderNavigation = () => {
    if (updateScheduled) return;
    updateScheduled = true;
    window.requestAnimationFrame(applyReaderNavigation);
  };

  const mutationTouchesReaderNavigation = (mutation) => {
    const target = mutation.target instanceof Element
      ? mutation.target
      : mutation.target.parentElement;
    if (target?.closest(relevantNavigationSelector)) return true;

    return [...mutation.addedNodes, ...mutation.removedNodes].some((node) =>
      node instanceof Element &&
      (node.matches(relevantNavigationSelector) || node.querySelector(relevantNavigationSelector))
    );
  };

  const getNavigationRoot = () =>
    document.querySelector(".site-body-left-column") ||
    document.querySelector(".nav-view-outer")?.parentElement ||
    document.querySelector(".search-view-outer")?.parentElement;

  const getContentRoot = () =>
    document.querySelector(".site-body-center-column") ||
    document.querySelector(".markdown-rendered")?.parentElement;

  const observeReaderNavigation = () => {
    const navigationRoot = getNavigationRoot();
    if (!navigationRoot || navigationRoot === observedNavigationRoot) return;

    navigationObserver?.disconnect();
    observedNavigationRoot = navigationRoot;
    navigationObserver = new MutationObserver((mutations) => {
      if (mutations.some(mutationTouchesReaderNavigation)) scheduleReaderNavigation();
    });
    navigationObserver.observe(navigationRoot, {
      attributes: true,
      attributeFilter: ["class", "hidden", "style"],
      childList: true,
      subtree: true,
      characterData: true
    });
  };

  const observeSeoMetadata = () => {
    const contentRoot = getContentRoot();
    if (!contentRoot || contentRoot === observedContentRoot) return;

    seoObserver?.disconnect();
    observedContentRoot = contentRoot;
    seoObserver = new MutationObserver(scheduleSeoMetadata);
    seoObserver.observe(contentRoot, { childList: true, subtree: true });
  };

  const start = () => {
    scheduleReaderNavigation();
    scheduleSeoMetadata();
    observeReaderNavigation();
    observeSeoMetadata();
    window.addEventListener("popstate", scheduleSeoMetadata);

    const layoutRoot = document.querySelector(".site-body") || document.body;
    layoutObserver = new MutationObserver(() => {
      if (getNavigationRoot() !== observedNavigationRoot) {
        observeReaderNavigation();
        scheduleReaderNavigation();
      }
      if (getContentRoot() !== observedContentRoot) {
        observeSeoMetadata();
        scheduleSeoMetadata();
      }
    });
    layoutObserver.observe(layoutRoot, { childList: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
