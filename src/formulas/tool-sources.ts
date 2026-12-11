// Sources for tools (money, business, everyday, units) whose maths is standard but whose articles state
// rules, definitions or conventions. Each page was read during the source
// audit of 2026-12-11 and says what the article relies on (what each says:
// docs/project/source-audit.md). Rules with no fixed period, so
// each is due for a re-check a year later (tests/rates-review.test.ts).
//
// Tools with no source on purpose: CAGR, investment, mutual fund, rental
// yield and rent vs buy are standard maths or market conventions with no
// official definition page we could read (Investor.gov blocks automated
// reading); add one when it can be checked.

const REVIEW = { checked: "2026-12-11", by: "2027-12-11" } as const;

const REG_Z_APP_J = {
  label: "Regulation Z, Appendix J: annual percentage rate computations (12 CFR 1026)",
  publisher: "US Code of Federal Regulations, via Cornell LII",
  url: "https://www.law.cornell.edu/cfr/text/12/appendix-J_to_part_1026",
};
const CFPB_RATE_VS_APR = {
  label: "What is the difference between a loan interest rate and the APR?",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-loans-interest-rate-and-its-apr-en-733/",
};
const REG_DD_DEFINITIONS = {
  label: "Regulation DD definitions: annual percentage yield and interest rate (12 CFR 1030.2)",
  publisher: "US Code of Federal Regulations, via Cornell LII",
  url: "https://www.law.cornell.edu/cfr/text/12/1030.2",
};

export const LOAN_SOURCES = {
  review: REVIEW,
  note: "How lenders state the APR in the US: the interest rate plus fees, worked out as the rate per payment times the payments in a year.",
  links: [CFPB_RATE_VS_APR, REG_Z_APP_J],
} as const;

export const PERSONAL_LOAN_SOURCES = {
  review: REVIEW,
  note: "How lenders state the APR in the US, including origination fees: the rate per payment times the payments in a year.",
  links: [CFPB_RATE_VS_APR, REG_Z_APP_J],
} as const;

