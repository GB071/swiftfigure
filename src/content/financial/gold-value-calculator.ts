// Written for US/UK/EU readers on 2026-12-05. Every figure comes from
// tools/figures/gold-value-calculator.mts. Gold prices in the examples
// ($3,800 and GBP 2,800 per troy ounce) are labelled as examples, never as
// current prices; readers enter today's price themselves.
import type { ToolContent } from "@/site/types";
import { GOLD_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: GOLD_SOURCES,
  h1: "Gold Value Calculator",
  intro: "Work out what your gold jewelry, coins or scrap gold are worth from the weight, the karat or hallmark and today's gold price.",
  title: "Gold Value Calculator - Scrap Gold Melt Value by Karat",
  description:
    "Free gold value calculator for the US and UK. Enter the weight in grams, troy ounces or pennyweights and the karat or hallmark to see your gold's melt value.",
  keywords:
    "gold value calculator, scrap gold calculator, gold melt value calculator, how much is my gold worth, 14k gold value, 9ct gold value, gold price per gram, gold calculator uk",
  features:
    "Melt value from weight, purity and gold price; grams, troy ounces, pennyweights, kitchen-scale ounces and kilograms; karats 9k to 24k with hallmarks 375 to 999 or any custom purity; price per troy ounce or per gram; value at every purity; works in dollars, pounds, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter today's gold price", text: "Choose per troy ounce or per gram and type today's gold price in your currency." },
    { name: "Weigh the item", text: "Enter its weight and pick the unit: grams, troy ounces, pennyweights, kitchen-scale ounces or kilograms." },
    { name: "Choose the purity", text: "Pick the karat or hallmark stamped on the item, such as 14k or 585, or enter another purity in percent." },
    { name: "Read the value", text: "See the melt value, the pure gold content and the value at every other purity." },
  ],
  body: [
    { h2: "What this gold value calculator shows", id: "what" },
    {
      lead: "The value of gold jewelry or scrap gold depends on three things: how much it weighs, how pure the gold is and today's gold price. A <strong>10 gram</strong> piece of <strong>14 karat</strong> gold contains <strong>5.85 grams</strong> of pure gold. At an example price of <strong>$3,800</strong> per troy ounce, that gold is worth <strong>$714.71</strong>.",
    },
    {
      p: "That figure is the <strong>melt value</strong>: what the pure gold inside the item is worth at the market price. It is the number to know before you sell, because it tells you whether an offer is fair. The calculator also shows the pure gold content in grams and troy ounces, the value per gram of the item and what the same weight would be worth at every common purity.",
    },
    {
      callout: "The calculator does not know today's gold price. The price it opens with is an example, so enter the current price from a bullion dealer or a financial news site. Gold prices change every trading day.",
    },
    {
      takeaways: [
        "Melt value = weight in grams × purity × gold price per gram.",
        "Gold is priced per troy ounce, which is 31.1034768 grams.",
        "A karat is a 24th part: 14k gold is 14/24 = 58.33% gold, hallmarked 585.",
        "Buyers usually pay less than melt value, so use it to compare offers.",
        "A kitchen-scale ounce is 8.9% lighter than a troy ounce. Do not mix them up.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter today's gold price.</strong> Prices are usually quoted per troy ounce. Some UK and European sites quote per gram, so switch to Price per gram if that is what you see. Use the price for pure (24 karat) gold.",
        "<strong>Weigh the item.</strong> A small digital scale that reads to 0.01 g is best. Pick the unit you weighed in.",
        "<strong>Choose the purity.</strong> Look for a stamp inside a ring, on a clasp or on the back of a pendant: 14K, 18ct, 585, 750 and so on. Choose Other purity for anything else.",
        "<strong>Read the results.</strong> The headline is the melt value. The table below shows the same weight at every purity.",
      ],
    },

    { h2: "The gold value formula", id: "formula" },
    {
      formula: "Melt value = W × (F / 1000) × P<sub>g</sub><br><br>P<sub>g</sub> = price per troy ounce / 31.1034768",
      where: ["W = weight in grams", "F = fineness (hallmark), parts per thousand: 585 for 14k", "P<sub>g</sub> = price of pure gold per gram"],
    },
    {
      p: "In the default example, $3,800 per troy ounce is <strong>$122.17</strong> per gram of pure gold. 10 g × 0.585 = 5.85 g of pure gold, and 5.85 × $122.17 is <strong>$714.71</strong> (the calculator keeps every decimal until the end). Each gram of the 14k item is worth <strong>$71.47</strong>.",
    },

    { h2: "Karats, hallmarks and purity", id: "karats" },
    {
      p: "Purity is given as a karat (spelled carat in the UK) or as a hallmark number. A karat is one 24th part, so 24 karat is pure gold. The hallmark is the gold content in parts per thousand: 750 means 750 parts in 1,000, or 75%.",
    },
    {
      table: {
        head: ["Karat", "Karat share", "Hallmark", "Gold content"],
        rows: [
          ["24k", "24/24 = 100%", "999", "99.9%"],
          ["22k", "22/24 = 91.67%", "916", "91.6%"],
          ["21k", "21/24 = 87.5%", "875", "87.5%"],
          ["18k", "18/24 = 75%", "750", "75.0%"],
          ["14k", "14/24 = 58.33%", "585", "58.5%"],
          ["10k", "10/24 = 41.67%", "417", "41.7%"],
          ["9k", "9/24 = 37.5%", "375", "37.5%"],
        ],
        num: [2, 3],
        note: "The calculator uses the hallmark number. For 14k the hallmark (58.5%) is slightly above 14/24 (58.33%); for the others the two agree to a tenth of a percent.",
      },
    },
    {
      p: "In the UK, gold jewelry carries hallmarks such as 375 (9 carat), 750 (18 carat) and 916 (22 carat). In the US, jewelry is usually stamped with the karat, such as 14K or 14KT, and sometimes with the number as well. 9 karat is common in the UK and 10 karat in the US; 22 karat is popular in South Asian jewelry and 21 karat in the Middle East.",
    },

    { h2: "Gold value per gram by karat", id: "per-gram" },
    {
      p: "The value of one gram of each purity, at example prices of $3,800 and £2,800 per troy ounce. To use another price, multiply the figure by your price and divide by the example price.",
    },
    {
      table: {
        head: ["Karat (hallmark)", "Per gram at $3,800/oz t", "Per gram at £2,800/oz t"],
        rows: [
          ["24k (999)", "$122.05", "£89.93"],
          ["22k (916)", "$111.91", "£82.46"],
          ["21k (875)", "$106.90", "£78.77"],
          ["18k (750)", "$91.63", "£67.52"],
          ["14k (585)", "$71.47", "£52.66"],
          ["10k (417)", "$50.95", "£37.54"],
          ["9k (375)", "$45.81", "£33.76"],
        ],
        num: [1, 2],
        note: "Example prices, not today's. Pure gold is $122.17 a gram at $3,800 per troy ounce and £90.02 at £2,800.",
      },
    },

    { h2: "Grams, troy ounces and pennyweights", id: "units" },
    {
      ul: [
        "<strong>Troy ounce (oz t):</strong> 31.1034768 grams. Gold, silver and platinum prices are quoted per troy ounce.",
        "<strong>Pennyweight (dwt):</strong> one 20th of a troy ounce, 1.55517384 grams. Common with US jewelers and scrap buyers.",
        "<strong>Gram (g):</strong> used by most UK and European jewelers and buyers. 1 kilogram is 32.15 troy ounces.",
        "<strong>Ounce on a kitchen scale (oz):</strong> 28.349523125 grams, the everyday ounce. It is not the ounce gold is priced in.",
      ],
    },
    {
      callout: "Weighed in ounces on a kitchen or postal scale? Choose Ounces (kitchen scale), not Troy ounces. A 1 oz piece of 14k gold entered as a troy ounce would show $2,223.00 instead of $2,026.17 at $3,800 per troy ounce, overstating it by $196.83.",
      warn: true,
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "A 14k chain weighed in pennyweights (US)" },
    {
      p: "A 14k chain weighs 15 dwt, which is 23.33 grams. It contains 13.65 grams of pure gold (0.4387 troy ounces). At $3,800 per troy ounce its melt value is <strong>$1,667.25</strong>.",
    },
    { h3: "A 10k class ring" },
    {
      p: "A 9 gram 10k ring contains 3.75 grams of pure gold, worth <strong>$458.51</strong> at $3,800 per troy ounce.",
    },
    { h3: "A 9 carat ring and an 18 carat band (UK)" },
    {
      p: "At an example price of £2,800 per troy ounce, a 3.5 gram 9ct ring (hallmark 375) contains 1.31 grams of pure gold, worth <strong>£118.15</strong>. A 6 gram 18ct wedding band (750) contains 4.50 grams, worth <strong>£405.10</strong>.",
    },
    { h3: "A 1 ounce gold bar" },
    {
      p: "A 1 troy ounce bar at 999 fineness holds 0.999 troy ounces of gold, so at $3,800 per troy ounce its melt value is <strong>$3,796.20</strong>.",
    },
    { h3: "Checking an offer" },
    {
      p: "Divide a buyer's offer by the melt value to see what share of it you are being offered. For the default 10 g of 14k gold, worth $714.71, an offer of $500 is <strong>70.0%</strong> of melt value, $600 is <strong>84.0%</strong> and $650 is <strong>90.9%</strong>. Ask several buyers and compare their offers as a percentage.",
    },

    { h2: "Why buyers pay less than melt value", id: "offers" },
    {
      p: "A buyer of scrap gold has to test it, often send it to a refiner, and pay staff, premises and the refiner's charges before making a profit, so offers are below melt value. How far below varies a lot between buyers, which is why it pays to know the melt value and get more than one quote.",
    },
    {
      ul: [
        "<strong>Know the weight and purity before you go.</strong> Weigh the item yourself and note the stamp.",
        "<strong>Separate the karats.</strong> Some buyers weigh everything together and pay the lowest purity's price.",
        "<strong>Watch for stones.</strong> Gemstones and other metals add weight but no gold. Your weight should be the gold only, or an estimate of it.",
        "<strong>Think before melting jewelry or coins with a value of their own.</strong> Designer pieces, antiques and collectible coins can be worth more than their gold.",
      ],
    },

    { h2: "Plated, filled and unmarked gold", id: "plated" },
    {
      p: "Marks such as GP (gold plated), GEP, HGE, RGP and GF (gold filled), or a fraction such as 1/20 12K GF, mean the item is base metal with a thin layer of gold. It holds far less gold than its weight suggests, so the calculator would overstate it. Unmarked items should be tested by a jeweler or assay office before you rely on a purity.",
    },
  ],
  faq: [
    {
      q: "How do I work out the value of my gold?",
      a: "Multiply the weight in grams by the purity and by the gold price per gram. 10 g of 14k gold (58.5%) at $122.17 per gram of pure gold is 5.85 × $122.17 = $714.71.",
    },
    {
      q: "How much is 14k gold worth per gram?",
      a: "58.5% of the price of pure gold per gram. At an example price of $3,800 per troy ounce, that is $71.47 a gram; at £2,800 it is £52.66.",
    },
    {
      q: "What does 375, 585 or 750 mean on gold?",
      a: "It is the gold content in parts per thousand: 375 is 9 karat (37.5%), 585 is 14 karat (58.5%) and 750 is 18 karat (75%).",
    },
    {
      q: "Why is the price per troy ounce and not per ounce?",
      a: "Precious metals are traded in troy ounces of 31.1034768 grams. The everyday ounce is 28.349523125 grams, 8.9% lighter. Choose Ounces (kitchen scale) if you weighed the item on a kitchen scale.",
    },
    {
      q: "Does the calculator show today's gold price?",
      a: "No. It uses the price you enter, and the starting price is only an example. Check today's price per troy ounce or per gram with a bullion dealer or a financial news site.",
    },
    {
      q: "Will a buyer pay the melt value?",
      a: "Usually not. Scrap buyers pay less than melt value to cover testing, refining and their costs. Divide an offer by the melt value to see what percentage it is, and compare several buyers.",
    },
    {
      q: "What is a pennyweight?",
      a: "A twentieth of a troy ounce, 1.55517384 grams. US jewelers and scrap buyers often weigh gold in pennyweights (dwt).",
    },
  ],
  related: [
    "financial/investment-calculator",
    "financial/inflation-calculator",
    "financial/compound-interest-calculator",
    "financial/savings-goal-calculator",
    "business/profit-margin",
  ],
};

export default content;
