// Written for UK readers first (also EU) on 2026-12-10. Every figure comes
// from tools/figures/heat-pump-calculator.mts. Energy prices are the Ofgem
// price cap averages and the grant is the Boiler Upgrade Scheme amount, both
// checked on 10 December 2026 (sources in src/formulas/heat-pump.ts). Gas
// use, boiler efficiency, SCOP and installation cost are labelled examples.
import type { ToolContent } from "@/site/types";
import { HEAT_PUMP_SOURCES } from "@/formulas/heat-pump";

const content: ToolContent = {
  h1: "Heat Pump vs Gas Boiler Calculator",
  intro: "Compare the yearly running cost of your gas boiler with a heat pump, and see how long the installation takes to pay back.",
  title: "Heat Pump vs Gas Boiler Calculator - Running Cost and Payback",
  description:
    "Free heat pump calculator. Enter your yearly gas use and energy prices to compare running costs with a gas boiler, the yearly saving and payback.",
  keywords:
    "heat pump calculator, heat pump vs gas boiler, heat pump running costs, air source heat pump cost calculator, heat pump savings calculator, scop calculator, boiler upgrade scheme, heat pump payback",
  features:
    "Yearly running cost of a gas boiler and a heat pump from your gas use in kWh; editable boiler efficiency and heat pump SCOP; gas standing charge saved if you disconnect; installation cost and grant for a simple payback; break-even electricity price; 15-year total cost chart and table; works in pounds, euros, dollars and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your gas use", text: "Find the gas you used in the last year, in kWh, on your energy bill or supplier app and type it in." },
    { name: "Enter your prices", text: "Type the gas and electricity unit rates from your bill, per kWh. The calculator starts at the Ofgem price cap averages." },
    { name: "Check the assumptions", text: "Open More options to change the boiler efficiency and heat pump SCOP, and choose whether you would disconnect the gas." },
    { name: "Add your quote", text: "Enter the installation cost and any grant to see the payback in years and the total cost over 15 years." },
  ],
  body: [
    { h2: "What this heat pump calculator shows", id: "what" },
    {
      lead: "A home that burns <strong>12,000 kWh</strong> of gas a year in an <strong>85%</strong> efficient boiler gets <strong>10,200 kWh</strong> of heat from it. A heat pump with a SCOP of <strong>3</strong> would make the same heat from <strong>3,400 kWh</strong> of electricity. At the Ofgem price cap averages for 1 January to 31 March 2027, that is <strong>£1,315.20</strong> a year for gas against <strong>£1,111.46</strong> for the heat pump, a saving of <strong>£203.74</strong>.",
    },
    {
      p: "The calculator works out the heat your home really uses from your gas bill, then what a heat pump would spend on electricity to make the same heat. It shows the yearly cost of each, the saving or extra cost, the electricity price at which the two cost the same and, if you enter a quote, how many years the installation takes to pay back. The chart and table below the result add up the cost of each over 15 years.",
    },
    {
      callout: "The gas use, the 85% boiler efficiency and the SCOP of 3 are examples. Use your own gas use and unit rates from your bill, and the SCOP your installer quotes for your home. The answer depends far more on these than on anything else.",
    },
    {
      takeaways: [
        "Heat needed = gas kWh × boiler efficiency.",
        "Heat pump electricity = heat needed / SCOP.",
        "A heat pump is cheaper to run when electricity costs less than SCOP / boiler efficiency times the gas price.",
        "Disconnecting the gas also saves the gas standing charge: £108.22 a year at the January to March 2027 cap.",
        "The Boiler Upgrade Scheme gives £7,500 towards an air source or ground source heat pump in England and Wales.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Find your yearly gas use in kWh.</strong> Your annual statement or supplier app shows it. If you also cook on gas, take a little off, because a heat pump only replaces heating and hot water.",
        "<strong>Enter your unit rates.</strong> Use the price per kWh on your bill, in pounds or your currency: 10.96p is 0.1096. The calculator starts at the Ofgem price cap averages for Great Britain.",
        "<strong>Open More options.</strong> Set your boiler's efficiency and the heat pump SCOP, and choose whether you would disconnect the gas supply.",
        "<strong>Add your quote.</strong> Enter the installation cost and the grant to see the payback and the 15-year totals.",
      ],
    },

    { h2: "The formula", id: "formula" },
    {
      formula:
        "Heat needed = G × (E / 100)<br>Heat pump electricity = Heat needed / SCOP<br><br>Cost now = G × P<sub>gas</sub> (+ gas standing charge × 365 if you disconnect)<br>Cost with a heat pump = Heat pump electricity × P<sub>elec</sub><br>Payback = (installation cost - grant) / yearly saving",
      where: [
        "G = gas used in a year for heating and hot water, kWh",
        "E = boiler efficiency, percent",
        "SCOP = heat pump seasonal coefficient of performance",
        "P<sub>gas</sub>, P<sub>elec</sub> = unit rates per kWh",
      ],
    },
    {
      p: "With the default inputs: 12,000 × 0.85 = 10,200 kWh of heat, and 10,200 / 3 = 3,400 kWh of electricity. Gas costs 12,000 × £0.1096 = £1,315.20 and the heat pump 3,400 × £0.3269 = £1,111.46. Your electricity standing charge is paid with or without a heat pump, so the calculator leaves it out of both.",
    },

    { h2: "What SCOP means", id: "scop" },
    {
      p: "A heat pump moves heat from the outside air (or the ground) into your home, so it delivers more heat than the electricity it uses. The <strong>coefficient of performance</strong> (COP) is the heat it gives out divided by the electricity it takes in at one moment. It changes with the weather and with how hot the water in your radiators has to be: colder days and hotter radiators mean a lower COP.",
    },
    {
      p: "The <strong>seasonal</strong> coefficient of performance (SCOP) is a standard estimate (EN 14825) of the average over a whole heating season, which is why it is the right number for a yearly cost. What a home actually achieves over a year, the seasonal performance factor, can be lower. A SCOP of 3 means 3 kWh of heat for every 1 kWh of electricity across the year. Installers estimate it for your home from the heat pump model and the radiator temperature it is designed for, so ask for it in your quote.",
    },
    {
      table: {
        head: ["SCOP", "Electricity used", "Heat pump cost", "Saving, keeping gas", "Saving, gas disconnected"],
        rows: [
          ["2.0", "5,100 kWh", "£1,667.19", "-£351.99", "-£243.77"],
          ["2.5", "4,080 kWh", "£1,333.75", "-£18.55", "£89.67"],
          ["3.0", "3,400 kWh", "£1,111.46", "£203.74", "£311.96"],
          ["3.5", "2,914 kWh", "£952.68", "£362.52", "£470.74"],
          ["4.0", "2,550 kWh", "£833.60", "£481.61", "£589.83"],
        ],
        num: [0, 1, 2, 3, 4],
        note: "12,000 kWh of gas a year, an 85% boiler and the Ofgem price cap averages for 1 January to 31 March 2027. A minus sign means the heat pump costs more.",
      },
    },

    { h2: "When a heat pump is cheaper to run", id: "break-even" },
    {
      p: "Ignoring standing charges, a heat pump is cheaper when the electricity price divided by the gas price is less than the SCOP divided by the boiler efficiency. With a SCOP of 3 and an 85% boiler that ratio is <strong>3.53</strong>. At the January to March 2027 price cap, electricity costs <strong>2.98</strong> times as much as gas, so the heat pump wins. In the October to December 2026 cap the ratio was <strong>3.30</strong>, still below 3.53 but closer, and the same home saved only <strong>£61.52</strong> a year.",
    },
    {
      p: "The calculator turns this into a price: with the default inputs, the heat pump stays cheaper while electricity costs less than <strong>£0.3868</strong> per kWh, or <strong>£0.4187</strong> if you disconnect the gas. A better SCOP raises that price: at SCOP 3.5 the break-even ratio rises from 3.53 to 4.12.",
    },

    { h2: "Boiler efficiency", id: "efficiency" },
    {
      p: "Not all the gas a boiler burns ends up as heat in your home. The efficiency is the share that does. It matters because the heat pump only has to replace the heat you actually get, so an older, less efficient boiler makes a heat pump look better. With SCOP 3 and the same gas bill:",
    },
    {
      table: {
        head: ["Boiler efficiency", "Heat needed", "Heat pump cost", "Yearly saving"],
        rows: [
          ["70%", "8,400 kWh", "£915.32", "£399.88"],
          ["80%", "9,600 kWh", "£1,046.08", "£269.12"],
          ["85%", "10,200 kWh", "£1,111.46", "£203.74"],
          ["90%", "10,800 kWh", "£1,176.84", "£138.36"],
        ],
        num: [0, 1, 2, 3],
        note: "12,000 kWh of gas costing £1,315.20 a year at the January to March 2027 cap. The efficiencies are examples; your boiler's figure is in its manual or on the manufacturer's site.",
      },
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "Disconnecting the gas" },
    {
      p: "If the heat pump also heats your water and you cook with electricity, you can have the gas supply capped and stop paying its standing charge. At 29.65p a day that is £108.22 a year, which raises the default saving from £203.74 to <strong>£311.96</strong>.",
    },
    { h3: "Payback with the Boiler Upgrade Scheme" },
    {
      p: "Take an example quote of £13,000 for an air source heat pump. The £7,500 Boiler Upgrade Scheme grant brings it to £5,500. With a SCOP of 3.5 and the gas disconnected, the yearly saving is £470.74, so the simple payback is <strong>11.7 years</strong>. In the 15-year table the heat pump moves ahead in year 12 and is £1,561.14 ahead by year 15. Keeping the gas connected, the saving is £362.52 and the payback <strong>15.2 years</strong>.",
    },
    {
      p: "If your boiler needs replacing anyway, enter only the extra cost of the heat pump over a new boiler as the installation cost. That is the money the running savings have to pay back.",
    },
    { h3: "A larger home" },
    {
      p: "A home using 18,000 kWh of gas a year, with an 85% boiler, a SCOP of 3.5 and the gas disconnected, pays £2,081.02 a year now against £1,429.02 with a heat pump: a saving of <strong>£652.00</strong>.",
    },
    { h3: "A euro example" },
    {
      p: "At example prices of €0.12 per kWh for gas and €0.30 for electricity, the default 12,000 kWh home pays €1,440.00 for gas against €1,020.00 for a heat pump, saving <strong>€420.00</strong> a year. Enter your own tariff, because prices vary a lot between countries and suppliers.",
    },

    { h2: "The Boiler Upgrade Scheme", id: "grant" },
    {
      p: "In England and Wales, the Boiler Upgrade Scheme gives <strong>£7,500</strong> towards an air source or ground source heat pump and <strong>£2,500</strong> towards an air-to-air heat pump, with one grant per property. Until March 2027 there is an extra <strong>£1,500</strong> towards an air source or ground source heat pump if the property is heated by oil or LPG and has no mains gas connection, so it does not apply to a home switching from gas.",
    },
    {
      ul: [
        "<strong>Who can apply:</strong> you must own the property (including a business, a second home or one you rent out) and be replacing a fossil fuel heating system such as gas, oil, electric or LPG.",
        "<strong>Not eligible:</strong> most new build properties, social housing, a property that has already had government funding for a heat pump or biomass boiler, hybrid systems (a gas boiler plus a heat pump) and replacing a low carbon heating system.",
        "<strong>How it is paid:</strong> an MCS certified installer applies on your behalf, and the grant is taken off the amount you pay, shown on the quote and invoice.",
        "<strong>Timing:</strong> the installer must commission and install the heat pump within 120 days of applying.",
      ],
    },
    {
      callout: "Scotland and Northern Ireland are not part of the Boiler Upgrade Scheme. Outside the UK, check your own government's heating grants and enter the amount in the Grant box.",
    },

    { h2: "What the calculator leaves out", id: "limits" },
    {
      ul: [
        "<strong>Servicing and repairs</strong> for either system. Add them to the installation cost if you know them.",
        "<strong>Price changes.</strong> The 15-year totals assume today's prices every year. The price cap changes every three months.",
        "<strong>Heat pump tariffs.</strong> Some suppliers offer cheaper electricity at certain times. If you will use one, enter your average rate.",
        "<strong>Comfort and running pattern.</strong> Heat pumps are usually run for longer at a lower temperature, so your heat use may not match your old gas use exactly.",
      ],
    },
  ],
  sources: HEAT_PUMP_SOURCES,
  faq: [
    {
      q: "Is a heat pump cheaper to run than a gas boiler?",
      a: "It depends on the SCOP, your boiler's efficiency and the ratio of electricity to gas prices. With a SCOP of 3, an 85% boiler and the Ofgem price cap averages for 1 January to 31 March 2027, a home using 12,000 kWh of gas saves £203.74 a year. With a SCOP of 2.5 it would cost £18.55 more.",
    },
    {
      q: "What is SCOP?",
      a: "The seasonal coefficient of performance: a standard estimate (EN 14825) of the heat a heat pump delivers over a year divided by the electricity it uses. Real homes can do somewhat worse. A SCOP of 3 means 3 kWh of heat for each kWh of electricity. Ask your installer for the figure for your home.",
    },
    {
      q: "Where do I find my gas use in kWh?",
      a: "On your annual statement, your bills or your supplier's app. Bills usually show it in kWh as well as the meter units. Use a full year so that winter and summer are both included.",
    },
    {
      q: "How much is the Boiler Upgrade Scheme grant?",
      a: "£7,500 towards an air source or ground source heat pump in England and Wales, or £2,500 for an air-to-air heat pump, checked on GOV.UK on 10 December 2026. The installer applies and the grant is taken off your bill.",
    },
    {
      q: "Should I disconnect my gas supply?",
      a: "Only if nothing else in the home uses gas. If you do, you stop paying the gas standing charge, £108.22 a year at the January to March 2027 price cap average, and the calculator adds that to the saving.",
    },
    {
      q: "How long does a heat pump take to pay back?",
      a: "Divide the installation cost after the grant by the yearly saving. In the example in this article, £5,500 after the grant and a £470.74 saving gives 11.7 years. Enter your own quote to see yours.",
    },
    {
      q: "Does the calculator include the electricity standing charge?",
      a: "No. You pay it with or without a heat pump, so it does not change the difference between the two.",
    },
  ],
  related: [
    "financial/loan-calculator",
    "financial/personal-loan-calculator",
    "business/roi-calculator",
    "financial/savings-goal-calculator",
    "financial/inflation-calculator",
  ],
};

export default content;