export const CAR_LOAN_SOURCES = {
  review: REVIEW,
  note: "Auto loan terms and the APR from the CFPB; charges a cash buyer would also pay are not finance charges under Regulation Z.",
  links: [
    { label: "Auto loans: key terms", publisher: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov/consumer-tools/auto-loans/key-terms/" },
    { label: "Regulation Z: finance charge (12 CFR 1026.4)", publisher: "US Code of Federal Regulations, via Cornell LII", url: "https://www.law.cornell.edu/cfr/text/12/1026.4" },
  ],
} as const;

export const CD_SOURCES = {
  review: REVIEW,
  note: "What a CD is, early withdrawal penalties, deposit insurance and how APY is defined, from US regulators.",
  links: [
    { label: "What is a certificate of deposit (CD)?", publisher: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-certificate-of-deposit-cd-en-917/" },
    { label: "CD penalties", publisher: "Office of the Comptroller of the Currency (HelpWithMyBank)", url: "https://helpwithmybank.gov/help-topics/bank-accounts/certificates-of-deposit/cd-penalties.html" },
    { label: "Understanding deposit insurance", publisher: "FDIC", url: "https://www.fdic.gov/resources/deposit-insurance/understanding-deposit-insurance/" },
    REG_DD_DEFINITIONS,
  ],
} as const;

export const COMPOUND_INTEREST_SOURCES = {
  review: REVIEW,
  note: "The difference between an interest rate and an annual percentage yield, as US banking rules define them.",
  links: [REG_DD_DEFINITIONS],
} as const;

export const SAVINGS_GOAL_SOURCES = {
  review: REVIEW,
  note: "The difference between an interest rate and an annual percentage yield, as US banking rules define them.",
  links: [REG_DD_DEFINITIONS],
} as const;

export const CREDIT_CARD_SOURCES = {
  review: REVIEW,
  note: "How card issuers work out interest from the average daily balance, from the CFPB.",
  links: [
    {
      label: "How does my credit card company calculate the amount of interest I owe?",
      publisher: "Consumer Financial Protection Bureau",
      url: "https://www.consumerfinance.gov/ask-cfpb/how-does-my-credit-card-company-calculate-the-amount-of-interest-i-owe-en-51/",
    },
  ],
} as const;

export const DEBT_PAYOFF_SOURCES = {
  review: REVIEW,
  note: "The highest-rate-first and smallest-balance-first methods, as the CFPB describes them.",
  links: [{ label: "How to reduce your debt", publisher: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov/about-us/blog/how-reduce-your-debt" }],
} as const;

export const GOLD_SOURCES = {
  review: REVIEW,
  official: false,
  note: "Troy ounce, gram and pennyweight conversions from NIST, and karat purity marks from the London Bullion Market Association.",
  links: [
    { label: "Conversion factors for precious metal sales", publisher: "NIST Office of Weights and Measures", url: "https://www.nist.gov/document/precious-metals-conversion-information-march2015pdf" },
    { label: "Purity of gold", publisher: "London Bullion Market Association", url: "https://www.lbma.org.uk/wonders-of-gold/items/purity-of-gold" },
  ],
} as const;

export const OVERTIME_SOURCES = {
  review: REVIEW,
  note: "US overtime rules from the Department of Labor and the FLSA, and UK overtime rights from GOV.UK.",
  links: [
    { label: "Overtime pay", publisher: "US Department of Labor", url: "https://www.dol.gov/agencies/whd/overtime" },
    { label: "Fact Sheet #23: Overtime pay requirements of the FLSA", publisher: "US Department of Labor", url: "https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay" },
    { label: "29 U.S.C. 218: relation to other laws", publisher: "US Code, via Cornell LII", url: "https://www.law.cornell.edu/uscode/text/29/218" },
    { label: "Overtime: your rights", publisher: "GOV.UK", url: "https://www.gov.uk/overtime-your-rights" },
  ],
} as const;

export const PAY_RAISE_SOURCES = {
  review: REVIEW,
  note: "How the UK Personal Allowance tapers away above £100,000, from GOV.UK.",
  links: [{ label: "Income Tax if you earn over £100,000", publisher: "GOV.UK", url: "https://www.gov.uk/income-tax-rates/income-over-100000" }],
} as const;

export const SALARY_SOURCES = {
  review: REVIEW,
  note: "The US federal hours-per-year rule, and paid leave rules in the US and UK.",
  links: [
    { label: "5 U.S.C. 5504: biweekly pay periods; computation of pay", publisher: "US Code, via Cornell LII", url: "https://www.law.cornell.edu/uscode/text/5/5504" },
    { label: "Vacation leave", publisher: "US Department of Labor", url: "https://www.dol.gov/general/topic/workhours/vacation_leave" },
    { label: "Holiday entitlement", publisher: "GOV.UK", url: "https://www.gov.uk/holiday-entitlement-rights" },
  ],
} as const;

export const STOCK_AVERAGE_SOURCES = {
  review: REVIEW,
  note: "Cost basis including purchase costs (IRS) and the average cost used for UK tax on shares (GOV.UK).",
  links: [
    { label: "Publication 551: Basis of assets", publisher: "IRS", url: "https://www.irs.gov/publications/p551" },
    { label: "Tax when you sell shares: shares in the same company", publisher: "GOV.UK", url: "https://www.gov.uk/tax-sell-shares/same-company" },
  ],
} as const;

export const UK_MORTGAGE_SOURCES = {
  review: REVIEW,
  note: "Stamp Duty Land Tax in England and Northern Ireland, with LBTT in Scotland and LTT in Wales, from GOV.UK.",
  links: [{ label: "Stamp Duty Land Tax", publisher: "GOV.UK", url: "https://www.gov.uk/stamp-duty-land-tax" }],
} as const;

export const UK_OVERPAYMENT_SOURCES = {
  review: REVIEW,
  note: "What an early repayment charge is and when it applies, from the Financial Ombudsman Service. The 10% yearly allowance on the page is an example; check your own mortgage offer.",
  links: [
    {
      label: "Early repayment charges",
      publisher: "Financial Ombudsman Service",
      url: "https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/mortgages/early-repayment-charges",
    },
  ],
} as const;

// Business and everyday tools (source audit pass 2a, 2026-12-11).

export const BREAK_EVEN_SOURCES = {
  review: REVIEW,
  note: "The break-even formula from the US Small Business Administration, which calls the price minus the variable cost per unit the contribution margin (the SBA uses the term for the ratio).",
  links: [{ label: "Calculate your startup costs", publisher: "U.S. Small Business Administration", url: "https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs" }],
} as const;

export const TIP_SOURCES = {
  review: REVIEW,
  note: "Tip and service charge law in the UK and US, and Japan's official tourism guidance. Customary percentages are conventions with no official source.",
  links: [
    { label: "Tips at work", publisher: "GOV.UK", url: "https://www.gov.uk/tips-at-work" },
    {
      label: "Code of practice on fair and transparent distribution of tips",
      publisher: "GOV.UK (Department for Business and Trade)",
      url: "https://www.gov.uk/government/publications/distributing-tips-fairly-statutory-code-of-practice/code-of-practice-on-fair-and-transparent-distribution-of-tips-html-version",
    },
    { label: "Fact Sheet #15: Tipped employees under the FLSA", publisher: "US Department of Labor", url: "https://www.dol.gov/agencies/whd/fact-sheets/15-tipped-employees-flsa" },
    { label: "Tipping in Japan", publisher: "Japan National Tourism Organization", url: "https://www.japan.travel/en/plan/tipping-in-japan/" },
  ],
} as const;

export const DISCOUNT_SOURCES = {
  review: REVIEW,
  note: "How sales tax treats store and manufacturer coupons (New York as an example) and the UK rule that consumer prices include VAT.",
  links: [
    { label: "Coupons and food stamps (sales tax)", publisher: "New York State Department of Taxation and Finance", url: "https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/coupons_and_food_stamps.htm" },
    {
      label: "Price Marking Order 2004: guidance",
      publisher: "GOV.UK",
      url: "https://www.gov.uk/government/publications/price-marking-order-2004-government-guidance/price-marking-order-2004-government-guidance",
    },
  ],
} as const;

export const FREELANCE_SOURCES = {
  review: REVIEW,
  note: "Tax on self-employed profit after allowable expenses (GOV.UK, IRS), and the UK statutory holiday and workplace pension minimums.",
  links: [
    { label: "Expenses if you're self-employed", publisher: "GOV.UK", url: "https://www.gov.uk/expenses-if-youre-self-employed" },
    {
      label: "Self-employment tax (Social Security and Medicare taxes)",
      publisher: "IRS",
      url: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes",
    },
    { label: "Holiday entitlement", publisher: "GOV.UK", url: "https://www.gov.uk/holiday-entitlement-rights" },
    { label: "Workplace pensions: what you, your employer and the government pay", publisher: "GOV.UK", url: "https://www.gov.uk/workplace-pensions/what-you-your-employer-and-the-government-pay" },
  ],
} as const;

// Source audit pass 2b (2026-12-11).

export const INFLATION_SOURCES = {
  review: REVIEW,
  note: "Where the official inflation figures come from; the calculator applies the rate you choose.",
  links: [
    { label: "Consumer Price Index", publisher: "US Bureau of Labor Statistics", url: "https://www.bls.gov/cpi/" },
    { label: "Inflation and price indices", publisher: "Office for National Statistics", url: "https://www.ons.gov.uk/economy/inflationandpriceindices" },
    { label: "Harmonised index of consumer prices (HICP)", publisher: "Eurostat", url: "https://ec.europa.eu/eurostat/web/hicp" },
  ],
} as const;

export const SAVINGS_SOURCES = {
  review: REVIEW,
  note: "The difference between an interest rate and an annual percentage yield, as US banking rules define them.",
  links: [REG_DD_DEFINITIONS],
} as const;


// Source audit pass 3 (2026-12-11): unit definitions and EV charging losses.

const NIST_SP811_B8 = {
  label: "NIST Guide to the SI, Appendix B.8: conversion factors",
  publisher: "NIST",
  url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8",
};
const NIST_HB44_C = { label: "Handbook 44 (2026), Appendix C: general tables of units of measurement", publisher: "NIST", url: "https://www.nist.gov/document/2026-nist-handbook-44-appendix-c" };

export const EV_SOURCES = {
  review: REVIEW,
  note: "Gallon and mile definitions from NIST, and charging losses from the US EPA and fueleconomy.gov.",
  links: [
    NIST_SP811_B8,
    NIST_HB44_C,
    { label: "Fuel economy and EV range testing", publisher: "US Environmental Protection Agency", url: "https://www.epa.gov/greenvehicles/fuel-economy-and-ev-range-testing" },
    { label: "All-electric vehicles", publisher: "fueleconomy.gov (US DOE and EPA)", url: "https://www.fueleconomy.gov/feg/atv-ev.shtml" },
  ],
} as const;

export const SQUARE_FOOTAGE_SOURCES = {
  review: REVIEW,
  note: "Foot, square foot and acre definitions from NIST.",
  links: [NIST_SP811_B8, NIST_HB44_C],
} as const;

export const SPEED_SOURCES = {
  review: REVIEW,
  note: "Speed and distance unit definitions from NIST.",
  links: [NIST_SP811_B8, NIST_HB44_C],
} as const;

// Source audit pass 4 (2026-12-11): units, dates and time.

const USNO_LEAP = { label: "Leap years", publisher: "US Naval Observatory", url: "https://aa.usno.navy.mil/faq/leap_years" };
const US_DST = { label: "15 U.S.C. 260a: advancement of time (daylight saving time)", publisher: "US Code, via Cornell LII", url: "https://www.law.cornell.edu/uscode/text/15/260a" };
const EU_DST = { label: "Summertime arrangements", publisher: "European Commission", url: "https://transport.ec.europa.eu/transport-themes/summertime_en" };

export const LENGTH_SOURCES = {
  review: REVIEW,
  note: "Inch, foot, mile and nautical mile definitions from NIST, and the metre from the BIPM.",
  links: [NIST_HB44_C, { label: "SI base unit: metre", publisher: "BIPM", url: "https://www.bipm.org/en/si-base-units/metre" }],
} as const;

export const WEIGHT_SOURCES = {
  review: REVIEW,
  note: "The pound is exactly 0.45359237 kg (NIST); ounce, stone and ton follow from it.",
  links: [NIST_HB44_C],
} as const;

export const TEMPERATURE_SOURCES = {
  review: REVIEW,
  note: "Exact conversion formulas from NIST, the kelvin's name and symbol from the BIPM, and food storage temperatures from the US FDA.",
  links: [
    NIST_SP811_B8,
    { label: "Resolution 3 of the 13th CGPM (1967): SI unit of thermodynamic temperature", publisher: "BIPM", url: "https://www.bipm.org/en/committees/cg/cgpm/13-1967/resolution-3" },
    { label: "Are you storing food safely?", publisher: "US Food and Drug Administration", url: "https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely" },
  ],
} as const;

export const CALENDAR_SOURCES = {
  review: REVIEW,
  note: "The Gregorian leap-year rule and the length of the year, from the US Naval Observatory.",
  links: [USNO_LEAP],
} as const;

export const AGE_SOURCES = {
  review: REVIEW,
  note: "The Gregorian leap-year rule (US Naval Observatory) and an example of a legal rule that counts age differently (US Social Security).",
  links: [USNO_LEAP, { label: "20 CFR 404.2: general definitions and use of terms", publisher: "US Code of Federal Regulations, via Cornell LII", url: "https://www.law.cornell.edu/cfr/text/20/404.2" }],
} as const;

export const BUSINESS_DAYS_SOURCES = {
  review: REVIEW,
  note: "US federal holidays and their weekend rules from OPM and 5 U.S.C. 6103; UK bank holidays from GOV.UK.",
  links: [
    { label: "Federal holidays", publisher: "US Office of Personnel Management", url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" },
    { label: "5 U.S.C. 6103: holidays", publisher: "US Code, via Cornell LII", url: "https://www.law.cornell.edu/uscode/text/5/6103" },
    { label: "UK bank holidays", publisher: "GOV.UK", url: "https://www.gov.uk/bank-holidays" },
  ],
} as const;

export const TIME_ZONE_SOURCES = {
  review: REVIEW,
  note: "Daylight saving dates under US law and the EU rules (the UK uses the same dates); zone data comes from the time zone database in your browser.",
  links: [US_DST, EU_DST],
} as const;

export const UNIX_TIME_SOURCES = {
  review: REVIEW,
  note: "Seconds since the epoch as the POSIX standard defines them.",
  links: [{ label: "POSIX base definitions, section 4.19: seconds since the epoch", publisher: "The Open Group (IEEE Std 1003.1)", url: "https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap04.html" }],
} as const;

export const COUNTDOWN_SOURCES = {
  review: REVIEW,
  note: "Enforcement against fake countdown timers in the Netherlands and the UK.",
  links: [
    { label: "ACM confronts online stores using misleading countdown timers", publisher: "Netherlands Authority for Consumers and Markets", url: "https://acm.nl/en/node/23838" },
    {
      label: "Court endorses CMA action as Emma Sleep agrees to change sales practices",
      publisher: "GOV.UK (Competition and Markets Authority)",
      url: "https://www.gov.uk/government/news/court-endorses-cma-action-as-emma-sleep-agrees-to-change-sales-practices",
    },
  ],
} as const;

export const TIME_DURATION_SOURCES = {
  review: REVIEW,
  note: "Why 12 a.m. and 12 p.m. are ambiguous (NIST), and the rounding steps US timekeeping rules allow.",
  links: [
    { label: "Times of day FAQs", publisher: "NIST", url: "https://www.nist.gov/pml/time-and-frequency-division/times-day-faqs" },
    { label: "29 CFR 785.48: use of time clocks", publisher: "US Code of Federal Regulations, via Cornell LII", url: "https://www.law.cornell.edu/cfr/text/29/785.48" },
  ],
} as const;

// Source audit pass 5 (2026-12-11): standards behind the text, developer,
// security and SEO tools.

const rfc = (n: number, title: string) => ({ label: `RFC ${n}: ${title}`, publisher: "IETF (RFC Editor)", url: `https://www.rfc-editor.org/rfc/rfc${n}.html` });
const NIST_800_63B = { label: "SP 800-63B-4: Digital identity guidelines, authentication", publisher: "NIST", url: "https://pages.nist.gov/800-63-4/sp800-63b.html" };
const WCAG_CONTRAST = { label: "Understanding WCAG 2.2: contrast (minimum)", publisher: "W3C", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" };

export const BASE64_SOURCES = { review: REVIEW, note: "Base64 and the URL-safe alphabet as RFC 4648 defines them.", links: [rfc(4648, "The Base16, Base32, and Base64 data encodings")] } as const;

export const HASH_SOURCES = {
  review: REVIEW,
  note: "Why MD5 and SHA-1 are no longer safe for signatures, from the IETF and NIST.",
  links: [
    rfc(6151, "Updated security considerations for MD5"),
    { label: "NIST retires SHA-1 cryptographic algorithm", publisher: "NIST", url: "https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm" },
  ],
} as const;

export const JWT_SOURCES = { review: REVIEW, note: "JWT claims and known attacks, from the IETF standards.", links: [rfc(7519, "JSON Web Token (JWT)"), rfc(8725, "JSON Web Token best current practices")] } as const;

export const PASSWORD_SOURCES = { review: REVIEW, note: "Current US government password guidance (length over composition rules, no forced periodic changes).", links: [NIST_800_63B] } as const;

export const UUID_SOURCES = { review: REVIEW, note: "UUID versions and their properties, from the current IETF standard.", links: [rfc(9562, "Universally unique identifiers (UUIDs)")] } as const;

export const PIN_SOURCES = {
  review: REVIEW,
  note: "US debit card liability when a PIN is lost or written down, from the CFPB's official interpretation of Regulation E.",
  links: [{ label: "Regulation E, official interpretation of 1005.6: liability of consumer", publisher: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov/rules-policy/regulations/1005/interp-6/" }],
} as const;

export const URL_ENCODE_SOURCES = { review: REVIEW, note: "Which characters are reserved and how percent-encoding works, from RFC 3986.", links: [rfc(3986, "Uniform Resource Identifier (URI): generic syntax")] } as const;

export const JSON_SOURCES = { review: REVIEW, note: "JSON syntax as RFC 8259 defines it.", links: [rfc(8259, "The JavaScript Object Notation (JSON) data interchange format")] } as const;

export const CSV_SOURCES = { review: REVIEW, note: "CSV quoting rules from RFC 4180, the nearest thing to a CSV standard.", links: [rfc(4180, "Common format and MIME type for comma-separated values (CSV) files")] } as const;

export const XML_SOURCES = { review: REVIEW, note: "XML syntax rules from the W3C recommendation.", links: [{ label: "Extensible Markup Language (XML) 1.0", publisher: "W3C", url: "https://www.w3.org/TR/xml/" }] } as const;

export const COLOR_SOURCES = {
  review: REVIEW,
  note: "Text contrast requirements from the W3C accessibility guidelines, and color blindness prevalence from the US National Eye Institute.",
  links: [WCAG_CONTRAST, { label: "Color blindness", publisher: "National Eye Institute (NIH)", url: "https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/color-blindness" }],
} as const;

export const ROBOTS_SOURCES = {
  review: REVIEW,
  official: false,
  note: "The robots.txt standard (RFC 9309) and how Google reads it.",
  links: [rfc(9309, "Robots Exclusion Protocol"), { label: "How Google interprets the robots.txt specification", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt" }],
} as const;

export const SITEMAP_SOURCES = {
  review: REVIEW,
  official: false,
  note: "The sitemap protocol's limits and fields, and how Google uses them.",
  links: [
    { label: "Sitemaps XML format", publisher: "sitemaps.org", url: "https://www.sitemaps.org/protocol.html" },
    { label: "Build and submit a sitemap", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap" },
  ],
} as const;

export const EMAIL_HARVEST_SOURCES = {
  review: REVIEW,
  note: "The US CAN-SPAM Act's aggravated penalties for emailing harvested addresses.",
  links: [{ label: "15 U.S.C. 7704: other protection for users of commercial electronic mail", publisher: "US Code, via Cornell LII", url: "https://www.law.cornell.edu/uscode/text/15/7704" }],
} as const;
