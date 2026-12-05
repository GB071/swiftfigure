// Written for US/UK/EU readers on 2026-12-05. Every figure comes from
// tools/figures/rental-yield-calculator.mts. Prices, rents, costs and
// mortgage payments in the examples are labelled as examples; the article
// makes no claim about what yield is good or what markets pay.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  h1: "Rental Yield Calculator",
  intro: "Work out the gross and net rental yield of a buy-to-let or rental property from its price, the rent and your yearly costs.",
  title: "Rental Yield Calculator - Gross and Net Yield on Rental Property",
  description:
    "Free rental yield calculator for landlords. Enter the property price, monthly rent and yearly costs to see gross yield, net yield and cash-on-cash return.",
  keywords:
    "rental yield calculator, buy to let yield calculator, gross yield, net rental yield, rental property calculator, cash on cash return calculator, how to calculate rental yield",
  features:
    "Gross and net rental yield from price, monthly rent and yearly costs; months with no tenant; cash-on-cash return from the cash you put in and your mortgage payment; yearly rent and net income; yields at other rents; works in dollars, pounds, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter the property price", text: "Type the price you paid or would pay, or what the property is worth now." },
    { name: "Enter the rent", text: "Type the rent the tenant pays each month." },
    { name: "Add your yearly costs", text: "Add up insurance, repairs, letting or management fees, service charge and property tax for a year." },
    { name: "Read the yields", text: "See the gross yield, the net yield, the yearly rent and your net income. Open More options for empty months and cash-on-cash return." },
  ],
  body: [
    { h2: "What this rental yield calculator shows", id: "what" },
    {
      lead: "Rental yield is the rent a property earns in a year as a percentage of its price. A property bought for <strong>250,000</strong> and let at <strong>1,250</strong> a month brings in <strong>15,000</strong> a year, a gross yield of <strong>6.00%</strong>. Take off <strong>3,000</strong> a year in costs and the net yield is <strong>4.80%</strong>.",
    },
    {
      p: "Yield lets you compare properties of different prices on one scale, and compare a property with other places your money could go. The calculator shows the gross yield, the net yield after costs, the yearly rent and your yearly net income. Under More options you can allow for months with no tenant and, if you have a mortgage, see the cash-on-cash return on the money you put in.",
    },
    {
      callout: "The numbers the calculator opens with are examples. Enter your own price, rent and costs. Leave yearly costs at 0 and only the gross yield means anything, because the net yield will simply match it.",
    },
    {
      takeaways: [
        "Gross yield = yearly rent / price × 100.",
        "Net yield = (yearly rent - yearly costs) / price × 100.",
        "Cash-on-cash return = (net income - mortgage payments) / cash you put in × 100.",
        "Net yield is always lower than gross yield once you enter any costs or empty months.",
        "Yield ignores tax, changes in the property's value and changes in interest rates.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter the property price.</strong> Use the price you paid for a property you own, the asking price for one you are looking at, or its current value if you want the yield on what it is worth today.",
        "<strong>Enter the monthly rent.</strong> Use the rent the tenant pays, before any letting agent or management fee (put fees in yearly costs).",
        "<strong>Add your yearly costs.</strong> Add up a year of insurance, repairs and maintenance, letting or management fees, service charge or HOA fees, ground rent and property tax.",
        "<strong>Open More options if you need them.</strong> Enter months with no tenant, the cash you put in (deposit plus buying costs) and your monthly mortgage payment to see your cash-on-cash return.",
      ],
    },

    { h2: "The rental yield formulas", id: "formula" },
    {
      formula:
        "Gross yield = (R × 12) / P × 100<br><br>Net yield = (R × (12 - E) - C) / P × 100<br><br>Cash-on-cash = (R × (12 - E) - C - M × 12) / I × 100",
      where: [
        "R = monthly rent",
        "P = property price or value",
        "E = months empty each year",
        "C = yearly costs",
        "M = monthly mortgage payment",
        "I = cash you put in (deposit plus buying costs)",
      ],
    },
    {
      p: "In the default example, 1,250 × 12 = 15,000 a year, and 15,000 / 250,000 = <strong>6.00%</strong> gross. Net income is 15,000 - 3,000 = 12,000, and 12,000 / 250,000 = <strong>4.80%</strong> net. The gross yield is always worked out on a full twelve months of rent; empty months only lower the net figures. With one empty month the same property collects 13,750, net income falls to 10,750 and the net yield to <strong>4.30%</strong>, while the gross yield stays at 6.00%.",
    },

    { h2: "Gross yield vs net yield", id: "gross-vs-net" },
    {
      p: "<strong>Gross yield</strong> uses the rent alone. It is quick to work out from a listing, which is why it is the figure most often quoted, but it says nothing about what the property costs to run.",
    },
    {
      p: "<strong>Net yield</strong> takes off the costs of owning and letting the property. It is closer to what you actually earn, and it is the better figure for comparing two properties: a flat with a high service charge can have a higher gross yield and a lower net yield than a house with none. In the default example, the gap between 6.00% gross and 4.80% net is the 3,000 of yearly costs.",
    },

    { h2: "What costs to include", id: "costs" },
    {
      ul: [
        "<strong>Letting or management fees:</strong> what an agent charges to find tenants or manage the property, often a share of the rent.",
        "<strong>Insurance:</strong> landlord buildings and contents insurance, or a landlord policy in the US.",
        "<strong>Repairs and maintenance:</strong> boiler and appliance repairs, decorating between tenants, gardening.",
        "<strong>Service charge, ground rent or HOA fees:</strong> common for flats and apartments.",
        "<strong>Property tax:</strong> property taxes in the US; in the UK, council tax only for the months you pay it, such as when the property is empty.",
        "<strong>Safety checks and certificates:</strong> gas, electrical and other checks your local rules require.",
        "<strong>Utilities and bills you pay:</strong> only if the rent includes them.",
      ],
    },
    {
      p: "Leave out mortgage payments: they go in their own box under More options, because yield measures the property, not how you paid for it. Leave out income tax as well; the calculator works before tax.",
    },

    { h2: "Gross yield at different rents", id: "table" },
    {
      p: "Gross and net yield on an example property priced at 250,000 (pounds, dollars or euros alike), with 3,000 a year in costs and no empty months.",
    },
    {
      table: {
        head: ["Monthly rent", "Yearly rent", "Gross yield", "Net yield"],
        rows: [
          ["800", "9,600", "3.84%", "2.64%"],
          ["1,000", "12,000", "4.80%", "3.60%"],
          ["1,200", "14,400", "5.76%", "4.56%"],
          ["1,400", "16,800", "6.72%", "5.52%"],
          ["1,600", "19,200", "7.68%", "6.48%"],
          ["1,800", "21,600", "8.64%", "7.44%"],
          ["2,000", "24,000", "9.60%", "8.40%"],
        ],
        num: [0, 1, 2, 3],
        note: "Each extra 200 a month of rent adds 0.96 percentage points to the yield at this price. The rent needed for a given gross yield is price × yield / 12: 1,041.67 a month for 5% and 1,666.67 for 8% at 250,000.",
      },
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "A UK buy-to-let flat" },
    {
      p: "A flat costs £220,000 and lets for £1,100 a month, so the yearly rent is £13,200 and the gross yield <strong>6.00%</strong>. The landlord allows £3,600 a year for agent fees, service charge, insurance and repairs, and one empty month between tenants, which loses £1,100 of rent. Net income is £8,500 and the net yield <strong>3.86%</strong>.",
    },
    {
      p: "The flat was bought with £62,000 of the landlord's own cash (deposit plus buying costs) and a mortgage costing £650 a month, £7,800 a year. That leaves £700 a year after the mortgage, a cash-on-cash return of <strong>1.13%</strong>. All the figures are examples.",
    },
    { h3: "A US single-family rental" },
    {
      p: "A house costs $300,000 and rents for $2,200 a month: $26,400 a year, a gross yield of <strong>8.80%</strong>. Property tax, insurance, maintenance and a property manager come to $7,800 a year, and the investor allows half a month empty, $1,100 of rent. Net income is $17,500, a net yield of <strong>5.83%</strong>. With $70,000 put in and a $1,300 monthly mortgage payment, $1,900 a year is left after the mortgage, a cash-on-cash return of <strong>2.71%</strong>.",
    },
    { h3: "A European apartment bought outright" },
    {
      p: "An apartment costs €180,000 and lets for €850 a month, €10,200 a year: a gross yield of <strong>5.67%</strong>. With €2,400 a year of costs, net income is €7,800 and the net yield <strong>4.33%</strong>. Bought with cash and no mortgage, the cash-on-cash return equals the net yield: €7,800 on €180,000 is also 4.33%.",
    },

    { h2: "Cash-on-cash return", id: "cash-on-cash" },
    {
      p: "Yield measures the property against its price. If you borrowed to buy it, you may care more about the return on your own money. Cash-on-cash return divides what is left after the mortgage payments by the cash you put in: the deposit plus buying costs such as stamp duty or transfer tax, legal and survey fees and any work done before the first tenant.",
    },
    {
      p: "The calculator takes off the whole monthly mortgage payment. On a repayment (amortizing) mortgage, part of each payment pays down the loan, so the money is not lost, but it is not cash in your pocket either. On an interest-only mortgage the payment is all interest. Cash-on-cash return can be negative when the mortgage costs more than the property earns after costs.",
    },

    { h2: "What rental yield leaves out", id: "limits" },
    {
      ul: [
        "<strong>Tax.</strong> The calculator works before income tax and any tax on selling. How rental income is taxed, and which costs and interest you can deduct, depends on where you live and how you own the property.",
        "<strong>Changes in value.</strong> Yield counts rent only. Any rise or fall in the property's value is a separate gain or loss.",
        "<strong>Interest-rate changes.</strong> A variable or tracker mortgage, or a fixed rate that ends, can change your payment and your cash-on-cash return.",
        "<strong>Rent changes and one-off costs.</strong> The calculator takes one year at today's rent and costs. A new roof or a long empty spell in a particular year is not spread out unless you build it into your yearly figures.",
      ],
    },
    {
      p: "Use yield to compare properties and to sanity-check an asking price, alongside a full cash-flow plan and advice from an accountant or adviser where you need it.",
    },
  ],
  faq: [
    {
      q: "How do I calculate rental yield?",
      a: "Multiply the monthly rent by 12 and divide by the property price, then multiply by 100. A property at 250,000 let for 1,250 a month earns 15,000 a year, a gross yield of 6.00%.",
    },
    {
      q: "What is the difference between gross and net rental yield?",
      a: "Gross yield uses the rent alone. Net yield takes off the yearly costs of owning and letting the property first. With 3,000 of costs, the 6.00% gross yield above becomes 4.80% net.",
    },
    {
      q: "Should I include mortgage payments in net yield?",
      a: "No. Net yield measures the property itself, whatever way you paid for it. Enter your mortgage payment under More options instead to see the cash-on-cash return on the money you put in.",
    },
    {
      q: "What is cash-on-cash return?",
      a: "The money left each year after costs and mortgage payments, as a percentage of the cash you put in (deposit plus buying costs). In the UK example, £700 a year on £62,000 is 1.13%.",
    },
    {
      q: "Should I use the price I paid or the value now?",
      a: "Use the price you paid to see the yield on your purchase, or today's value to see what the property earns on the money tied up in it now. For a property you are thinking of buying, use the asking price plus buying costs if you want a stricter figure.",
    },
    {
      q: "How do empty months change the yield?",
      a: "They lower the net yield but not the gross yield, which is quoted on a full year's rent. One empty month on the default example cuts the net yield from 4.80% to 4.30%.",
    },
    {
      q: "Does the calculator include tax?",
      a: "No. All figures are before income tax and do not include any rise or fall in the property's value. Tax rules on rental income differ by country, so check them separately.",
    },
  ],
  related: [
    "financial/mortgage-calculator",
    "financial/stamp-duty-calculator",
    "business/roi-calculator",
    "financial/investment-calculator",
    "financial/compound-interest-calculator",
  ],
};

export default content;
