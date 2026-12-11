// Written for US/UK/EU readers on 2026-12-10. Every figure comes from
// tools/figures/break-even-calculator.mts. All costs and prices in the
// examples are made-up examples, not typical or average figures.
import type { ToolContent } from "@/site/types";
import { BREAK_EVEN_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: BREAK_EVEN_SOURCES,
  h1: "Break-Even Calculator",
  intro: "Find how many units you need to sell each month to cover your costs, and how much more for the profit you want.",
  title: "Break-Even Calculator - Units and Sales to Cover Costs",
  description:
    "Free break-even calculator. Enter fixed costs, price and cost per unit to see how many units and how much in sales you need each month to cover costs.",
  keywords:
    "break even calculator, break even point calculator, break even analysis, how many units to break even, contribution margin calculator, break even sales, margin of safety calculator, target profit calculator",
  features:
    "Break-even units rounded up and exact; break-even sales; contribution margin per unit and ratio; units and sales for a target profit; profit or loss and margin of safety at expected sales; chart of costs and sales; profit table at different volumes; works in dollars, pounds, euros and other currencies",
  appCategory: "BusinessApplication",
  howto: [
    { name: "Enter your fixed costs", text: "Type the costs you pay each month whatever you sell: rent, wages, insurance, software, loan payments." },
    { name: "Enter the price per unit", text: "Type what a customer pays for one item, order or job." },
    { name: "Enter the cost per unit", text: "Type what each sale costs you: materials, packaging, shipping and payment fees." },
    { name: "Read the break-even point", text: "See the units and sales you need each month, then open More options for a target profit or your expected sales." },
  ],
  body: [
    { h2: "What this break-even calculator shows", id: "what" },
    {
      lead: "The break-even point is the number of sales at which money in equals money out: no profit, no loss. With fixed costs of <strong>$3,000</strong> a month, a price of <strong>$25</strong> and a cost of <strong>$11</strong> for each unit, every sale leaves <strong>$14</strong> toward the fixed costs, so you need <strong>215 units</strong> a month (214.29 exactly) and <strong>$5,357.14</strong> in sales to break even.",
    },
    {
      p: "Every sale beyond that point is profit; every sale short of it is a loss. The calculator also shows the contribution margin (what each sale leaves after its own costs), how many units you need for a profit you choose, and, if you enter the sales you expect, your profit and how far sales could fall before you make a loss.",
    },
    {
      takeaways: [
        "Break-even units = fixed costs / (price - cost per unit).",
        "Price - cost per unit is the contribution margin: what each sale adds toward fixed costs and profit.",
        "Break-even sales = fixed costs / contribution margin ratio.",
        "If the price does not cover the cost per unit, you never break even, however much you sell.",
        "Units are rounded up: you cannot sell 214.29 items, so 215 is the first whole number that covers costs.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Fixed costs per month.</strong> Costs that stay the same whether you sell nothing or a lot: rent, salaries, insurance, subscriptions, equipment leases and loan payments (strictly only the interest is a cost, but the whole payment matters for cash). Use a monthly figure; divide yearly bills by 12.",
        "<strong>Price per unit.</strong> What the customer pays for one unit. A unit can be a product, a cup, an order, a booking or an hour of work. Leave out sales tax or VAT you pass on to the government.",
        "<strong>Cost per unit.</strong> Costs that rise with each sale: materials, stock, packaging, postage, card and marketplace fees, sales commission.",
        "<strong>More options.</strong> Enter the profit you want each month to see the units needed for it, or the units you expect to sell to see your profit or loss and margin of safety.",
        "<strong>Read the results.</strong> Below them, a chart shows costs and sales at different volumes, and the table lists the profit or loss at each one.",
      ],
    },

    { h2: "The break-even formula", id: "formula" },
    {
      formula:
        "Contribution margin = P - V<br><br>Break-even units = F / (P - V)<br><br>Break-even sales = F / ((P - V) / P)",
      where: ["F = fixed costs per month", "P = price per unit", "V = variable cost per unit"],
    },
    {
      p: "In the default example the contribution margin is $25 - $11 = <strong>$14</strong>, and $3,000 / $14 = <strong>214.29</strong> units, rounded up to <strong>215</strong>. The contribution margin ratio is $14 / $25 = <strong>56%</strong>, so break-even sales are $3,000 / 0.56 = <strong>$5,357.14</strong>.",
    },
    {
      p: "For a target profit, add it to the fixed costs: units needed = (F + target profit) / (P - V). For your expected sales, profit = units × (P - V) - F, and the margin of safety is expected units minus break-even units.",
    },

    { h2: "Contribution margin explained", id: "contribution-margin" },
    {
      p: "The contribution margin is the part of each sale left after paying for that sale. It first pays off the month's fixed costs; once those are covered, it is all profit. A $25 item that costs $11 to make and send contributes $14.",
    },
    {
      p: "The <strong>contribution margin ratio</strong> is the same thing as a share of the price: $14 out of $25 is 56%. It tells you how much of each dollar, pound or euro of sales is left to cover fixed costs. It is useful when you sell many different items and think in sales rather than units: divide your fixed costs by the ratio to get the sales you need.",
    },
    {
      callout:
        "If the price is equal to or lower than the cost per unit, the contribution margin is zero or negative. Each sale adds nothing, or makes the loss bigger, so there is no break-even point. The calculator shows a warning instead of a result. Raise the price or cut the cost per unit first.",
      warn: true,
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "A coffee cart (US)" },
    {
      p: "A coffee cart pays an example <strong>$2,400</strong> a month for its pitch, permit, insurance and equipment. A coffee sells for $4.50 and the cup, coffee, milk and card fee cost $1.30, so each coffee contributes <strong>$3.20</strong> (a 71.11% margin ratio). Break-even is $2,400 / $3.20 = <strong>750 coffees</strong> a month, or <strong>$3,375.00</strong> in sales: 25 coffees a day over 30 days.",
    },
    {
      p: "To pay the owner <strong>$3,000</strong> a month on top, the cart needs ($2,400 + $3,000) / $3.20 = 1,687.5, so <strong>1,688 coffees</strong> and <strong>$7,593.75</strong> in sales, about 56.25 a day over 30 days. Price matters: at $5.00 a coffee break-even falls to <strong>649</strong> a month; at $4.00 it rises to <strong>889</strong>.",
    },
    {
      table: {
        head: ["Coffees per month", "Sales", "Total costs", "Profit or loss"],
        rows: [
          ["0", "$0.00", "$2,400.00", "-$2,400.00"],
          ["200", "$900.00", "$2,660.00", "-$1,760.00"],
          ["400", "$1,800.00", "$2,920.00", "-$1,120.00"],
          ["600", "$2,700.00", "$3,180.00", "-$480.00"],
          ["800", "$3,600.00", "$3,440.00", "$160.00"],
          ["1,000", "$4,500.00", "$3,700.00", "$800.00"],
          ["1,200", "$5,400.00", "$3,960.00", "$1,440.00"],
          ["1,400", "$6,300.00", "$4,220.00", "$2,080.00"],
          ["1,600", "$7,200.00", "$4,480.00", "$2,720.00"],
          ["1,800", "$8,100.00", "$4,740.00", "$3,360.00"],
          ["2,000", "$9,000.00", "$5,000.00", "$4,000.00"],
        ],
        num: [0, 1, 2, 3],
        note: "Example coffee cart: $2,400 fixed costs a month, $4.50 price, $1.30 cost per coffee. Break-even is 750 coffees.",
      },
    },
    { h3: "An online shop (UK)" },
    {
      p: "An online shop pays an example <strong>£1,800</strong> a month for its platform, software and advertising. An order averages £35, and the product, packaging, postage and payment fees cost £14, leaving <strong>£21</strong> per order (a 60% ratio). Break-even is 85.71 orders, so <strong>86 orders</strong> a month, and <strong>£3,000.00</strong> in sales.",
    },
    {
      p: "If the shop expects <strong>120 orders</strong> a month, it makes a profit of <strong>£720.00</strong>, and its margin of safety is 34.29 orders, or <strong>28.6%</strong>: sales could fall by that share before it makes a loss. At 70 orders it would lose <strong>£330.00</strong>.",
    },
    { h3: "A furniture workshop (Europe)" },
    {
      p: "A small workshop has example fixed costs of <strong>€6,500</strong> a month for rent, wages and machine leases. It sells a piece for €180 that costs €95 in timber, hardware and finish, so each piece contributes <strong>€85</strong> (a 47.22% ratio). Break-even is 76.47 pieces, so <strong>77 pieces</strong> a month and <strong>€13,764.71</strong> in sales.",
    },
    {
      p: "For a profit of <strong>€2,000</strong> a month it needs (€6,500 + €2,000) / €85 = exactly <strong>100 pieces</strong>, or €18,000.00 in sales. If the rent rises by €500, break-even moves up to <strong>83 pieces</strong>.",
    },

    { h2: "Ways to lower your break-even point", id: "lower" },
    {
      ul: [
        "<strong>Raise the price.</strong> Every extra unit of price goes straight into the contribution margin. Check that customers will still buy.",
        "<strong>Cut the cost per unit.</strong> Cheaper materials, bulk buying, lighter packaging or lower payment fees all widen the margin.",
        "<strong>Cut fixed costs.</strong> A cheaper lease or fewer subscriptions lowers the number of sales needed before any profit.",
        "<strong>Sell more of the items with the best margin.</strong> If you sell several products, the mix matters: the ones with the highest contribution margin pay off fixed costs fastest.",
      ],
    },

    { h2: "Limits of a break-even calculation", id: "limits" },
    {
      p: "A break-even point is a planning estimate. It assumes one price, one cost per unit and fixed costs that stay fixed. In practice, discounts lower the average price, suppliers may charge less for larger orders, and growing sales may need more staff or space. If you sell many products, use average figures, or the contribution margin ratio with your total sales. Taxes on profit are not included.",
    },
  ],
  faq: [
    {
      q: "How do I calculate the break-even point?",
      a: "Divide your fixed costs by the contribution margin per unit, which is the price minus the cost per unit. With $3,000 of fixed costs, a $25 price and an $11 cost, it is $3,000 / $14 = 214.29, so 215 units.",
    },
    {
      q: "What is the difference between fixed and variable costs?",
      a: "Fixed costs stay the same each month whatever you sell, such as rent, salaries and insurance. Variable costs rise with each sale, such as materials, packaging, postage and card fees.",
    },
    {
      q: "What is contribution margin?",
      a: "The price of a unit minus the variable cost of that unit. It is what each sale contributes toward fixed costs and, once they are covered, profit. As a share of the price it is the contribution margin ratio.",
    },
    {
      q: "How do I find break-even in sales rather than units?",
      a: "Divide fixed costs by the contribution margin ratio. In the default example that is $3,000 / 56% = $5,357.14. This works even if you sell many items at different prices, as long as the ratio is an average across them.",
    },
    {
      q: "Why does the calculator round the units up?",
      a: "You cannot sell part of a unit. At 214 units you are still a little short of covering costs, so 215 is the first whole number that breaks even. The exact figure is shown too.",
    },
    {
      q: "What if my price is lower than my cost per unit?",
      a: "Then each sale loses money and you never break even, however much you sell. The calculator shows a warning instead of a result. Raise the price or lower the cost per unit.",
    },
    {
      q: "What is the margin of safety?",
      a: "How far your expected sales are above the break-even point, in units and as a percentage of expected sales. An online shop expecting 120 orders with a break-even of 85.71 has a margin of safety of 34.29 orders, or 28.6%.",
    },
    {
      q: "How is break-even different from profit margin?",
      a: "Profit margin is the share of the price you keep on a sale. Break-even uses the contribution margin instead (the price minus the variable cost of each sale), together with your fixed costs, to tell you how many sales you need before the business makes any profit at all.",
    },
  ],
  related: [
    "business/profit-margin",
    "business/roi-calculator",
    "business/freelance-rate",
    "everyday/discount-calculator",
    "business/vat-calculator",
  ],
};

export default content;
