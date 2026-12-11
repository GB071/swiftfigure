// Written for US/UK/EU readers on 2026-11-30. Every figure comes from
// tools/figures/vat-calculator.mts. UK rates (20%, 5%, 0%) checked against
// https://www.gov.uk/vat-rates on 2026-11-30.
import type { ToolContent } from "@/site/types";
import { VAT_SOURCES } from "@/formulas/vat";

const content: ToolContent = {
  h1: "VAT Calculator",
  intro: "Add VAT to a net price or take VAT out of a gross price, at UK rates or any rate you enter.",
  title: "VAT Calculator - Add or Remove VAT at Any Rate",
  description:
    "Free VAT calculator. Add VAT to a net price or remove it from a gross price at the UK 20%, 5% or 0% rate or any custom rate.",
  keywords:
    "vat calculator, add vat, remove vat, reverse vat calculator, calculate vat, 20 percent vat, vat inclusive, vat exclusive, net to gross, gross to net",
  features:
    "Add VAT or remove VAT, UK 20%, 5% and 0% presets, any custom rate, net, VAT amount and gross price, works in pounds, euros, dollars and other currencies",
  appCategory: "BusinessApplication",
  howto: [
    { name: "Choose add or remove", text: 'Pick "Add VAT" if your price excludes VAT, or "Remove VAT" if it already includes it.' },
    { name: "Enter the price", text: "Type the net price (to add VAT) or the gross price (to remove it)." },
    { name: "Set the VAT rate", text: "Tap a UK rate or type any rate, such as your country's standard rate." },
    { name: "Read the result", text: "The calculator shows the net price, the VAT amount and the gross price." },
  ],
  body: [
    { h2: "What this VAT calculator does", id: "what" },
    {
      lead: "VAT (value added tax) is a percentage added on top of a net price. With the default inputs, adding <strong>20% VAT</strong> to <strong>$100</strong> gives a gross price of <strong>$120.00</strong>, of which <strong>$20.00</strong> is VAT. Switch to Remove VAT and enter $120 to go the other way: the net price is $100.00.",
    },
    {
      p: "The calculator works in both directions at any rate. Buttons fill in the three UK rates; for any other country, type its rate. The arithmetic is the same in every currency, so the currency picker only changes the symbol.",
    },
    {
      takeaways: [
        "Adding VAT: gross = net × (1 + rate/100). At 20%, multiply by 1.2.",
        "Removing VAT: net = gross / (1 + rate/100). At 20%, divide by 1.2.",
        "Removing 20% VAT is not the same as taking 20% off. £120 × 0.8 = £96, not the correct £100.",
        "At 20%, the VAT inside a gross price is exactly one sixth of it.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Pick the direction.</strong> Add VAT when you have a price without VAT, such as a supplier quote or the price you want to charge before tax. Remove VAT when you have a price that already includes it, such as a till receipt or a shelf price.",
        "<strong>Enter the price.</strong> The label changes to show whether the calculator expects a net or a gross amount.",
        "<strong>Set the rate.</strong> Tap 20%, 5% or 0% for the UK, or type a rate. For an EU country, use that country's current rate; rates differ between member states and change from time to time, so check the national tax authority or the European Commission's VAT rates pages.",
        "<strong>Read the three figures.</strong> Net is the price before VAT, VAT is the tax itself and gross is what the customer pays.",
      ],
    },

    { h2: "VAT formulas", id: "formula" },
    {
      formula: "Add VAT: VAT = net × r/100, gross = net × (1 + r/100)<br><br>Remove VAT: net = gross / (1 + r/100), VAT = gross - net",
      where: ["net = price excluding VAT", "gross = price including VAT", "r = VAT rate, in percent"],
    },
    {
      p: "A useful shortcut for removing VAT: the VAT share of a gross price is r / (100 + r). At 20% that is 20/120, exactly one sixth. At the UK reduced rate of 5% it is 5/105, or one twenty-first. At a 25% rate it is 25/125, one fifth.",
    },

    { h2: "The most common VAT mistake", id: "mistake" },
    {
      p: "To remove 20% VAT, divide by 1.2. Do not multiply by 0.8. The 20% was worked out on the net price, so it is not 20% of the gross price, and taking 20% off the gross removes too much.",
    },
    {
      p: "Take a gross price of £120. Dividing by 1.2 gives the correct net price of <strong>£100.00</strong>. Multiplying by 0.8 gives <strong>£96.00</strong>, which is £4.00 too low. You can see it is wrong by adding the VAT back: £96 plus 20% is £115.20, not the £120 you started with.",
    },
    {
      table: {
        head: ["Gross price", "VAT rate", "Correct net (divide)", "Wrong net (subtract %)", "Error"],
        num: [0, 1, 2, 3, 4],
        rows: [
          ["£120.00", "20%", "£100.00", "£96.00", "£4.00"],
          ["£240.00", "20%", "£200.00", "£192.00", "£8.00"],
          ["£1,000.00", "20%", "£833.33", "£800.00", "£33.33"],
          ["£105.00", "5%", "£100.00", "£99.75", "£0.25"],
          ["€121.00", "21%", "€100.00", "€95.59", "€4.41"],
        ],
        note: "Correct net = gross / (1 + rate). Wrong net = gross × (1 - rate). The error grows with the rate.",
      },
    },

    { h2: "Worked example", id: "example" },
    {
      p: "A UK freelancer registered for VAT sends an invoice for £2,450 of work. VAT at 20% is <strong>£490.00</strong>, so the invoice total is <strong>£2,940.00</strong>. The £490 is collected for HMRC and is not part of the freelancer's income.",
    },
    {
      p: "The same freelancer buys a printer for £89.99 including VAT and wants to know how much VAT is on the receipt. Dividing by 1.2 gives a net price of <strong>£74.99</strong> and VAT of <strong>£15.00</strong>. The one-sixth shortcut agrees: £89.99 / 6 = £15.00.",
    },
    {
      p: "In the EU the steps are identical; only the rate changes. A €250 net price at a 21% rate becomes €302.50 gross with €52.50 VAT, and removing 21% from €302.50 takes you back to €250.00.",
    },

    { h2: "Adding and removing 20% VAT", id: "tables" },
    {
      table: {
        head: ["Net price", "VAT at 20%", "Gross price"],
        num: [0, 1, 2],
        rows: [
          ["£10.00", "£2.00", "£12.00"],
          ["£25.00", "£5.00", "£30.00"],
          ["£50.00", "£10.00", "£60.00"],
          ["£100.00", "£20.00", "£120.00"],
          ["£250.00", "£50.00", "£300.00"],
          ["£500.00", "£100.00", "£600.00"],
          ["£1,000.00", "£200.00", "£1,200.00"],
          ["£5,000.00", "£1,000.00", "£6,000.00"],
        ],
        note: "Adding VAT: gross = net × 1.2.",
      },
    },
    {
      table: {
        head: ["Gross price", "Net price", "VAT included"],
        num: [0, 1, 2],
        rows: [
          ["£10.00", "£8.33", "£1.67"],
          ["£25.00", "£20.83", "£4.17"],
          ["£50.00", "£41.67", "£8.33"],
          ["£100.00", "£83.33", "£16.67"],
          ["£250.00", "£208.33", "£41.67"],
          ["£500.00", "£416.67", "£83.33"],
          ["£1,000.00", "£833.33", "£166.67"],
          ["£5,000.00", "£4,166.67", "£833.33"],
        ],
        note: "Removing VAT: net = gross / 1.2. Figures rounded to the penny.",
      },
    },

    { h2: "UK VAT rates", id: "uk-rates" },
    {
      p: "The UK has three VAT rates, listed on GOV.UK. The standard rate of 20% applies to most goods and services and has been in place since 4 January 2011. The reduced rate of 5% covers items such as home energy and children's car seats. The zero rate of 0% covers items such as most food and children's clothes. Zero-rated goods are still VAT-taxable at 0%, which is different from goods that are exempt from VAT altogether.",
    },
    {
      callout:
        "Which rate applies to a particular product is set by HMRC's rules, and some items have their own conditions. Check GOV.UK's guidance on rates of VAT on different goods and services before you invoice.",
    },

    { h2: "VAT in other countries", id: "other-countries" },
    {
      p: "Every EU member state sets its own VAT rates within limits set by EU law, which requires a standard rate of at least 15%. Rates differ between countries and several have changed in recent years, so this calculator does not include a built-in list that could go out of date. Type your country's current rate; you can confirm it with the national tax authority or the European Commission's VAT rates pages.",
    },
    {
      p: "The United States has no VAT. Most states charge a sales tax instead, added at the till on the shelf price. The arithmetic is the same, so you can use this calculator for US sales tax too: an 8% tax on a $1,200 quote adds $96.00, for a total of $1,296.00.",
    },
  ],
  sources: VAT_SOURCES,
  faq: [
    {
      q: "How do I add 20% VAT to a price?",
      a: "Multiply the net price by 1.2. £100 becomes £120, of which £20 is VAT. For any rate, multiply by 1 plus the rate as a decimal.",
    },
    {
      q: "How do I remove 20% VAT from a price?",
      a: "Divide the gross price by 1.2. £120 / 1.2 = £100, so the VAT was £20. Do not multiply by 0.8: that gives £96, which is wrong.",
    },
    {
      q: "Why is removing VAT not the same as taking 20% off?",
      a: "VAT is 20% of the net price, not of the gross price. Once VAT is added, it is a smaller share of the total: one sixth at 20%. Taking 20% off the gross price removes more than the VAT that was added.",
    },
    {
      q: "How much of a VAT-inclusive price is VAT?",
      a: "The rate divided by 100 plus the rate. At 20% that is 20/120, one sixth. At 5% it is 5/105, one twenty-first. A £89.99 receipt at 20% includes £15.00 of VAT.",
    },
    {
      q: "What are the UK VAT rates?",
      a: "Standard 20%, reduced 5% and zero 0%, according to GOV.UK. The standard rate applies to most goods and services. Use the buttons under the rate field to fill them in.",
    },
    {
      q: "Can I use this for EU VAT?",
      a: "Yes. Type the rate for the country you need. EU rates vary by country and change from time to time, so check the current rate with the national tax authority or the European Commission before relying on it.",
    },
    {
      q: "Can I use it for US sales tax?",
      a: "Yes. Sales tax is added to a price in the same way, so enter the sales tax rate and use Add VAT. To find the price before tax from a total, use Remove VAT.",
    },
    {
      q: "Does the calculator round VAT?",
      a: "It shows results to two decimal places. Invoicing software may round VAT per line or per invoice, which can make a penny or a cent of difference on totals.",
    },
  ],
  related: [
    "everyday/discount-calculator",
    "business/profit-margin",
    "math/percentage-calculator",
    "business/freelance-rate",
    "financial/salary-calculator",
  ],
};

export default content;
