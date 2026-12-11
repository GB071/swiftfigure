// Written for US/UK/EU readers on 2026-12-10. Every figure comes from
// tools/figures/ev-vs-petrol-calculator.mts. All fuel and electricity prices
// in the examples are labelled as examples, never as current market prices;
// readers enter their own. No official rates are used; the sources cover unit definitions and charging losses.
import type { ToolContent } from "@/site/types";
import { EV_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: EV_SOURCES,
  h1: "EV vs Petrol Cost Calculator",
  intro: "Compare what a year of driving costs in petrol or diesel with what an electric car costs to charge, at home or at public chargers.",
  title: "EV vs Petrol Cost Calculator - Charging Cost vs Fuel Cost",
  description:
    "Compare electric car charging costs with petrol or diesel. Miles with UK or US mpg, or km and L/100 km, home and public charging, and a 10-year total.",
  keywords:
    "ev vs petrol cost calculator, electric car vs petrol cost, ev charging cost calculator, ev running cost calculator, cost per mile electric car, ev vs gas cost calculator, electric car savings calculator",
  features:
    "Yearly and monthly fuel cost and charging cost; saving a year; cost per mile or km; miles with UK mpg, miles with US mpg, or km with L/100 km; EV economy in miles per kWh or kWh per 100 km; home and public charging mix; adjustable charging losses; 10-year running totals chart and table; works in pounds, dollars, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Choose your units", text: "Pick miles with UK mpg, miles with US mpg, or km with liters per 100 km." },
    { name: "Enter your driving and the fuel car", text: "Type the distance you drive a year, the petrol or diesel car's economy and what you pay for fuel." },
    { name: "Enter the electric car", text: "Type the electric car's economy and your home electricity price per kWh." },
    { name: "Add public charging if you use it", text: "Under More options, set how much charging is done at home, the public charging price and the charging losses." },
    { name: "Read the result", text: "See the yearly and monthly cost of each car, the saving, the cost per mile or km and the 10-year totals." },
  ],
  body: [
    { h2: "What this EV vs petrol calculator shows", id: "what" },
    {
      lead: "Driving <strong>8,000 miles</strong> a year in a petrol car that does <strong>45 mpg</strong> uses 808.2 liters of fuel. At an example price of <strong>£1.40 a liter</strong> that is <strong>£1,131.47</strong> a year. An electric car that does <strong>3.5 miles per kWh</strong>, charged at home at an example <strong>£0.25 per kWh</strong>, costs <strong>£634.92</strong>: a saving of <strong>£496.55</strong> a year.",
    },
    {
      p: "The calculator works out the fuel cost and the charging cost for the same distance, a year and a month, and the cost per mile or km of each. It handles charging at home, at public chargers or a mix of both, and adds the electricity lost while charging. The chart and table below the result show the running totals over 10 years.",
    },
    {
      callout: "Every price the calculator opens with is an example, not today's price. Enter what you actually pay: the price per liter or gallon at your filling station and the price per kWh on your electricity bill. Results are only as good as the prices you put in.",
    },
    {
      takeaways: [
        "Fuel cost = fuel used × price. Fuel used comes from your distance and mpg or L/100 km.",
        "Charging cost = electricity used ÷ (1 - charging losses) × price per kWh.",
        "UK mpg uses the imperial gallon (4.54609 liters); US mpg uses the smaller US gallon (3.785411784 liters).",
        "Public charging usually costs more per kWh than home charging, so the share you do at home matters most.",
        "The 10-year totals assume today's prices stay the same.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Choose your units.</strong> Miles with UK mpg suits UK drivers, miles with US mpg suits US drivers, and km with L/100 km suits most of Europe.",
        "<strong>Enter the distance you drive a year.</strong> Your car's service record, MOT or inspection history, or two odometer readings a year apart give a good figure.",
        "<strong>Enter the petrol or diesel car's economy and fuel price.</strong> Use the economy you really get, from the trip computer or by filling up and dividing the distance by the fuel used. In UK and metric units the price is per liter; in US units it is per US gallon.",
        "<strong>Enter the electric car's economy and your home electricity price.</strong> The car's trip computer shows miles per kWh or kWh per 100 km. Your electricity bill shows the price per kWh.",
        "<strong>Open More options if you charge away from home.</strong> Set the share of charging done at home, the public charging price and the charging losses.",
      ],
    },
    {
      p: "Switching between units converts the figures already entered, rounded to the nearest whole mile or km, 0.1 mpg, 0.1 L/100 km, 0.1 miles per kWh or kWh per 100 km and a cent or penny of fuel price, so you keep the same car.",
    },

    { h2: "The formulas", id: "formula" },
    { h3: "Fuel cost" },
    {
      formula:
        "UK mpg: Fuel cost = (D ÷ mpg) × 4.54609 × P<sub>L</sub><br>US mpg: Fuel cost = (D ÷ mpg) × P<sub>gal</sub><br>Metric: Fuel cost = (D × L/100 km ÷ 100) × P<sub>L</sub>",
      where: ["D = distance driven a year (miles or km)", "P<sub>L</sub> = fuel price per liter", "P<sub>gal</sub> = fuel price per US gallon"],
    },
    { h3: "Charging cost" },
    {
      formula:
        "kWh used = D ÷ miles per kWh, or D × kWh/100 km ÷ 100<br>kWh bought = kWh used ÷ (1 - losses)<br>Average price = H × P<sub>home</sub> + (1 - H) × P<sub>public</sub><br>Charging cost = kWh bought × average price",
      where: ["losses = share of the electricity bought that is lost while charging (10% = 0.10)", "H = share of charging done at home (100% = 1)", "P<sub>home</sub>, P<sub>public</sub> = price per kWh at home and at public chargers"],
    },
    {
      p: "Saving a year = fuel cost - charging cost. Cost per mile or km = yearly cost ÷ distance. In the default example, 8,000 ÷ 45 = 177.8 UK gallons, which is 808.2 liters, costing £1,131.47 at £1.40. The electric car uses 8,000 ÷ 3.5 = 2,285.7 kWh. With 10% charging losses you buy 2,539.7 kWh, which costs £634.92 at £0.25. That is <strong>£0.14</strong> a mile for petrol and <strong>£0.08</strong> for electricity (£14.14 and £7.94 per 100 miles).",
    },

    { h2: "UK mpg, US mpg and L/100 km", id: "units" },
    {
      p: "An mpg figure means nothing until you know which gallon it uses. The UK (imperial) gallon is 4.54609 liters and the US gallon is 3.785411784 liters, so a UK gallon is 1.2009 US gallons. The same car does about 20% more miles per UK gallon than per US gallon. In Europe, economy is given in liters per 100 km, where lower is better.",
    },
    {
      table: {
        head: ["UK mpg", "US mpg", "L/100 km"],
        rows: [
          ["30", "25.0", "9.42"],
          ["40", "33.3", "7.06"],
          ["45", "37.5", "6.28"],
          ["50", "41.6", "5.65"],
          ["60", "50.0", "4.71"],
        ],
        num: [0, 1, 2],
        note: "L/100 km = 282.481 ÷ UK mpg = 235.215 ÷ US mpg.",
      },
    },
    {
      p: "For electric cars, miles per kWh and kWh per 100 km convert the same way: kWh/100 km = 100 ÷ (miles per kWh × 1.609344). 3 miles per kWh is 20.71 kWh/100 km, 3.5 is 17.75, 4 is 15.53 and 4.5 is 13.81.",
    },
    {
      p: "Fuel prices convert with the gallon too. An example price of 1.40 a liter is 5.30 per US gallon or 6.36 per UK gallon, and $3.50 per US gallon is $0.925 a liter.",
    },
    {
      callout: "Do not enter a UK mpg figure with US mpg selected. A 45 mpg car (UK gallons) driven 8,000 miles with fuel at an example £1.40 a liter costs £1,131.47 a year in fuel. Entered as 45 US mpg, the same car shows £942.15, understating the fuel cost by £189.32 (16.7%).",
      warn: true,
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "UK: charging at home" },
    {
      p: "The default example: 8,000 miles a year, a 45 mpg petrol car with fuel at an example £1.40 a liter, against an electric car doing 3.5 miles per kWh charged at home at an example £0.25 per kWh, with 10% charging losses. Fuel costs <strong>£1,131.47</strong> a year (£94.29 a month) and charging costs <strong>£634.92</strong> (£52.91 a month). The electric car saves <strong>£496.55</strong> a year, or £41.38 a month.",
    },
    { h3: "UK: some public charging" },
    {
      p: "The same driver does 70% of the charging at home and 30% at public chargers at an example £0.70 per kWh. The average price paid becomes £0.385 per kWh and charging costs <strong>£977.78</strong> a year, so the saving falls to <strong>£153.69</strong>. At 50% public charging the electric car costs <strong>£74.88</strong> a year more than the petrol car, and with all charging at £0.70 it costs <strong>£646.31</strong> more.",
    },
    { h3: "US: miles and US gallons" },
    {
      p: "A US driver covers 12,000 miles a year in a 30 mpg car with gas at an example $3.50 per gallon: 400 gallons, <strong>$1,400.00</strong> a year ($116.67 a month, $0.12 a mile). An electric car at 3.5 miles per kWh, charged at home at an example $0.17 per kWh with 10% losses, buys 3,809.5 kWh and costs <strong>$647.62</strong> a year ($53.97 a month, $0.05 a mile). The saving is <strong>$752.38</strong> a year. With 20% of charging at public chargers at an example $0.50 per kWh, charging costs $899.05 and the saving is $500.95.",
    },
    { h3: "Europe: km and L/100 km" },
    {
      p: "A driver in the euro area covers 15,000 km a year in a car using 6.0 L/100 km, with fuel at an example €1.75 a liter: 900 liters, <strong>€1,575.00</strong> a year (€0.10 per km). An electric car using 17 kWh/100 km, charged at home at an example €0.30 per kWh with 10% losses, costs <strong>€850.00</strong> a year (€0.06 per km). The saving is <strong>€725.00</strong> a year, or €60.42 a month. Charging 40% of the time at public chargers at an example €0.60 per kWh raises the charging cost to €1,190.00 and cuts the saving to €385.00.",
    },

    { h2: "How the electricity price changes the saving", id: "electricity-price" },
    {
      p: "The default UK example at other home electricity prices, all charging at home, with the petrol car costing £1,131.47 a year. The electric car stays cheaper to run up to about <strong>£0.45 per kWh</strong> (£0.4455) in this example; above that price petrol would be cheaper.",
    },
    {
      table: {
        head: ["Home price per kWh", "Charging cost a year", "Saving a year"],
        rows: [
          ["£0.10", "£253.97", "£877.50"],
          ["£0.15", "£380.95", "£750.52"],
          ["£0.20", "£507.94", "£623.53"],
          ["£0.25", "£634.92", "£496.55"],
          ["£0.30", "£761.90", "£369.57"],
          ["£0.35", "£888.89", "£242.58"],
          ["£0.40", "£1,015.87", "£115.60"],
        ],
        num: [0, 1, 2],
        note: "8,000 miles, 3.5 miles per kWh, 10% charging losses, against a 45 mpg petrol car at £1.40 a liter. Example prices, not today's.",
      },
    },
    {
      p: "In the US example the break-even price is $0.3675 per kWh, and in the European example €0.5559 per kWh.",
    },

    { h2: "Charging losses", id: "losses" },
    {
      p: "Some of the electricity you pay for is turned into heat in the charger, cable and battery and never moves the car. The calculator starts at 10%, which is an assumption you can change, not a measured figure. It depends on the car, the charger, the weather and how fast you charge. If your car's economy figure comes from your electricity meter or your charger's app, it already includes the losses, so set them to 0%. Official ratings such as the US EPA figures are measured at the wall outlet and also include charging losses, so set 0% if you use one. Trip-computer figures do not include them.",
    },
    {
      p: "In the default example, charging costs £571.43 a year with no losses, £601.50 at 5%, £634.92 at 10%, £672.27 at 15% and £714.29 at 20%.",
    },

    { h2: "What the calculator leaves out", id: "leaves-out" },
    {
      ul: [
        "<strong>Buying price and depreciation.</strong> Electric cars often cost more to buy; compare the purchase price and finance separately.",
        "<strong>Insurance, road tax, servicing and tires.</strong> These differ between cars and countries.",
        "<strong>Charger installation.</strong> A home charger is a one-off cost not included here.",
        "<strong>Price changes.</strong> The 10-year totals use today's prices. Fuel and electricity prices move, so rerun the figures when they change.",
        "<strong>Standing charges and subscriptions.</strong> Fixed daily electricity charges and public charging memberships are not per-kWh costs. Add them yourself if charging the car changes what you pay.",
      ],
    },
  ],
  faq: [
    {
      q: "Is an electric car cheaper to run than a petrol car?",
      a: "It depends on the prices you pay, especially for electricity. In the default example, 8,000 miles a year at an example £0.25 per kWh at home costs £634.92 against £1,131.47 for a 45 mpg petrol car at £1.40 a liter. If all charging were at public chargers at an example £0.70 per kWh, the electric car would cost £646.31 a year more.",
    },
    {
      q: "How do I work out the cost per mile of an electric car?",
      a: "Divide the price per kWh by the miles per kWh, then allow for charging losses. At £0.25 per kWh, 3.5 miles per kWh and 10% losses, it is £0.25 ÷ 3.5 ÷ 0.9 = about £0.08 a mile (£7.94 per 100 miles).",
    },
    {
      q: "What is the difference between UK and US mpg?",
      a: "The gallon. A UK gallon is 4.54609 liters and a US gallon is 3.785411784 liters, so 45 mpg in UK gallons is 37.5 mpg in US gallons. Choose the units that match the figure you have.",
    },
    {
      q: "How do I convert mpg to L/100 km?",
      a: "Divide 282.481 by UK mpg, or 235.215 by US mpg. 45 UK mpg is 6.28 L/100 km and 30 US mpg is 7.84 L/100 km.",
    },
    {
      q: "Why does the calculator add charging losses?",
      a: "Not all the electricity you pay for reaches the battery. The calculator starts at 10% as an adjustable assumption. Set it to 0% if your economy figure was measured at the plug, which includes official US EPA ratings.",
    },
    {
      q: "Does the calculator know today's fuel and electricity prices?",
      a: "No. Every starting price is an example. Enter your own fuel price and the price per kWh from your electricity bill or your public charging app.",
    },
    {
      q: "Does the 10-year total include price rises?",
      a: "No. It multiplies today's yearly cost by the number of years. If you expect prices to change, rerun the calculator with different prices to see the range.",
    },
  ],
  related: [
    "financial/car-loan-calculator",
    "financial/personal-loan-calculator",
    "financial/savings-goal-calculator",
    "financial/inflation-calculator",
    "business/roi-calculator",
  ],
};

export default content;
