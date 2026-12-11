// Written for US/UK/EU readers on 2026-12-10. Every figure comes from
// tools/figures/solar-payback-calculator.mts. System costs, electricity and
// export prices and sun hours in the examples are labelled as examples, not
// market figures. Incentive status (IRS, GOV.UK) was checked on 2026-12-10;
// the sources are in src/formulas/solar.ts.
import type { ToolContent } from "@/site/types";
import { SOLAR_SOURCES } from "@/formulas/solar";

const content: ToolContent = {
  h1: "Solar Panel Payback Calculator",
  intro: "Find out how many years home solar panels take to pay for themselves, and what they could save you over 25 years.",
  title: "Solar Panel Payback Calculator - Savings and Break-Even Year",
  description:
    "Free solar panel payback calculator. Enter the system cost, size and your electricity price to see the payback year, yearly savings and 25-year return.",
  keywords:
    "solar panel payback calculator, solar payback period, solar panel savings calculator, are solar panels worth it, solar battery payback, solar roi calculator, solar panel calculator uk",
  features:
    "Payback time and break-even year; first-year saving; savings and gain over 25 years; simple return; generation estimate from system size and sun hours or your own kWh figure; share used at home and export price; yearly electricity price rise and panel output loss; optional battery; grants and credits; year-by-year table and chart; works in dollars, pounds, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter the system cost", text: "Type the installed price from your quote, including fitting and the inverter." },
    { name: "Enter how much power it makes", text: "Give the system size in kW and your area's peak sun hours, or switch tabs and type the yearly kWh from your quote." },
    { name: "Enter your electricity price", text: "Use the price per kWh on your bill." },
    { name: "Adjust the details", text: "Under More options, set the share used at home, the export price, price rises, panel output loss, a battery and any grants." },
    { name: "Read the payback", text: "See the payback time, the year you break even, the 25-year savings and a year-by-year table and chart." },
  ],
  body: [
    { h2: "What this solar payback calculator shows", id: "what" },
    {
      lead: "Solar panels cost money up front and pay it back through lower electricity bills. In the default example, a <strong>6 kW</strong> system costing <strong>$12,000</strong> makes about <strong>7,008 kWh</strong> a year, saves <strong>$1,156.32</strong> in its first year and pays for itself in <strong>9.6 years</strong>. Over 25 years it saves <strong>$36,467.34</strong>, a gain of <strong>$24,467.34</strong> after paying for the system.",
    },
    {
      p: "The calculator works year by year. Each year the panels make a little less power, the price you would have paid for grid electricity changes, and the savings add up until they reach what the system cost. The chart shows that point: the year the bars rise above the cost line is the year you break even.",
    },
    {
      callout: "The starting figures are examples, not prices for your area. Use the cost on your installer's quote, the price per kWh on your electricity bill and the sun hours for where you live.",
    },
    {
      takeaways: [
        "Payback = the cost of the system divided by what it saves, year after year.",
        "Power you use at home saves the full price you pay per kWh; power you export earns the usually lower export price.",
        "Using more of your own solar power is the biggest lever on payback.",
        "A battery raises the share used at home but adds to the cost.",
        "Grants, rebates and tax credits differ by country and change. Enter any you qualify for.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter the system cost.</strong> Use the full installed price on your quote, after any discount but before grants (grants go under More options).",
        "<strong>Tell it how much power the system makes.</strong> Leave Estimate my generation selected and enter the system size in kW and your area's average peak sun hours a day. If your quote gives a yearly generation in kWh, choose I know my kWh a year and type it in; that figure is usually better than the estimate.",
        "<strong>Enter your electricity price.</strong> The price per kWh on your bill, not including the fixed daily or monthly charge, which solar does not reduce.",
        "<strong>Open More options if you need to.</strong> Set the share of the power you expect to use at home, the export price you would be paid, a yearly price rise, the panels' yearly output loss, a battery and any grants or credits.",
        "<strong>Read the results.</strong> The headline is the payback time. The table below gives every year's generation, saving and running total.",
      ],
    },

    { h2: "How the payback is worked out", id: "formula" },
    { h3: "Estimating yearly generation" },
    {
      formula: "Yearly kWh = kW × peak sun hours a day × 365 × performance ratio",
      where: [
        "kW = the system size (its peak rating)",
        "Peak sun hours = the yearly average number of hours a day of full-strength sunshine where you live",
        "Performance ratio = the share left after heat, dirt, wiring and inverter losses (80% by default)",
      ],
    },
    {
      p: "For the default, 6 kW × 4 hours × 365 × 80% = <strong>7,008 kWh</strong> a year. Peak sun hours vary a lot by place, roof direction and angle, so treat the estimate as rough and use your installer's figure when you have one.",
    },
    { h3: "Yearly saving" },
    {
      formula: "Saving = kWh × (S × P + (1 - S) × E)",
      where: [
        "S = the share of the power used at home (plus the extra share a battery adds)",
        "P = your electricity price per kWh that year",
        "E = the export price per kWh",
      ],
    },
    {
      p: "In the default, half of the 7,008 kWh (3,504 kWh) is used at home and saves 3,504 × $0.25 = <strong>$876.00</strong>, and the other half is exported for 3,504 × $0.08 = <strong>$280.32</strong>. The first-year saving is <strong>$1,156.32</strong>.",
    },
    { h3: "Later years and the payback point" },
    {
      p: "Each year the generation falls by the output loss (0.5% by default) and the electricity price rises by the price rise you set (3% by default, an assumption, not a forecast). The export price stays as entered. Payback is the point where the running total of savings reaches the cost after grants, worked out to a fraction of a year. Interest, maintenance, insurance, inverter replacement and tax are not included.",
    },
    {
      p: "With no price rise and no output loss the sum is simply $12,000 / $1,156.32 = <strong>10.4 years</strong>. The default rise and loss together shorten that to 9.6 years, because the yearly saving grows from $1,156.32 in year 1 to $1,827.44 in year 25.",
    },

    { h2: "Year by year in the default example", id: "table" },
    {
      table: {
        head: ["Year", "Generation", "Price per kWh", "Saving", "Total saved", "Gain or loss"],
        rows: [
          ["1", "7,008 kWh", "$0.250", "$1,156.32", "$1,156.32", "-$10,843.68"],
          ["2", "6,973 kWh", "$0.258", "$1,176.69", "$2,333.01", "-$9,666.99"],
          ["5", "6,869 kWh", "$0.281", "$1,241.13", "$5,990.82", "-$6,009.18"],
          ["9", "6,733 kWh", "$0.317", "$1,335.37", "$11,187.85", "-$812.15"],
          ["10", "6,699 kWh", "$0.326", "$1,360.52", "$12,548.37", "$548.37"],
          ["15", "6,533 kWh", "$0.378", "$1,496.55", "$19,752.00", "$7,752.00"],
          ["20", "6,371 kWh", "$0.438", "$1,651.38", "$27,691.28", "$15,691.28"],
          ["25", "6,214 kWh", "$0.508", "$1,827.44", "$36,467.34", "$24,467.34"],
        ],
        num: [0, 1, 2, 3, 4, 5],
        note: "Example: $12,000 system, 6 kW, 4 peak sun hours, $0.25 per kWh, 50% used at home, $0.08 export price, 3% yearly price rise, 0.5% yearly output loss. The calculator shows every year.",
      },
    },

    { h2: "What changes the payback most", id: "factors" },
    { h3: "How much of the power you use at home" },
    {
      p: "With the default system, using 30% of the power at home gives a payback of <strong>12.2 years</strong>, 50% gives 9.6 years, 70% gives <strong>8.0 years</strong> and 90% gives <strong>6.9 years</strong>. Each kWh used at home saves $0.25 in the example, while each kWh exported earns $0.08. Running appliances in the daytime raises the share.",
    },
    { h3: "Electricity price rises" },
    {
      p: "Nobody knows future electricity prices, so the rise is your assumption. With no rise at all, the default system pays back in <strong>10.6 years</strong> and saves <strong>$27,238.22</strong> over 25 years; at 3% a year it saves $36,467.34 and at 5% a year <strong>$45,509.56</strong>.",
    },
    { h3: "Grants and credits" },
    {
      p: "Money off the cost shortens payback directly. A $2,000 grant on the default system brings the cost to $10,000 and the payback to <strong>8.1 years</strong>, with a 25-year gain of <strong>$26,467.34</strong>.",
    },

    { h2: "Is a battery worth it?", id: "battery" },
    {
      p: "A battery stores daytime solar power for the evening, so more of it is used at home instead of exported. Enter its cost and the extra share of the generation it lets you use. In the example, a $4,000 battery that raises home use from 50% to 80% lifts the first-year saving to <strong>$1,513.73</strong> and the 25-year gain to <strong>$34,423.90</strong>, with the payback staying at <strong>9.6 years</strong>. At $6,000 the payback stretches to <strong>10.6 years</strong>.",
    },
    {
      p: "The gain from a battery is the gap between your electricity price and your export price, multiplied by the extra kWh it shifts. The smaller that gap, the weaker the case. Batteries may also need replacing within 25 years, which the calculator does not include.",
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "A UK home" },
    {
      p: "A 4 kW system costing £7,000 (example price), in an area with 2.7 peak sun hours a day, makes about 3,154 kWh a year. With electricity at £0.27 per kWh, an export price of £0.15 and 45% used at home, the first-year saving is <strong>£643.33</strong> and the payback is <strong>10.2 years</strong>. Over 25 years it saves <strong>£19,191.17</strong>. Adding a £3,500 battery that lifts home use by 30 points raises the first-year saving to £756.86 but stretches the payback to <strong>12.3 years</strong>, because the export price is relatively close to the electricity price.",
    },
    { h3: "A home in the euro area" },
    {
      p: "A 5 kW system costing €8,000 (example price), with 3.2 peak sun hours, makes about 4,672 kWh a year. With electricity at €0.30 per kWh, €0.07 for exports and 40% used at home, the first-year saving is <strong>€756.86</strong> and the payback is <strong>9.8 years</strong>. The 25-year savings are <strong>€23,735.29</strong>.",
    },
    { h3: "A system that does not pay back" },
    {
      p: "The same 6 kW system as the default at a price of $40,000 would save $36,467.34 over 25 years, <strong>$3,532.66</strong> less than it cost. The calculator then shows Over 25 years as the payback.",
    },

    { h2: "Incentives: what was checked", id: "incentives" },
    {
      p: "The calculator does not add any incentive by itself. Enter any upfront grant, rebate or credit you qualify for under Grants or credits. Two national rules were checked on 10 December 2026:",
    },
    {
      ul: [
        "<strong>United States:</strong> the IRS page on the Residential Clean Energy Credit (the 30% credit for home solar) says the credit is not available for any property placed in service after December 31, 2025. State, local and utility programs are separate; check them with the program itself.",
        "<strong>United Kingdom:</strong> HMRC's VAT Notice 708/6 says installing energy-saving materials, including solar panels, in homes is zero-rated until 31 March 2027, and the rate reverts to the reduced rate of 5% from 1 April 2027. VAT is part of your quoted price, so it is not a separate grant.",
      ],
    },
    {
      callout: "Rules change. Check any grant, credit or tax rule with the official source, and confirm whether your installer's quote already includes it, before you rely on it.",
      warn: true,
    },

    { h2: "What the calculator leaves out", id: "limits" },
    {
      ul: [
        "<strong>Financing:</strong> if you borrow for the system, interest adds to the cost.",
        "<strong>Upkeep and replacements:</strong> inverters, and batteries if you have one, may need replacing during 25 years.",
        "<strong>The value of the money elsewhere:</strong> cash spent on panels could earn interest instead. The simple return is not adjusted for that.",
        "<strong>Standing charges:</strong> the fixed part of an electricity bill stays the same with solar.",
        "<strong>Tax on export income</strong> and any change in your home's value.",
      ],
    },
  ],
  sources: SOLAR_SOURCES,
  faq: [
    {
      q: "How is the solar payback period calculated?",
      a: "The calculator adds up each year's saving, allowing for panel output loss and electricity price rises, until the total reaches the cost after grants. With no price rise or output loss it is simply the cost divided by the first-year saving: $12,000 / $1,156.32 = 10.4 years in the example.",
    },
    {
      q: "What is a good payback period for solar panels?",
      a: "The shorter the payback compared with the panels' working life, the better. A payback inside 25 years means the system more than pays for itself over that time; the table shows the gain or loss each year so you can judge it for your own figures.",
    },
    {
      q: "What are peak sun hours?",
      a: "The average number of hours a day that equal full-strength sunshine where you live, averaged over the year. Multiplying the system size in kW by peak sun hours, 365 and a performance ratio gives a rough yearly generation: 6 × 4 × 365 × 80% = 7,008 kWh.",
    },
    {
      q: "Why does the share used at home matter so much?",
      a: "Every kWh you use yourself saves the full price you pay for electricity, while an exported kWh earns only the export price. In the example, using 70% at home instead of 30% cuts the payback from 12.2 years to 8.0 years.",
    },
    {
      q: "Is the US 30% solar tax credit still available?",
      a: "Not for new home systems, according to the IRS. Its Residential Clean Energy Credit page, checked on 10 December 2026, says the credit is not available for any property placed in service after December 31, 2025. Enter any state, local or utility incentive you qualify for under Grants or credits.",
    },
    {
      q: "Do solar panels have VAT in the UK?",
      a: "HMRC's VAT Notice 708/6, checked on 10 December 2026, says installing solar panels in homes is zero-rated until 31 March 2027, and from 1 April 2027 the reduced rate of 5% applies.",
    },
    {
      q: "Does the calculator include a battery?",
      a: "Only if you add one. Under More options, enter the battery cost and the extra share of your solar power it lets you use at home. A $4,000 battery adding 30 points of home use leaves the default payback at 9.6 years but raises the 25-year gain to $34,423.90.",
    },
  ],
  related: [
    "business/roi-calculator",
    "financial/loan-calculator",
    "financial/inflation-calculator",
    "financial/compound-interest-calculator",
    "financial/cagr-calculator",
  ],
};

export default content;
