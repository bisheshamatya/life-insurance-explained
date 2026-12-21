/* Nepal data used by nepal.html. Edit the numbers here and the page updates itself.
   Use null when a figure is not known. Keep a source link on every row.
   Fiscal years are Bikram Sambat: FY 2082/83 = mid-July 2025 to mid-July 2026. */
window.NEPAL = {
  asOf: "21 December 2026",

  /* Headline tiles at the top of the Nepal page */
  snapshot: [
    { value: "NRs. 912 Bn", label: "Total life insurance investments, mid-July 2026", src: "https://en.beemapost.com/?p=14402" },
    { value: "Over 70%",    label: "Share of investments in bank fixed deposits (NIA data, FY 2082/83)", src: "https://newbusinessage.com/news/47583/insurers-reluctant-to-take-risk--park-over-70-percent-of-funds-in-fixed-depositssss" },
    { value: "About 2.75%", label: "Rate on new institutional fixed deposits", src: "https://nepsetrading.com/blog/falling-interest-income-puts-pressure-on-nepals-life-insurance-sector-despite" },
    { value: "2.5% to 2.7%",label: "One-year NRB bond yields, Mangsir 2083", src: "https://www.nrb.org.np/contents/uploads/2026/12/NRB-Bond-Update-upto-2083.08.22.pdf" },
    { value: "NRs. 5.44 Bn",label: "Industry net profit FY 2082/83, down 9.17%", src: "https://nepsetrading.com/news/life-insurers-face-profit-pressure-as-only-eight-companies-report-growth?lang=np" },
    { value: "8 of 14",     label: "Life insurers that grew profit in FY 2082/83", src: "https://nepsetrading.com/news/life-insurers-face-profit-pressure-as-only-eight-companies-report-growth?lang=np" }
  ],

  /* FY 2082/83 unaudited Q4. profit in NRs. Mn, ltInvest in NRs. Bn */
  insurers: [
    { name: "IME Life",              profit: 584.2,  yoy: "+0.16%",  eps: 11.68, bvps: null,   pe: null,   ltInvest: 15.42 },
    { name: "Reliable Nepal Life",   profit: 582.6,  yoy: null,      eps: 11.21, bvps: null,   pe: null,   ltInvest: 23.88 },
    { name: "Nepal Life",            profit: 465.45, yoy: "-15.02%", eps: 4.91,  bvps: null,   pe: null,   ltInvest: 211.96, note: "EPS for the insurance entity" },
    { name: "Sun Nepal Life",        profit: 418.5,  yoy: "-22.84%", eps: null,  bvps: null,   pe: null,   ltInvest: 13.50 },
    { name: "Asian Life",            profit: 414.2,  yoy: null,      eps: null,  bvps: null,   pe: null,   ltInvest: 37.03 },
    { name: "Citizen Life",          profit: 390.8,  yoy: "+106.6%", eps: 7.82,  bvps: null,   pe: null,   ltInvest: 24.36 },
    { name: "National Life",         profit: 370.61, yoy: "-10.23%", eps: null,  bvps: null,   pe: null,   ltInvest: 77.87 },
    { name: "Himalayan Life",        profit: 317.77, yoy: "-41.90%", eps: 3.48,  bvps: 93.31,  pe: 92.59,  ltInvest: 49.44, note: "Post-merger year" },
    { name: "LIC Nepal",             profit: null,   yoy: "+28.45% or +71.91% (sources differ)", eps: 7.38, bvps: null, pe: 107.05, ltInvest: 79.84 },
    { name: "SuryaJyoti Life",       profit: null,   yoy: null,      eps: 7.59,  bvps: 122.68, pe: 54.44,  ltInvest: 48.10 },
    { name: "Sanima Reliance Life",  profit: null,   yoy: null,      eps: null,  bvps: null,   pe: null,   ltInvest: 14.82 },
    { name: "Prabhu Mahalaxmi Life", profit: null,   yoy: null,      eps: null,  bvps: null,   pe: null,   ltInvest: 13.09 }
  ],
  insurerSources: [
    ["Ratopati Q4 profits", "https://english.ratopati.com/story/75428/life-insurance-company-profits-decline-ime-leads-in-profit-citizen-leads-in-growth-rate"],
    ["NEPSE Trading", "https://nepsetrading.com/blog/falling-interest-income-puts-pressure-on-nepals-life-insurance-sector-despite"],
    ["Sharesansar: National Life", "https://www.sharesansar.com/announcementdetail/national-life-insurance-company-limited-has-posted-a-net-profit-of-rs-37061-million-and-published-its-4th-quarter-company-analysis-of-the-fiscal-year-208283-2026-08-15"],
    ["Himalayan Life Q4", "https://himalayanlife.com.np/Upload/FinancialReports/19cce0da-a481-48d2-b80a-5e19e1ab6ea2.pdf"],
    ["LIC Nepal Q4", "https://nepsetrading.com/news/life-insurance-corporation-nepal-fourth-quarter-financial-results?lang=np"],
    ["SuryaJyoti Q4", "https://nepsetrading.com/announcements/suryajyoti-life-insurance-quarterly-financial-results"],
    ["Beema Post: investments", "https://en.beemapost.com/?p=14402"]
  ],

  /* Declared bonus rates, NRs. per 1,000 sum assured per year */
  bonus: [
    { name: "SuryaJyoti Life",       low: 40, high: 90, year: "FY 2080/81 and 2081/82", detail: "Up to 90 on one plan; others from 40", src: "https://en.beemapost.com/2025/06/9173/" },
    { name: "Himalayan Life",        low: 32, high: 86, year: "FY 2081/82", detail: "Endowment 32 (up to 9 years) to 63 (25 years and above); endowment plus whole life up to 75; advance payment endowment 57 to 86", src: "https://ictframe.com/?p=103835" },
    { name: "Nepal Life",            low: 55, high: 85, year: "FY 2081/82", detail: "Endowment 60 (up to 20 years), 70 (21 to 25), 82 (26 and above); Jeevan Sarathi up to 85", src: "https://english.makalukhabar.com/nepal-life-insurance-announces-new-bonus-rates-for-fy-2081-82/" },
    { name: "National Life",         low: 63, high: 85, year: "FY 2080/81", detail: "Highest headline rate that year", src: "https://en.beemapost.com/2025/06/9173/" },
    { name: "IME Life",              low: 22, high: 80, year: "FY 2080/81", detail: "", src: "https://en.beemapost.com/?p=9173" },
    { name: "Citizen Life",          low: 25, high: 80, year: "FY 2082/83", detail: "Endowment 38 to 50; Jeevan Sarathi 38 to 80; approved 2083/08/23", src: "https://nepsetrading.com/news/citizen-life-insurance-publishes-new-bonus-rates-for-its-life-insurance-policies?lang=np" },
    { name: "Asian Life",            low: 61, high: 75, year: "FY 2080/81", detail: "Most endowment and whole life plans", src: "https://en.beemapost.com/2025/06/9173/" },
    { name: "LIC Nepal",             low: 41, high: 65, year: "FY 2081/82 (interim)", detail: "Prior year 40 to 64", src: "https://www.licnepal.com.np/wp-content/uploads/2025/08/4th-Quarter-Financials-81-82.pdf" },
    { name: "Rastriya Jeevan Beema", low: 55, high: 55, year: "Valuation FY 2073/74 to 2075/76", detail: "Flat 55 on most plans", src: "https://ictframe.com/?p=106273" }
  ],

  /* Rules that shape the industry, newest first */
  rules: [
    { date: "4 Aug 2026",  name: "RBC and Solvency Directive revised", what: "NIA issued the 2026 revision of the risk-based capital directive.", src: "https://nia.gov.np/law/risk-based-capital" },
    { date: "12 Jul 2026", name: "NFRS 17 Implementation Directive", what: "Dividends limited to the lower of NFRS 17 profit and Financial Statement Directive profit. Bonuses computed under the RBC directive.", src: "https://en.beemapost.com/2026/07/14043/" },
    { date: "2025 (2082)", name: "Risk-Based Capital and Solvency Directive", what: "Capital charges for credit, market, life, catastrophe and operational risk, plus ORSA. Insurers report it as fully adopted.", src: "https://nia.gov.np/law/risk-based-capital" },
    { date: "2025 (2082)", name: "Investment Directive 2082", what: "At least 35% in government and NRB bonds (A-class or infrastructure bank FDs may substitute if bonds are not available). Listed equity cap raised from 10% to 15%. A-class bank deposit limit 35%, development banks 15%, finance companies 7%.", src: "https://en.beemapost.com/?p=11791" },
    { date: "Mar 2025",    name: "Investment Management Unit required", what: "NIA directed insurers to set up an Investment Management Unit led by senior staff with investment experience.", src: "https://ekantipur.com/business/2025/03/19/en/authoritys-direction-to-bimc-to-set-up-investment-management-unit-02-38.html" },
    { date: "Earlier",     name: "NRs. 5 Bn paid-up capital requirement", what: "Drove the Himalayan Life and SuryaJyoti mergers.", src: "https://theannapurnaexpress.com/story/36000" }
  ],

  /* Open questions to resolve as data arrives */
  openItems: [
    "FY 2082/83 bonus declarations: the first to reflect the 2025/26 fall in deposit rates. Add each one to the bonus list as it is approved.",
    "Policyholder and shareholder split of par surplus in Nepal: confirm against the Insurance Act 2079, Insurance Regulation 2081 and the NFRS 17 directive.",
    "Share of investments in deposits: Beema Post reports 45% for FY 2081/82, NIA data cited elsewhere puts it above 70%. The gap is likely classification.",
    "National Life profit: one source shows a NRs. 23.8 million loss under the name National Life, which most likely belongs to Rastriya Jeevan Beema. Confirm against filings.",
    "Nepal Life profit change: NRs. 603.26 million in FY 2081/82 implies a fall of about 23%, not 15%. The bases likely differ."
  ]
};
