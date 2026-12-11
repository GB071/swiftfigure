// Written for US readers on 2026-12-10. Every figure comes from
// tools/figures/capital-gains-tax-calculator.mts; the 2026 rates and their
// IRS sources are in src/formulas/capital-gains-us.ts (and us-tax.ts for the
// ordinary brackets and standard deductions).
import type { ToolContent } from "@/site/types";
import { withYears } from "@/site/years";
import { CGT_SOURCES } from "@/formulas/capital-gains-us";

const content: ToolContent = {
  h1: "Capital Gains Tax Calculator (US)",
  intro: "Work out the federal tax on selling stocks, funds, crypto or property in {year}, long-term or short-term, and see how much you keep.",
  title: "Capital Gains Tax Calculator {year} - US Federal Rates",
  description:
    "Free US capital gains tax calculator for {year}. Enter the purchase and sale price, how long you held it and your income to see the federal tax you owe.",
  keywords:
    "capital gains tax calculator, capital gains tax calculator 2026, long term capital gains tax calculator, short term capital gains tax, how much tax on stock sale, capital gains tax rates 2026, net investment income tax calculator",
  features:
    "Long-term 0%, 15% and 20% rates and short-term ordinary rates for tax year 2026; single, married filing jointly and head of household; standard or itemized deduction; optional 3.8% Net Investment Income Tax; shows how the gain stacks across the rate bands; tax on other gains at your income",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter the prices", text: "Type what you paid for the asset, including buying costs, and what you received when you sold it, after selling costs." },
    { name: "Choose how long you owned it", text: "More than one year is a long-term gain; one year or less is short-term." },
    { name: "Pick your filing status and income", text: "Choose your filing status and enter your other income for the year before deductions. The standard deduction is taken off for you." },
    { name: "Read the tax", text: "See the federal tax on the gain, the effective rate, what you keep and how the gain is split across the tax bands." },
  ],
  body: [
    { h2: "What this calculator shows", id: "what" },
    {
      lead: "When you sell an investment for more than you paid, the profit is a <strong>capital gain</strong> and the IRS taxes it. Sell <strong>$20,000</strong> of shares for <strong>$50,000</strong> after holding them more than a year, with <strong>$60,000</strong> of other income as a single filer, and the federal tax on the <strong>$30,000</strong> gain in 2026 is <strong>$3,667.50</strong>. Sell the same shares after ten months and it is <strong>$5,950.00</strong>.",
    },
    {
      p: "The calculator works out the federal income tax caused by one sale, the effective rate on the gain and the after-tax proceeds (the sale price minus the tax). It also shows how the gain is spread across the tax bands and what other sizes of gain would cost at your income.",
    },
    {
      callout: "Federal tax only. Most states also tax capital gains, usually as ordinary income, and a few have no income tax. Add your state's tax separately.",
    },
    {
      takeaways: [
        "Gain = sale price minus purchase price (your cost basis).",
        "Owned more than one year: long-term, taxed at 0%, 15% or 20%.",
        "Owned one year or less: short-term, taxed like wages at 10% to 37%.",
        "The gain sits on top of your other income, so part of it can fall in one band and part in the next.",
        "High earners may also owe the 3.8% Net Investment Income Tax.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Purchase price.</strong> What you paid, plus commissions or other buying costs. This is your cost basis. For property, include the cost of improvements.",
        "<strong>Sale price.</strong> What you received, after commissions and selling costs.",
        "<strong>How long you owned it.</strong> Count from the day after you bought it to the day you sold it. More than one year is long-term.",
        "<strong>Filing status and other income.</strong> Enter your wages, pension, interest and other income for the year before deductions. The calculator subtracts the standard deduction, or your itemized deductions if you enter a larger figure under More options.",
        "<strong>Net Investment Income Tax.</strong> Tick it under More options if your income plus the gain is over $200,000 (single or head of household) or $250,000 (married filing jointly or qualifying surviving spouse).",
      ],
    },

    { h2: "2026 long-term capital gains tax rates", id: "rates" },
    {
      p: "Long-term rates depend on your <strong>taxable income</strong> (income after deductions) including the gain. These are the 2026 bands from IRS Revenue Procedure 2025-32:",
    },
    {
      table: {
        head: ["Filing status", "0% up to", "15% up to", "20% above"],
        rows: [
          ["Single", "$49,450", "$545,500", "$545,500"],
          ["Married filing jointly", "$98,900", "$613,700", "$613,700"],
          ["Head of household", "$66,200", "$579,600", "$579,600"],
        ],
        num: [1, 2, 3],
        note: "Taxable income, after the standard deduction of $16,100 (single), $32,200 (married filing jointly) or $24,150 (head of household) for 2026.",
      },
    },
    {
      p: "Because the standard deduction comes off first, a single filer with no itemized deductions pays 0% on long-term gains as long as total income including the gain stays at or below <strong>$65,550</strong>. For a married couple filing jointly the figure is <strong>$131,100</strong>, and for head of household <strong>$90,350</strong>. These use the basic standard deduction; people aged 65 or over or blind get a larger one, so their limit is higher (enter the larger deduction in the Itemized deductions box).",
    },
    {
      p: "Short-term gains are added to your other income and taxed at the ordinary 2026 rates of 10%, 12%, 22%, 24%, 32%, 35% and 37%.",
    },

    { h2: "How the tax is worked out", id: "formula" },
    {
      formula: "Gain = sale price - purchase price<br><br>Ordinary taxable income = other income - deduction<br><br>Tax = sum over each band of (part of the gain in that band × band rate)",
      where: ["Deduction = the larger of the standard deduction and your itemized deductions", "Bands = 0%, 15%, 20% for long-term gains; 10% to 37% for short-term gains"],
    },
    {
      p: "The gain is stacked on top of your ordinary taxable income. In the default example, $60,000 of other income minus the $16,100 standard deduction leaves <strong>$43,900</strong>. The gain fills taxable income from $43,900 to <strong>$73,900</strong>. The first <strong>$5,550</strong>, up to $49,450, is taxed at 0%. The remaining <strong>$24,450</strong> is taxed at 15%, which is <strong>$3,667.50</strong>. That is an effective rate of <strong>12.22%</strong> on the gain, and you keep <strong>$46,332.50</strong> of the $50,000 sale.",
    },
    {
      p: "This follows the IRS Qualified Dividends and Capital Gain Tax Worksheet, which also caps the result at the regular income tax on all your income. That cap only matters in a narrow strip where the 15% band starts below the top of the 12% income tax bracket, and the calculator applies it automatically.",
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "Shares held three years vs. ten months" },
    {
      p: "A single filer with $60,000 of other income sells shares bought for $20,000 for $50,000. Held more than a year, the tax is <strong>$3,667.50</strong> and the after-tax proceeds are $46,332.50. Sold after ten months, the whole gain is taxed as income: $6,500 at 12% ($780.00) and $23,500 at 22% ($5,170.00), a total of <strong>$5,950.00</strong>. Waiting saved $2,282.50.",
    },
    { h3: "A married couple in the 0% band" },
    {
      p: "A couple filing jointly earns $90,000 and sells a fund bought for $60,000 for $100,000. Their ordinary taxable income is $57,800 after the $32,200 standard deduction, and the $40,000 long-term gain takes taxable income to $97,800, still under the $98,900 top of the 0% band. Federal tax on the gain: <strong>$0.00</strong>.",
    },
    { h3: "A retiree selling part of a portfolio" },
    {
      p: "A single retiree with $30,000 of income sells shares bought for $15,000 for $40,000. Taxable income with the $25,000 gain is $38,900, all within the 0% band, so the tax is <strong>$0.00</strong>.",
    },
    { h3: "A high earner with the Net Investment Income Tax" },
    {
      p: "A single filer earning $250,000 sells shares bought for $50,000 for $150,000. The $100,000 long-term gain is all in the 15% band, $15,000.00 of income tax. Income plus the gain is $350,000, $150,000 over the $200,000 threshold, so the 3.8% tax applies to the whole $100,000 gain: <strong>$3,800.00</strong>. Total <strong>$18,800.00</strong>, an effective rate of 18.80%.",
    },
    { h3: "A large gain reaching the 20% band" },
    {
      p: "A single filer with $500,000 of other income sells an asset bought for $100,000 for $300,000. Ordinary taxable income is $483,900. The first $61,600 of the gain, up to $545,500, is taxed at 15% ($9,240.00) and the other $138,400 at 20% ($27,680.00): <strong>$36,920.00</strong> in all, before any Net Investment Income Tax.",
    },

    { h2: "Tax on different gains", id: "table" },
    {
      p: "For a single filer with $60,000 of other income and the standard deduction, from the calculator's formula:",
    },
    {
      table: {
        head: ["Gain", "Held over 1 year", "Held 1 year or less", "Saved by waiting"],
        rows: [
          ["$5,000", "$0.00", "$600.00", "$600.00"],
          ["$10,000", "$667.50", "$1,550.00", "$882.50"],
          ["$25,000", "$2,917.50", "$4,850.00", "$1,932.50"],
          ["$50,000", "$6,667.50", "$10,350.00", "$3,682.50"],
          ["$100,000", "$14,167.50", "$22,114.00", "$7,946.50"],
          ["$250,000", "$36,667.50", "$66,614.25", "$29,946.75"],
          ["$500,000", "$74,167.50", "$154,114.25", "$79,946.75"],
          ["$1,000,000", "$174,087.50", "$337,180.25", "$163,092.75"],
        ],
        num: [0, 1, 2, 3],
        note: "Federal income tax only, tax year 2026. Net Investment Income Tax not included.",
      },
    },
    {
      p: "The same $30,000 long-term gain costs a single filer nothing with $25,000 of other income, <strong>$2,167.50</strong> with $50,000, <strong>$4,500.00</strong> (a flat 15%) from $75,000 up to $500,000, and <strong>$6,000.00</strong> (20%) at $750,000.",
    },

    { h2: "What the calculator leaves out", id: "limits" },
    {
      ul: [
        "<strong>State tax.</strong> Not included. Check your state's rules.",
        "<strong>Special rates.</strong> Gains on collectibles (coins, art, precious metals) and the taxable part of a gain on qualified small business stock (section 1202) are taxed at up to 28%, and the part of a real estate gain from depreciation (unrecaptured section 1250 gain) at up to 25%. This calculator uses the ordinary long-term rates.",
        "<strong>Home sales.</strong> Gains on your main home can be partly excluded if you qualify; enter only the taxable part of the gain.",
        "<strong>Other gains and losses.</strong> The calculator treats this as your only sale in the year. If you have other gains or losses, net them first.",
        "<strong>Married filing separately</strong> is not offered.",
        "<strong>Qualified dividends</strong> are taxed at the same 0/15/20% rates and also stack on your income, so they push a gain into a higher band. They are not a separate input here.",
      ],
    },
  ],
  sources: CGT_SOURCES,
  faq: [
    {
      q: "What is the capital gains tax rate for 2026?",
      a: "Long-term gains (assets owned more than a year) are taxed at 0%, 15% or 20% depending on taxable income. For a single filer the 0% band runs up to $49,450 of taxable income and the 15% band up to $545,500. Short-term gains are taxed at ordinary income rates of 10% to 37%.",
    },
    {
      q: "How much tax will I pay on a $30,000 stock gain?",
      a: "It depends on your income. A single filer with $60,000 of other income pays $3,667.50 on a $30,000 long-term gain in 2026, or $5,950.00 if the shares were held one year or less.",
    },
    {
      q: "What counts as long-term?",
      a: "Owning the asset for more than one year before you sell it. One year or less is short-term.",
    },
    {
      q: "Can I pay 0% capital gains tax?",
      a: "Yes, if your taxable income including the gain stays within the 0% band: $49,450 for single filers, $98,900 for married couples filing jointly and $66,200 for heads of household in 2026. With the basic standard deduction (under 65 and not blind) that is total income of up to $65,550, $131,100 and $90,350; older or blind filers have a higher limit.",
    },
    {
      q: "What is the Net Investment Income Tax?",
      a: "An extra 3.8% on investment income, including capital gains, when your modified adjusted gross income is over $200,000 (single or head of household) or $250,000 (married filing jointly or qualifying surviving spouse). It applies to the smaller of your investment income and the amount over the threshold.",
    },
    {
      q: "What if I sold at a loss?",
      a: "There is no tax on a loss. A capital loss offsets capital gains first, then up to $3,000 a year of other income; the rest carries forward to later years.",
    },
    {
      q: "Does this include state tax?",
      a: "No. It shows federal tax only. Most states tax capital gains as income, so add your state's tax separately.",
    },
  ],
  related: [
    "financial/paycheck-calculator",
    "financial/stock-average-calculator",
    "financial/investment-calculator",
    "financial/cagr-calculator",
    "financial/401k-calculator",
  ],
};

export default withYears(content);
