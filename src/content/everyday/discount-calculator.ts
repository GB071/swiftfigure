// Written for US/UK/EU readers on 2026-11-30. Every figure comes from
// tools/figures/discount-calculator.mts.
import type { ToolContent } from "@/site/types";
import { DISCOUNT_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: DISCOUNT_SOURCES,
  h1: "Discount Calculator",
  intro: "Find the sale price, how much you save, and the final price after an extra discount and sales tax or VAT.",
  title: "Discount Calculator - Sale Price, Savings and Stacked Discounts",
  description:
    "Free discount calculator. Find the sale price and how much you save, stack an extra percentage off, and add sales tax or VAT to see the final price you pay.",
  keywords:
    "discount calculator, sale price calculator, percent off calculator, how much is 20 percent off, stacked discount calculator, extra 10 percent off, price after discount and tax",
  features:
    "Sale price, total saved and effective discount, optional second discount applied after the first, optional sales tax or VAT, works in dollars, pounds, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter the original price", text: "Type the full price before any discount, or drag the slider." },
    { name: "Enter the discount", text: "Type the percentage off, such as 25 for 25% off." },
    {
      name: "Add an extra discount if there is one",
      text: 'Tick "Add an extra discount" for offers like "an extra 10% off sale prices". It is applied to the already reduced price.',
    },
    { name: "Add sales tax or VAT if needed", text: "Tick the tax box and enter the rate to see the price you will actually pay at the till." },
    { name: "Read the result", text: "The calculator shows the final price, the price before tax, the total saved and the effective discount." },
  ],
  body: [
    { h2: "What this discount calculator tells you", id: "what" },
    {
      lead: "Enter a price and a percentage off, and the calculator shows the sale price and how much you save. With the default inputs, an item marked <strong>$80</strong> at <strong>25% off</strong> costs <strong>$60.00</strong>, a saving of <strong>$20.00</strong>.",
    },
    {
      p: 'It also handles the two things that make shop discounts harder to work out in your head. The first is the "extra" discount: an additional percentage taken off a price that has already been reduced. The second is sales tax or VAT, added after the discount. Turn both on with the default extra 10% and 8% tax, and the same $80 item comes to <strong>$54.00</strong> before tax and <strong>$58.32</strong> at the till, with <strong>$26.00</strong> saved and an effective discount of <strong>32.5%</strong>.',
    },
    {
      p: "The arithmetic is the same in any currency. Use the currency picker to change the symbol; the numbers do not change.",
    },
    {
      takeaways: [
        "Sale price = original price × (1 - discount / 100).",
        "Two discounts multiply rather than add: 20% off and then an extra 10% off is 28% off, not 30%.",
        "50% off followed by another 50% off is 75% off, not free.",
        "For a store discount, sales tax is charged on the discounted price, so the discount also cuts the tax you pay.",
        "Applying tax before or after the discount gives the same final price.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter the original price.</strong> Use the full ticket price, not a price that already has some discount taken off.",
        "<strong>Enter the discount percentage.</strong> 25 means 25% off. Use 0 to see the price with tax only.",
        '<strong>Add the extra discount if the offer has one.</strong> Wording like "take an extra 10% off sale items" or a coupon applied at checkout on top of a sale price is a second, stacked discount.',
        "<strong>Add sales tax or VAT if it is not already in the price.</strong> In the US, shelf prices usually exclude sales tax. In the UK and most of Europe, prices shown to shoppers already include VAT, so leave the tax box off.",
        "<strong>Read the results.</strong> The final price is what you pay; the total saved and effective discount compare the discounted price with the original, before tax.",
      ],
    },

    { h2: "The discount formula", id: "formula" },
    {
      formula: "Sale price = P × (1 - d<sub>1</sub>/100) × (1 - d<sub>2</sub>/100)<br><br>Final price = Sale price × (1 + t/100)",
      where: [
        "P = original price",
        "d<sub>1</sub> = first discount, in percent",
        "d<sub>2</sub> = extra discount, in percent (0 if there is none)",
        "t = sales tax or VAT rate, in percent (0 if there is none)",
      ],
    },
    {
      p: "The total saved is the original price minus the sale price, and the effective discount is that saving as a percentage of the original price. Both are measured before tax, because tax is not part of the discount: it is a separate charge on whatever you end up paying for the item.",
    },
    {
      p: "If you want the single discount that equals two stacked ones, use 1 - (1 - d<sub>1</sub>/100) × (1 - d<sub>2</sub>/100), then multiply by 100. For 20% and 10% that is 1 - 0.8 × 0.9 = 0.28, or 28%.",
    },

    { h2: "Worked example", id: "example" },
    {
      p: "A laptop is listed at $1,200. It is on sale at 15% off, a coupon takes an extra 5% off at checkout, and the local sales tax is 6%.",
    },
    {
      ul: [
        "After the 15% discount: $1,200 × 0.85 = <strong>$1,020.00</strong>",
        "After the extra 5%: $1,020 × 0.95 = <strong>$969.00</strong> (the price before tax)",
        "Sales tax: $969 × 0.06 = <strong>$58.14</strong>",
        "Final price: $969 + $58.14 = <strong>$1,027.14</strong>",
        "Total saved: $1,200 - $969 = <strong>$231.00</strong>, an effective discount of <strong>19.25%</strong>",
      ],
    },
    {
      p: "Notice that the coupon is worth less than 5% of the original price. It takes 5% off $1,020, not off $1,200, so it saves $51 rather than $60. Without the coupon the laptop would cost $1,020 before tax and $1,081.20 after it, so the coupon saves $54.06 at the till once the tax on the $51 is counted too.",
    },

    { h2: "Common discounts on a $100 item", id: "table" },
    {
      p: "Because the percentages are of 100, this table doubles as a quick reference: for any price, move the decimal point to scale it.",
    },
    {
      table: {
        head: ["Discount", "Sale price", "You save"],
        num: [1, 2],
        rows: [
          ["5%", "$95.00", "$5.00"],
          ["10%", "$90.00", "$10.00"],
          ["15%", "$85.00", "$15.00"],
          ["20%", "$80.00", "$20.00"],
          ["25%", "$75.00", "$25.00"],
          ["30%", "$70.00", "$30.00"],
          ["40%", "$60.00", "$40.00"],
          ["50%", "$50.00", "$50.00"],
          ["60%", "$40.00", "$60.00"],
          ["70%", "$30.00", "$70.00"],
        ],
        note: "Original price $100, one discount, no tax.",
      },
    },
    {
      callout:
        "<strong>Quick mental shortcut.</strong> For 10% off, move the decimal point one place left and subtract. For 20%, double the 10% figure; for 5%, halve it. On a $60 item, 10% is $6, so 20% off is $60 - $12 = $48 and 25% off is $60 - $15 = $45.",
    },

    { h2: "Why stacked discounts are smaller than they look", id: "stacked" },
    {
      p: 'Retailers often advertise "an extra 20% off sale prices" or let a coupon combine with a sale. The extra percentage is taken from the already reduced price, so it is worth less than the same percentage of the original. Adding the two percentages together always overstates the saving.',
    },
    {
      table: {
        head: ["First discount", "Extra discount", "Adding them suggests", "Actual total discount"],
        num: [0, 1, 2, 3],
        rows: [
          ["10%", "10%", "20%", "19%"],
          ["20%", "10%", "30%", "28%"],
          ["20%", "20%", "40%", "36%"],
          ["25%", "15%", "40%", "36.25%"],
          ["30%", "20%", "50%", "44%"],
          ["40%", "25%", "65%", "55%"],
          ["50%", "20%", "70%", "60%"],
          ["50%", "50%", "100%", "75%"],
        ],
        note: "Actual total = 1 - (1 - first) × (1 - extra). The order of the two discounts does not change the result.",
      },
    },
    {
      p: "On a $150 coat, 20% off and then an extra 10% off gives $120.00 and then <strong>$108.00</strong>, a saving of $42.00. A single 30% discount would have brought it to <strong>$105.00</strong>. Swapping the order, 10% first and 20% second, still ends at $108.00: multiplication does not care about order.",
    },
    {
      callout:
        '<strong>"50% off, then another 50% off" is not free.</strong> A $60 item at 50% off is $30; another 50% off that is $15. The total discount is 75%. However many times you halve a price, it never reaches zero.',
    },

    { h2: "Discounts with sales tax or VAT", id: "tax" },
    {
      p: "In most of the US, prices on the shelf exclude sales tax, which is added at the register. For a store discount, tax is charged on what you actually pay, so it is calculated on the discounted price. Manufacturer coupons can be different: in New York, for example, sales tax is due on the full price before a manufacturer coupon. A $250 jacket at 30% off costs $175.00 before tax; with 8.25% sales tax the final price is <strong>$189.44</strong>, of which $14.44 is tax.",
    },
    {
      p: "It makes no difference whether the tax or the discount is applied first. $250 plus 8.25% tax, then 30% off, also comes to $189.44, because both steps are multiplications. What does matter is that the tax is not charged on the full price: a discount saves you the tax on the amount taken off as well.",
    },
    {
      p: "In the UK and most of Europe, prices shown to consumers already include VAT, so a 25% discount on a ticket price simply gives 25% off the price you pay. Leave the tax box off in that case. The tax option is useful for business purchases quoted without VAT: a £400 net item at 15% off is £340.00, and adding 20% VAT gives £408.00. At 21% VAT, as in several EU countries, a €120 item with 25% off and an extra 10% off comes to €81.00 before VAT and €98.01 with it.",
    },
    {
      table: {
        head: ["Example", "Original", "Discounts", "Tax", "Before tax", "Final price"],
        num: [1, 4, 5],
        rows: [
          ["Default item", "$80.00", "25% + 10%", "8%", "$54.00", "$58.32"],
          ["Jacket (US)", "$250.00", "30%", "8.25%", "$175.00", "$189.44"],
          ["Laptop (US)", "$1,200.00", "15% + 5%", "6%", "$969.00", "$1,027.14"],
          ["Net B2B item (UK)", "£400.00", "15%", "20% VAT", "£340.00", "£408.00"],
          ["Net B2B item (EU)", "€120.00", "25% + 10%", "21% VAT", "€81.00", "€98.01"],
        ],
        note: "Tax is charged on the price after all discounts.",
      },
    },

    { h2: "Mistakes to avoid", id: "mistakes" },
    {
      ul: [
        "<strong>Adding stacked discounts.</strong> 30% plus an extra 20% is 44% off, not 50%.",
        "<strong>Working out tax on the original price.</strong> For a store discount, tax applies to the reduced price, so it falls when the price does.",
        '<strong>Trusting the "was" price.</strong> A discount is only as real as the original price it is taken from. If an item has rarely sold at its "was" price, the saving is mostly marketing.',
        "<strong>Comparing percent off with money off by feel.</strong> $20 off is better than 15% off on anything under about $133 and worse above it. Run both through the calculator.",
        "<strong>Forgetting shipping and fees.</strong> A bigger discount from a seller that charges more for delivery can still cost you more in total.",
      ],
    },
  ],
  faq: [
    {
      q: "How do I calculate a discount?",
      a: "Multiply the original price by the discount percentage and divide by 100 to get the saving, then subtract it from the price. For 25% off $80, the saving is $20 and the sale price is $60. In one step, multiply the price by 1 minus the discount as a decimal: $80 × 0.75 = $60.",
    },
    {
      q: "Is 20% off and then an extra 10% off the same as 30% off?",
      a: "No. The extra 10% comes off the already reduced price, so the total is 28%. On a $150 item that is $108 rather than the $105 you would pay at a straight 30% off.",
    },
    {
      q: "What is 50% off and then another 50% off?",
      a: "75% off. Half of the price, then half of what remains, leaves a quarter of the original. A $60 item becomes $30 and then $15.",
    },
    {
      q: "Is sales tax charged before or after the discount?",
      a: "For a store discount, sales tax is charged on the price you actually pay, which is the discounted price. A manufacturer coupon often does not reduce the taxable price. Mathematically, applying the tax first and the discount second gives the same final total, because both are multiplications.",
    },
    {
      q: "Should I add VAT in the UK or Europe?",
      a: "Usually not. Prices shown to consumers in the UK and EU already include VAT, so a percentage off the shelf price is a percentage off what you pay. Use the VAT option for business prices quoted without VAT, or for working out the gross price of a net quote.",
    },
    {
      q: "What is the effective discount?",
      a: "The total saving as a percentage of the original price, before tax. With one discount it equals that discount. With two stacked discounts it is smaller than their sum: 25% and an extra 10% give an effective discount of 32.5%.",
    },
    {
      q: "Does the order of two discounts matter?",
      a: "No. Because each discount multiplies the price, 10% then 20% gives the same result as 20% then 10%. On a $150 item both end at $108.",
    },
    {
      q: "How do I work out the original price from a sale price?",
      a: "Divide the sale price by 1 minus the discount as a decimal. A $60 price after 25% off came from $60 / 0.75 = $80. You can check it here by entering $80 and 25%, which gives $60.",
    },
    {
      q: "Can a discount be more than 100%?",
      a: "No. At 100% the price is zero, and the calculator shows a notice if you enter a discount above 100% or below 0%.",
    },
  ],
  related: [
    "business/vat-calculator",
    "math/percentage-calculator",
    "business/profit-margin",
    "everyday/tip-calculator",
    "financial/salary-calculator",
    "business/roi-calculator",
    "financial/loan-calculator",
    "financial/savings-calculator"
  ],
};

export default content;
