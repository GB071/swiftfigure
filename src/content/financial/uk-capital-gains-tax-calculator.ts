// Written for UK readers on 2026-12-10. Every figure comes from
// tools/figures/uk-capital-gains-tax-calculator.mts; the 2026/27 rates, the
// tax-free allowance and their gov.uk sources are in src/formulas/uk-cgt.ts.
// Prices in the worked examples are examples, not market figures.
import type { ToolContent } from "@/site/types";
import { withYears } from "@/site/years";
import { UK_CGT_SOURCES } from "@/formulas/uk-cgt";

const content: ToolContent = {
  h1: "UK Capital Gains Tax Calculator",
  intro: "Work out the Capital Gains Tax on shares, a second home or other assets you sell, using the {year} rates and tax-free allowance.",
  title: "UK Capital Gains Tax Calculator {year} - Shares and Property",
  description:
    "Free UK Capital Gains Tax calculator for {year}. See your gain, the £3,000 allowance, the parts taxed at 18% and 24%, and the tax on shares or property.",
  keywords:
    "capital gains tax calculator, uk capital gains tax calculator, cgt calculator, capital gains tax on shares uk, capital gains tax on property uk, capital gains tax rates 2026/27, capital gains tax allowance, how much capital gains tax will i pay",
  features:
    "Capital Gains Tax for the 2026/27 tax year; £3,000 annual exempt amount; 18% and 24% rates placed using your income and the £37,700 basic rate band; deductible costs; unused losses from earlier years, used only down to the allowance; effective rate; table of tax at other gains",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter what you paid", text: "Type what you paid for the shares, property or other asset." },
    { name: "Enter what you sold it for", text: "Use the sale price, or the market value if you gave the asset away." },
    { name: "Enter your yearly income", text: "Your income before tax for the tax year of the sale, so the calculator can tell how much of the gain is taxed at 18%." },
    { name: "Add costs and earlier losses", text: "Under More options, add fees, Stamp Duty and improvement costs, and any unused losses from earlier years." },
    { name: "Read the result", text: "See your gain, the taxable gain, the part taxed at each rate, the tax and the effective rate." },
  ],
  body: [
    { h2: "What this calculator tells you", id: "what" },
    {
      lead: "Capital Gains Tax is a tax on the profit when you sell something that has gone up in value. With the default inputs, you bought shares for <strong>£20,000</strong> and sold them for <strong>£45,000</strong>, a gain of <strong>£25,000</strong>. On a yearly income of <strong>£40,000</strong>, the tax for 2026/27 is <strong>£4,663.80</strong>, an effective rate of <strong>18.66%</strong> of the gain.",
    },
    {
      p: "The calculator uses the rules for the 2026/27 tax year, which runs from 6 April 2026 to 5 April 2027: a tax-free allowance (the annual exempt amount) of £3,000, and rates of 18% and 24% for individuals. From 6 April 2026 the same two rates apply to shares, residential property and other assets, so you do not need to say what you sold.",
    },
    {
      takeaways: [
        "The first £3,000 of your gains in the tax year is tax-free.",
        "Your taxable gain is added on top of your taxable income. The part that fits in the £37,700 basic rate band is taxed at 18%, the rest at 24%.",
        "Higher and additional rate taxpayers pay 24% on all of their taxable gain.",
        "Fees, Stamp Duty and improvement costs come off the gain. Normal repairs do not.",
        "Losses from earlier years only bring your gain down to the tax-free allowance; the rest carries forward.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter what you paid.</strong> The price you paid for the asset. If you inherited it or were given it, the rules for its starting value are different; check gov.uk.",
        "<strong>Enter what you sold it for.</strong> The sale price. If you gave the asset away, or sold it for less than it was worth to help the buyer, gov.uk says to use its market value instead.",
        "<strong>Enter your yearly income before tax.</strong> Salary, pension, rent and other taxable income for the tax year of the sale. The calculator takes off your Personal Allowance to find your taxable income.",
        "<strong>Open More options if they apply.</strong> Add the costs you can deduct and any unused losses from earlier tax years that you have reported to HMRC.",
        "<strong>Read the breakdown.</strong> The result shows how much of the gain is taxed at 18% and at 24%, and the table shows the tax on other gains at the same income.",
      ],
    },

    { h2: "How Capital Gains Tax is worked out", id: "formula" },
    {
      formula:
        "Gain = sale price - what you paid - costs<br>Taxable gain = gain - earlier losses used - £3,000<br>Tax = 18% × (part within the basic rate band) + 24% × (the rest)",
      where: [
        "Earlier losses used = the smaller of your unused losses and (gain - £3,000)",
        "Basic rate band left = £37,700 - taxable income (not below zero)",
        "Taxable income = income before tax - Personal Allowance",
      ],
    },
    {
      p: "In the default example, a yearly income of £40,000 less the £12,570 Personal Allowance leaves taxable income of £27,430. That uses £27,430 of the £37,700 basic rate band, leaving <strong>£10,270</strong>. The gain of £25,000 less the £3,000 allowance is a taxable gain of <strong>£22,000</strong>. The first £10,270 is taxed at 18% (£1,848.60) and the other £11,730 at 24% (£2,815.20), a total of <strong>£4,663.80</strong>. After the tax you keep £40,336.20 of the £45,000.",
    },
    {
      p: "This is the method set out on gov.uk. Its own two examples, with taxable income of £20,000, give tax of £1,728 on gains of £12,600 and £10,842 on gains of £52,600; the calculator gives the same answers.",
    },

    { h2: "Capital Gains Tax rates and allowance for 2026/27", id: "rates" },
    {
      table: {
        head: ["Rule", "2026/27"],
        rows: [
          ["Tax-free allowance (annual exempt amount)", "£3,000"],
          ["Rate on gains within the basic rate band", "18%"],
          ["Rate on gains above the basic rate band", "24%"],
          ["Basic rate band (taxable income)", "£37,700"],
          ["Trustees and personal representatives", "24%"],
          ["Gains qualifying for Business Asset Disposal Relief", "18%"],
        ],
        note: "From gov.uk, checked 10 December 2026. The calculator covers individuals only and does not apply Business Asset Disposal Relief.",
      },
    },

    { h2: "Tax on different gains", id: "table" },
    {
      p: "The tax on a range of gains for someone with a yearly income of £40,000 (taxable income £27,430, so £10,270 of the basic rate band is left) and for someone on £60,000 (taxable income £47,430, so the band is already used up).",
    },
    {
      table: {
        head: ["Gain", "Tax on £40,000 income", "Effective rate", "Tax on £60,000 income", "Effective rate"],
        num: [0, 1, 2, 3, 4],
        rows: [
          ["£3,000", "£0.00", "0.00%", "£0.00", "0.00%"],
          ["£10,000", "£1,260.00", "12.60%", "£1,680.00", "16.80%"],
          ["£25,000", "£4,663.80", "18.66%", "£5,280.00", "21.12%"],
          ["£50,000", "£10,663.80", "21.33%", "£11,280.00", "22.56%"],
          ["£100,000", "£22,663.80", "22.66%", "£23,280.00", "23.28%"],
          ["£250,000", "£58,663.80", "23.47%", "£59,280.00", "23.71%"],
        ],
        note: "No deductible costs or earlier losses. The effective rate is the tax as a share of the whole gain, so it climbs toward 24% as the gain grows.",
      },
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "A small gain on shares, basic rate taxpayer" },
    {
      p: "Shares bought for £8,000 are sold for £18,000, a gain of £10,000. With a yearly income of £30,000 (taxable income £17,430), £20,270 of the basic rate band is left, which covers the whole taxable gain of £7,000. It is all taxed at 18%: <strong>£1,260</strong>, an effective rate of 12.60%.",
    },
    { h3: "The same kind of gain for a higher rate taxpayer" },
    {
      p: "Shares bought for £15,000 are sold for £40,000, a gain of £25,000. With a yearly income of £60,000, taxable income of £47,430 has already used the basic rate band, so the taxable gain of £22,000 is all taxed at 24%: <strong>£5,280</strong>, or 21.12% of the gain.",
    },
    { h3: "Selling a buy-to-let flat" },
    {
      p: "An example flat bought for £180,000 is sold for £260,000. Stamp Duty paid when buying, legal and estate agent fees and a new kitchen add up to £12,000 of deductible costs, so the gain is £68,000. With a yearly income of £35,000 (taxable income £22,430), the taxable gain of £65,000 is taxed at 18% on £15,270 (£2,748.60) and 24% on £49,730 (£11,935.20): <strong>£14,683.80</strong> in total.",
    },
    { h3: "Using losses from earlier years" },
    {
      p: "With the default £25,000 gain and £30,000 of unused losses from earlier years, only £22,000 of the losses is used: enough to bring the gain down to the £3,000 allowance. No tax is due, and the other <strong>£8,000</strong> of losses carries forward to a later year.",
    },
    { h3: "A gain under the allowance" },
    {
      p: "Shares bought for £10,000 and sold for £12,500 make a gain of £2,500, which is below the £3,000 allowance, so there is no tax to pay.",
    },
    { h3: "A gain in a year with little other income" },
    {
      p: "With a yearly income of £12,000, below the Personal Allowance, taxable income is £0 and the whole £37,700 basic rate band is free. A gain of £30,000 (taxable gain £27,000) is all taxed at 18%: <strong>£4,860</strong>.",
    },

    { h2: "Costs you can deduct and losses", id: "costs" },
    {
      p: "Gov.uk lists costs you can deduct when you work out a gain or loss: fees, for example for valuing or advertising the asset, costs of improving it (not normal repairs), and Stamp Duty Land Tax and VAT unless you can reclaim the VAT. Enter these under More options.",
    },
    {
      p: "Losses on other assets you sold in the same tax year come off your gains first. To keep this calculator simple, add them by entering a lower sale price, or work out your total gain for the year yourself. Unused losses from earlier tax years are then used only while your gain is above the tax-free allowance, and what is left carries forward. Losses have to be reported to HMRC before you can use them; gov.uk says you can claim up to 4 years after the end of the tax year in which you disposed of the asset.",
    },

    { h2: "Reporting and paying", id: "reporting" },
    {
      ul: [
        "<strong>UK residential property:</strong> if you sold a home in the UK with a completion date on or after 27 October 2021 and have tax to pay, you must report and pay within 60 days.",
        "<strong>Other gains:</strong> report them in the tax year after the sale on a Self Assessment tax return, or by 31 December in the tax year after the sale with the real-time Capital Gains Tax service if you are eligible.",
        "<strong>Under the allowance:</strong> no tax is due, but if you are registered for Self Assessment you still report your gains on your tax return if the total you sold assets for was more than £50,000.",
        "<strong>You do not get a bill.</strong> You have to work out whether you owe Capital Gains Tax yourself.",
      ],
    },

    { h2: "What the calculator leaves out", id: "limits" },
    {
      ul: [
        "<strong>Your main home.</strong> You do not usually pay tax when you sell your home. Private Residence Relief is not modelled, so do not enter your own home unless you know part of the gain is taxable.",
        "<strong>Reliefs.</strong> Business Asset Disposal Relief, Investors' Relief and other reliefs are not applied.",
        "<strong>Tax-free assets.</strong> Gains inside an ISA, on UK government gilts and Premium Bonds, and on betting and lottery winnings are not taxed.",
        "<strong>Trusts, estates and non-residents</strong> have different rules.",
        "<strong>A bigger basic rate band.</strong> Gift Aid donations and pension contributions paid with relief at source can extend your basic rate band, so more of a gain may be taxed at 18% than the calculator shows.",
      ],
    },
  ],
  sources: UK_CGT_SOURCES,
  faq: [
    {
      q: "What is the Capital Gains Tax allowance for 2026/27?",
      a: "£3,000 for individuals. Only gains above this in the tax year are taxed. It was also £3,000 in 2024/25 and 2025/26.",
    },
    {
      q: "What are the Capital Gains Tax rates for 2026/27?",
      a: "18% on the part of your taxable gain that fits in the basic rate band once added to your taxable income, and 24% on the rest. Higher and additional rate taxpayers pay 24%.",
    },
    {
      q: "Is Capital Gains Tax higher on property than on shares?",
      a: "Not in 2026/27. From 6 April 2026 gov.uk lists one pair of rates, 18% and 24%, for individuals' gains on any asset, including residential property. What differs for UK residential property is the deadline: report and pay within 60 days of completion.",
    },
    {
      q: "How much Capital Gains Tax will I pay on £25,000?",
      a: "It depends on your income. On a £25,000 gain with no costs, a yearly income of £40,000 gives tax of £4,663.80; on £60,000 it is £5,280.00.",
    },
    {
      q: "Does my salary affect Capital Gains Tax?",
      a: "Yes. Your taxable income uses up the basic rate band first, and only what is left of the band is available for gains at 18%. The more you earn, the more of your gain is taxed at 24%.",
    },
    {
      q: "Can I deduct the costs of buying and selling?",
      a: "Yes. Fees, Stamp Duty Land Tax, VAT you cannot reclaim and the cost of improvements (not normal repairs) come off the gain. Enter them under More options.",
    },
    {
      q: "Do I pay Capital Gains Tax when I sell my home?",
      a: "Not usually. Gov.uk says you do not usually pay tax when you sell your home, but you may if you let it out, used it for business or it is very large. This calculator does not work out that relief.",
    },
  ],
  related: [
    "financial/uk-take-home-pay-calculator",
    "financial/stamp-duty-calculator",
    "financial/rental-yield-calculator",
    "financial/stock-average-calculator",
    "financial/cagr-calculator",
  ],
};

export default withYears(content);
