// Written for UK readers on 2026-11-30. Every figure comes from
// tools/figures/stamp-duty-calculator.mts; the rates and their official
// sources (gov.uk, revenue.scot, gov.scot, gov.wales) are in
// src/formulas/property-tax-uk.ts.
import type { ToolContent } from "@/site/types";
import { PROPERTY_TAX_UK_SOURCES } from "@/formulas/property-tax-uk";

const content: ToolContent = {
  h1: "Stamp Duty Calculator",
  intro: "Work out Stamp Duty Land Tax on a home in England or Northern Ireland, or LBTT in Scotland and LTT in Wales.",
  title: "Stamp Duty Calculator - SDLT, LBTT and LTT on UK Homes",
  description:
    "Free UK stamp duty calculator. Work out SDLT for first-time buyers, home movers and additional homes, plus Scottish LBTT and Welsh LTT, band by band.",
  keywords:
    "stamp duty calculator, sdlt calculator, stamp duty first time buyer, stamp duty second home, stamp duty non uk resident, lbtt calculator, land transaction tax calculator, how much stamp duty will i pay",
  features:
    "Stamp Duty Land Tax for England and Northern Ireland with first-time buyer relief, the 5% higher rates and the 2% non-UK resident surcharge; Scottish LBTT with first-time buyer relief and the Additional Dwelling Supplement; Welsh LTT main and higher rates; band-by-band breakdown and effective rate",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter the purchase price", text: "Type the price you are paying for the property, or drag the slider." },
    { name: "Choose where the property is", text: "England and Northern Ireland use Stamp Duty Land Tax; Scotland and Wales have their own taxes." },
    { name: "Choose the buyer type", text: "Pick home mover, first-time buyer, or additional property for a second home or buy-to-let." },
    { name: "Tick the non-resident box if it applies", text: "In England and Northern Ireland, buyers who are not UK resident pay a 2% surcharge." },
    { name: "Read the result", text: "See the total tax, the effective rate and how much tax falls in each band." },
  ],
  body: [
    { h2: "What this calculator tells you", id: "what" },
    {
      lead: "Enter a price and the calculator shows the property tax due on a residential purchase, band by band. With the default inputs, a home mover buying a <strong>£295,000</strong> home in England pays <strong>£4,750</strong> of Stamp Duty Land Tax (SDLT), an effective rate of <strong>1.61%</strong> of the price.",
    },
    {
      p: "Stamp Duty Land Tax applies in England and Northern Ireland. Scotland has Land and Buildings Transaction Tax (LBTT) and Wales has Land Transaction Tax (LTT), with different bands and reliefs; choose the nation and the calculator switches to that tax. The rates used are the ones in force on 30 November 2026: SDLT rates from 1 April 2025, LBTT rates confirmed unchanged for 2026-27, and LTT rates from October 2022 (main) and December 2024 (higher).",
    },
    {
      takeaways: [
        "SDLT is charged in slices: 0% up to £125,000, then 2%, 5%, 10% and 12% on the parts of the price in each band.",
        "First-time buyers in England and Northern Ireland pay nothing up to £300,000 and 5% from £300,001 to £500,000. Above £500,000 the relief is lost completely.",
        "Buying an additional home adds 5 percentage points to every SDLT band; buyers who are not UK resident add 2 more.",
        "Scotland charges an 8% Additional Dwelling Supplement on the whole price of an additional home.",
        "Wales has no first-time buyer relief, but no LTT is due on the first £225,000.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter the purchase price.</strong> Use the price you are paying for the property. Tax is charged on the amount you pay, not on a valuation.",
        "<strong>Choose where the property is.</strong> The tax depends on where the property is, not where you live.",
        "<strong>Choose the buyer type.</strong> A first-time buyer has never owned a home anywhere in the world; if you are buying jointly, every buyer must be a first-time buyer. Choose additional property if you will own more than one home after the purchase and are not replacing your main home.",
        "<strong>Tick the non-resident surcharge if it applies.</strong> For SDLT you are not UK resident if you were in the UK for fewer than 183 days in the 12 months before the purchase.",
        "<strong>Read the breakdown.</strong> The table shows each band, the rate charged on it, how much of the price falls in it and the tax on that slice.",
      ],
    },

    { h2: "SDLT rates in England and Northern Ireland", id: "rates" },
    {
      table: {
        head: ["Part of the price", "Standard rate", "First-time buyer", "Additional property", "Non-UK resident"],
        num: [1, 2, 3, 4],
        rows: [
          ["Up to £125,000", "0%", "0%", "5%", "2%"],
          ["£125,001 to £250,000", "2%", "0%", "7%", "4%"],
          ["£250,001 to £300,000", "5%", "0%", "10%", "7%"],
          ["£300,001 to £500,000", "5%", "5%", "10%", "7%"],
          ["£500,001 to £925,000", "5%", "No relief", "10%", "7%"],
          ["£925,001 to £1.5 million", "10%", "No relief", "15%", "12%"],
          ["Over £1.5 million", "12%", "No relief", "17%", "14%"],
        ],
        note: "Rates from 1 April 2025. The non-resident column is the standard rate plus 2%; a non-resident first-time buyer pays the first-time buyer rate plus 2%, and a non-resident buying an additional home pays the higher rate plus 2%. The surcharges do not apply below £40,000. Source: gov.uk.",
      },
    },

    { h2: "How SDLT is worked out", id: "formula" },
    {
      formula: "Tax = Σ (part of the price in each band × that band's rate)<br><br>Effective rate = Tax / Price × 100",
      where: [
        "Bands are slices of the price; each rate applies only to the part of the price inside its band",
        "Surcharges add percentage points to every band's rate",
        "In Scotland, the Additional Dwelling Supplement is a flat 8% of the whole price, added on top",
      ],
    },
    {
      p: "This is the same slice-by-slice method as Income Tax. Moving into a higher band does not raise the tax on the whole price, only on the part above the band's starting point. The exception is the first-time buyer cap: one pound over £500,000 and the whole price is taxed at the standard rates.",
    },

    { h2: "Worked example", id: "example" },
    {
      p: "A couple buy a £295,000 house in England. They are selling their current home, so the standard rates apply.",
    },
    {
      ul: [
        "First £125,000 at 0% = <strong>£0</strong>",
        "Next £125,000 (£125,001 to £250,000) at 2% = <strong>£2,500</strong>",
        "Final £45,000 (£250,001 to £295,000) at 5% = <strong>£2,250</strong>",
        "Total SDLT: <strong>£4,750</strong>, or 1.61% of the price",
      ],
    },
    {
      p: "If they were first-time buyers, the whole price would sit in the 0% band and they would pay <strong>£0</strong>. If they kept their current home and bought this one as well, the 5% higher rates would apply to every slice: £6,250 + £8,750 + £4,500 = <strong>£19,500</strong>, which is £14,750 more, exactly 5% of the price. A buyer who is not UK resident would pay <strong>£10,650</strong> as a home mover, or <strong>£25,400</strong> if it were also an additional property.",
    },

    { h2: "SDLT at common prices", id: "table" },
    {
      table: {
        head: ["Price", "Home mover", "Effective rate", "First-time buyer", "Additional property", "Non-UK resident"],
        num: [0, 1, 2, 3, 4, 5],
        rows: [
          ["£125,000", "£0", "0%", "£0", "£6,250", "£2,500"],
          ["£200,000", "£1,500", "0.75%", "£0", "£11,500", "£5,500"],
          ["£250,000", "£2,500", "1%", "£0", "£15,000", "£7,500"],
          ["£300,000", "£5,000", "1.67%", "£0", "£20,000", "£11,000"],
          ["£400,000", "£10,000", "2.5%", "£5,000", "£30,000", "£18,000"],
          ["£500,000", "£15,000", "3%", "£10,000", "£40,000", "£25,000"],
          ["£600,000", "£20,000", "3.33%", "£20,000", "£50,000", "£32,000"],
          ["£750,000", "£27,500", "3.67%", "£27,500", "£65,000", "£42,500"],
          ["£925,000", "£36,250", "3.92%", "£36,250", "£82,500", "£54,750"],
          ["£1,000,000", "£43,750", "4.38%", "£43,750", "£93,750", "£63,750"],
          ["£1,500,000", "£93,750", "6.25%", "£93,750", "£168,750", "£123,750"],
          ["£2,000,000", "£153,750", "7.69%", "£153,750", "£253,750", "£193,750"],
        ],
        note: "England and Northern Ireland, residential purchase by an individual. The effective rate is for a home mover. Non-UK resident column: home mover plus the 2% surcharge.",
      },
    },

    { h2: "First-time buyer relief and the £500,000 cliff", id: "first-time" },
    {
      p: "First-time buyers in England and Northern Ireland pay no SDLT on the first £300,000 and 5% on the part from £300,001 to £500,000. Between those prices the relief saves exactly £5,000 compared with a home mover: on a £350,000 flat a first-time buyer pays £2,500 instead of £7,500.",
    },
    {
      p: "The relief is not tapered. On a £500,000 purchase a first-time buyer pays £10,000; at £505,000 the relief disappears and the bill is £15,250, so £5,000 more on the price costs £5,250 more in tax. If you are close to the cap, it can be worth negotiating the price, or separating items such as furniture that are genuinely not part of the property (HMRC expects a fair value for them).",
    },
    {
      callout:
        "<strong>Who counts as a first-time buyer?</strong> You must never have owned a home or a share of one, in the UK or anywhere else in the world. Everyone buying with you must qualify too, and you must intend to live in the property as your main home.",
    },

    { h2: "Additional homes and non-UK residents", id: "surcharges" },
    {
      p: "The higher rates apply if, after buying, you will own more than one residential property and you are not replacing your main home. They add 5 percentage points to every band, so a second home or buy-to-let costs 5% of the price more than a home mover would pay, for purchases of £40,000 or more. If you buy a new main home before selling the old one, you pay the higher rates but can claim the extra back if you sell the previous main home within 36 months.",
    },
    {
      p: "Buyers who are not UK resident pay another 2 percentage points on top of whichever rates apply, including the first-time buyer and higher rates. A non-resident first-time buyer paying £400,000 would owe £13,000: 2% on the first £300,000 and 7% on the next £100,000. Individuals who later spend enough time in the UK can claim the surcharge back.",
    },

    { h2: "Scotland: Land and Buildings Transaction Tax", id: "scotland" },
    {
      p: "Revenue Scotland collects LBTT on homes in Scotland. The nil rate band is £145,000, then 2%, 5%, 10% and 12%. First-time buyer relief raises the nil rate band to £175,000, which saves up to £600 and has no price cap. An additional home pays the Additional Dwelling Supplement (ADS): 8% of the whole price from 5 December 2024, on purchases of £40,000 or more.",
    },
    {
      table: {
        head: ["Part of the price", "LBTT rate"],
        num: [1],
        rows: [
          ["Up to £145,000 (£175,000 for first-time buyers)", "0%"],
          ["£145,001 to £250,000", "2%"],
          ["£250,001 to £325,000", "5%"],
          ["£325,001 to £750,000", "10%"],
          ["Over £750,000", "12%"],
        ],
        note: "Residential LBTT rates, unchanged for 2026-27. Source: revenue.scot and the Scottish Budget 2026 to 2027.",
      },
    },
    {
      p: "On the same £295,000 home, LBTT is £4,350 for a home mover and £3,750 for a first-time buyer. As an additional home it would cost £27,950, of which £23,600 is the ADS. Revenue Scotland's own examples check out: £1,800 on £235,000 and £63,350 on £875,000.",
    },

    { h2: "Wales: Land Transaction Tax", id: "wales" },
    {
      p: "The Welsh Revenue Authority collects LTT. Main residential rates start at 0% up to £225,000, then 6%, 7.5%, 10% and 12%. There is no first-time buyer relief, but the high nil rate band means many first homes pay nothing anyway. Additional homes pay the higher residential rates, which start at 5% on the first £180,000.",
    },
    {
      table: {
        head: ["Part of the price", "Main rate", "Higher rate"],
        num: [1, 2],
        rows: [
          ["Up to £180,000", "0%", "5%"],
          ["£180,001 to £225,000", "0%", "8.5%"],
          ["£225,001 to £250,000", "6%", "8.5%"],
          ["£250,001 to £400,000", "6%", "10%"],
          ["£400,001 to £750,000", "7.5%", "12.5%"],
          ["£750,001 to £1.5 million", "10%", "15%"],
          ["Over £1.5 million", "12%", "17%"],
        ],
        note: "Main rates from 10 October 2022; higher rates from 11 December 2024, for purchases of £40,000 or more. Source: gov.wales.",
      },
    },
    {
      p: "On a £295,000 home, LTT is £4,200 at the main rates, for first-time buyers and home movers alike, and £19,450 at the higher rates.",
    },

    { h2: "What the calculator does not cover", id: "limits" },
    {
      ul: [
        "<strong>Non-residential and mixed-use property</strong>, such as shops, farmland or a flat above a shop, which have their own rates.",
        "<strong>Purchases by companies</strong>, which pay the higher rates and, in some cases, a flat 17% SDLT rate on homes costing more than £500,000.",
        "<strong>Refunds and special reliefs</strong>, such as claiming back the higher rates after selling your previous main home, or relief for shared ownership.",
        "<strong>Leasehold rent.</strong> Tax can also be due on the rent of a new lease; this calculator covers the price only.",
      ],
    },
    {
      p: "The result is an estimate. Your conveyancer files the return and pays the tax, normally within 14 days of completion for SDLT, and 30 days for LBTT and LTT. Check the figure with them or with the official calculators from HMRC, Revenue Scotland or the Welsh Revenue Authority.",
    },
  ],
  sources: PROPERTY_TAX_UK_SOURCES,
  faq: [
    {
      q: "How much stamp duty will I pay on a £300,000 house?",
      a: "In England or Northern Ireland, £5,000 as a home mover, £0 as a first-time buyer, and £20,000 if it is an additional property. A non-UK resident home mover would pay £11,000.",
    },
    {
      q: "Do first-time buyers pay stamp duty?",
      a: "Not on the first £300,000 in England and Northern Ireland. They pay 5% on the part from £300,001 to £500,000. Above £500,000 the relief does not apply at all, and the standard rates are charged on the whole price.",
    },
    {
      q: "How much is stamp duty on a second home?",
      a: "In England and Northern Ireland the higher rates add 5 percentage points to every band, so the bill is the home mover figure plus 5% of the price. On a £295,000 second home that is £19,500 instead of £4,750.",
    },
    {
      q: "What is the stamp duty surcharge for non-UK residents?",
      a: "2 percentage points on top of every other SDLT rate, including first-time buyer and higher rates, for purchases of £40,000 or more in England and Northern Ireland. You count as non-resident if you spent fewer than 183 days in the UK in the 12 months before buying.",
    },
    {
      q: "Is stamp duty charged on the whole price?",
      a: "No. SDLT, LBTT and LTT are charged in slices, like Income Tax: each rate applies only to the part of the price in its band. The exceptions are the loss of first-time buyer relief above £500,000 in England and the Scottish Additional Dwelling Supplement, which is 8% of the whole price.",
    },
    {
      q: "Does Scotland or Wales have stamp duty?",
      a: "Not SDLT. Scotland has Land and Buildings Transaction Tax and Wales has Land Transaction Tax, with their own bands and reliefs. Choose the nation in the calculator to use the right tax.",
    },
    {
      q: "When do I have to pay stamp duty?",
      a: "For SDLT, the return and payment are due within 14 days of completion; LBTT and LTT allow 30 days. Your solicitor or conveyancer usually handles it and includes the tax in the completion statement.",
    },
  ],
  related: [
    "financial/mortgage-calculator",
    "financial/uk-take-home-pay-calculator",
    "financial/savings-goal-calculator",
    "financial/loan-calculator",
    "business/vat-calculator"
  ],
};

export default content;
