// Written for US/UK/EU readers on 2026-12-10. Every figure comes from
// tools/figures/rent-vs-buy-calculator.mts. Prices, rents, rates, growth and
// cost percentages are example assumptions, labelled as such, never market
// data or forecasts.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  h1: "Rent vs Buy Calculator",
  intro: "Compare the full cost of buying a home with renting a similar one over the years you plan to stay, and see when buying starts to pay off.",
  title: "Rent vs Buy Calculator - Is It Cheaper to Rent or Buy a Home?",
  description:
    "Free rent vs buy calculator. Compare the net cost of renting and buying a home over your stay, find the break-even year and see the figures year by year.",
  keywords:
    "rent vs buy calculator, rent or buy calculator, is it cheaper to rent or buy, should I rent or buy a house, buying vs renting calculator, rent vs buy break even",
  features:
    "Net cost of renting and of buying over your stay; break-even year; mortgage payment; home equity if sold; assumptions for home price growth, rent increases, investment return, buying, selling and owner costs; chart and year-by-year table; works in dollars, pounds, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter the home", text: "Type the home price, your deposit (down payment) and the mortgage rate you expect." },
    { name: "Enter the rent", text: "Type the monthly rent for a similar home you could rent instead." },
    { name: "Choose how long you will stay", text: "Set the number of years you expect to live there before moving." },
    { name: "Check the assumptions", text: "Open More options to change the example growth, return and cost assumptions." },
    { name: "Read the result", text: "See which path is cheaper, by how much, the break-even year and the year-by-year table." },
  ],
  body: [
    { h2: "What this rent vs buy calculator shows", id: "what" },
    {
      lead: "Buying a home costs more than the mortgage, and renting costs less than it seems once you count what your deposit could earn. This calculator adds up both paths over the years you plan to stay. In the default example, a <strong>$400,000</strong> home with an <strong>$80,000</strong> deposit at <strong>6%</strong>, against rent of <strong>$1,800</strong> a month, renting comes out <strong>$4,199</strong> cheaper over 7 years. Stay one more year and buying wins.",
    },
    {
      p: "The answer depends heavily on how long you stay. Buying has large costs at the start and the end (taxes and fees to buy, agent and legal fees to sell), so it needs time to make them back. The calculator shows the <strong>break-even year</strong>: the first year in which buying would have cost you less than renting, if you sold the home at the end of that year.",
    },
    {
      callout: "Home price growth, rent increases and investment returns in the calculator are example assumptions, not forecasts. Nobody knows what they will be. Change them in More options and see how much the answer moves.",
    },
    {
      takeaways: [
        "Both paths are compared on the same money: whoever spends less each month invests the difference.",
        "Net cost of buying = everything you pay, minus your share of the home when you sell, minus growth on any invested savings.",
        "Net cost of renting = rent paid, minus growth on the deposit and savings you invested instead.",
        "The longer you stay, the more likely buying wins, because buying and selling costs are spread over more years.",
        "Home price growth and the return on invested money move the answer most.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter the home price and your deposit.</strong> The deposit (down payment in the US) is the cash you put in; the rest is borrowed.",
        "<strong>Enter the mortgage rate.</strong> Use a rate you have been quoted, or try a few.",
        "<strong>Enter the rent for a similar home.</strong> Compare like with like: the same size and area as the home you would buy.",
        "<strong>Set how long you plan to stay.</strong> If you are unsure, try a short and a long stay.",
        "<strong>Open More options</strong> to set the mortgage term and the assumptions. Each has a plain example value you can change.",
      ],
    },

    { h2: "How the comparison works", id: "method" },
    {
      p: "The calculator follows both paths month by month and adds up the results at the end of each year, as if you sold the home then.",
    },
    {
      formula:
        "Net cost of buying = D + C<sub>buy</sub> + mortgage payments + owner costs - (V - B - C<sub>sell</sub>) - G<sub>buyer</sub><br><br>Net cost of renting = rent paid - G<sub>renter</sub>",
      where: [
        "D = deposit; C<sub>buy</sub> = buying costs (% of the price)",
        "V = home value at the end; B = mortgage balance still owed; C<sub>sell</sub> = selling costs (% of V)",
        "G<sub>renter</sub> = growth on what the renter invests: the deposit and buying costs on day one, plus each month the amount by which buying costs more than rent",
        "G<sub>buyer</sub> = growth on what the buyer invests in any month when rent costs more than owning",
      ],
    },
    {
      ul: [
        "<strong>Mortgage:</strong> a normal fixed monthly payment over the term. Payments stop if your stay is longer than the term.",
        "<strong>Owner costs:</strong> upkeep, insurance and property tax together, as a % of the home's value at the start of each year.",
        "<strong>Rent and home value:</strong> rise once a year by the percentages you set.",
        "<strong>Investments:</strong> grow monthly at the rate that adds up to the yearly return you set. Each month's saving is invested at the end of that month.",
      ],
    },
    {
      p: "Because both people spend exactly the same money, the difference in net cost is simply the difference in what each owns at the end: the buyer's share of the home plus any investments, against the renter's investments. Taxes on investment gains or on selling the home, and any tax relief on mortgage interest, are not included because they depend on where you live.",
    },

    { h2: "The default example, step by step", id: "example" },
    {
      p: "A $400,000 home, $80,000 deposit, 6% mortgage over 30 years, against $1,800 a month rent, for 7 years. Example assumptions: home prices and rents rise 3% a year, invested money earns 5% a year, buying costs 3%, selling costs 6% and owner costs 1.5% of the home's value a year.",
    },
    { h3: "Buying" },
    {
      p: "The loan is $320,000 and the monthly payment is <strong>$1,918.56</strong>. Over 7 years you pay $80,000 deposit, $12,000 buying costs, $161,159 in mortgage payments and $45,975 in owner costs. The home is then worth $491,950. After repaying the $286,846 still owed and $29,517 selling costs you keep <strong>$175,587</strong>. Buying every month costs more than renting here, so the buyer has no savings to invest. Net cost of buying: <strong>$123,547</strong>.",
    },
    { h3: "Renting" },
    {
      p: "You pay $165,509 in rent over 7 years. The $92,000 you did not spend on the deposit and buying costs, plus the monthly difference, is invested and grows by $46,161, to $179,786 in total. Net cost of renting: <strong>$119,348</strong>.",
    },
    {
      p: "Renting is cheaper by <strong>$4,199</strong> over 7 years. In year 8 buying becomes cheaper, and over 15 years buying saves $74,675.",
    },
    {
      table: {
        head: ["Year", "Rent paid", "Mortgage and owner costs", "Your share if sold", "Net cost of renting", "Net cost of buying"],
        rows: [
          ["1", "$21,600", "$29,023", "$71,210", "$16,831", "$49,813"],
          ["2", "$22,248", "$29,203", "$87,000", "$33,712", "$63,225"],
          ["3", "$22,915", "$29,388", "$103,396", "$50,655", "$76,217"],
          ["4", "$23,603", "$29,579", "$120,425", "$67,674", "$88,768"],
          ["5", "$24,311", "$29,776", "$138,113", "$84,785", "$100,855"],
          ["6", "$25,040", "$29,978", "$156,490", "$102,004", "$112,457"],
          ["7", "$25,792", "$30,187", "$175,587", "$119,348", "$123,547"],
          ["8", "$26,565", "$30,402", "$195,434", "$136,837", "$134,102"],
        ],
        num: [0, 1, 2, 3, 4, 5],
        note: "Default example; all growth, return and cost figures are example assumptions. Net costs are totals from the start, as if the home were sold at the end of that year.",
      },
    },

    { h2: "What changes the answer", id: "what-changes" },
    {
      p: "The default example, 7-year stay, with one input changed at a time:",
    },
    {
      table: {
        head: ["Change from the default", "Cheaper", "By", "Break-even year"],
        rows: [
          ["None (default)", "Renting", "$4,199", "Year 8"],
          ["Stay 3 years", "Renting", "$25,563", "Not within 3 years"],
          ["Stay 15 years", "Buying", "$74,675", "Year 8"],
          ["Rent $1,500 a month", "Renting", "$36,825", "Not within 7 years"],
          ["Home prices flat (0% a year)", "Renting", "$86,218", "Not within 7 years"],
          ["Investments earn 7% a year", "Renting", "$26,449", "Not within 7 years"],
          ["Mortgage rate 4.5%", "Buying", "$33,857", "Year 5"],
        ],
        num: [2],
        note: "Each row changes one example assumption; everything else stays at the default.",
      },
    },
    {
      ul: [
        "<strong>How long you stay.</strong> Buying and selling costs are fixed amounts, so a short stay leaves little time to make them back.",
        "<strong>Home price growth.</strong> With flat prices, the buyer gains only from paying down the loan, and the gap widens to $86,218 in favor of renting.",
        "<strong>Rent compared with the price.</strong> Lower rent for the same home makes renting look better.",
        "<strong>The mortgage rate.</strong> At 4.5% the payment falls to $1,621.39 and buying wins from year 5.",
        "<strong>What your savings would earn.</strong> A higher return helps the renter, whose deposit stays invested.",
      ],
    },

    { h2: "A UK example", id: "uk-example" },
    {
      p: "A £300,000 home with a £30,000 deposit at 4.5% over 25 years, against rent of £1,300 a month, for 7 years. Example assumptions: selling costs 2% and owner costs 1% a year, everything else as the default. The monthly payment is £1,500.75. The net cost of renting is £97,402 and of buying £48,365, so buying is cheaper by <strong>£49,037</strong>, from year 2. Enter your own buying costs, including any Stamp Duty, as a percentage of the price.",
    },

    { h2: "Things the calculator leaves out", id: "limits" },
    {
      ul: [
        "<strong>Tax.</strong> Tax on investment gains, tax on selling a home, and mortgage interest relief vary by country and person.",
        "<strong>Rate changes.</strong> The mortgage rate is fixed for the whole term. If your rate will change, try a few rates.",
        "<strong>Mortgage insurance and service charges.</strong> Add them to the yearly owner costs as a % of the price if they apply to you.",
        "<strong>Non-money reasons.</strong> Security, freedom to move, and the ability to change the home are real but not counted.",
      ],
    },
  ],
  faq: [
    {
      q: "Is it cheaper to rent or buy a home?",
      a: "It depends on the price, the rent, the mortgage rate and above all how long you stay. In the default example ($400,000 home, $80,000 deposit, 6% rate, $1,800 rent) renting is $4,199 cheaper over 7 years, but buying is cheaper from year 8.",
    },
    {
      q: "What is the break-even year?",
      a: "The first year in which buying would have cost you less than renting, counting the sale of the home at the end of that year. If you plan to stay longer than that, buying comes out ahead on the assumptions entered.",
    },
    {
      q: "Why does the calculator count investment growth for the renter?",
      a: "Because a renter keeps the deposit and buying costs, and could invest them. Ignoring that growth would make renting look worse than it is. The buyer gets the same credit in any month when owning costs less than renting.",
    },
    {
      q: "Are the growth and return figures predictions?",
      a: "No. Home price growth, rent increases and the investment return are example assumptions you can change. Try a cautious and a hopeful set and see if the answer changes.",
    },
    {
      q: "What goes into buying and selling costs?",
      a: "Buying costs are taxes and fees paid when you buy, such as transfer taxes or Stamp Duty, legal and survey fees and lender fees. Selling costs are agent and legal fees when you sell. Enter each as a percentage of the price.",
    },
    {
      q: "What are yearly owner costs?",
      a: "Costs a renter usually does not pay: upkeep and repairs, homeowners or buildings insurance and, in the US, property tax. In the UK, council tax is paid by whoever lives in the home, renter or owner, so leave it out. The calculator takes them together as one percentage of the home's value each year.",
    },
    {
      q: "Does the calculator include tax?",
      a: "No. Taxes on investment gains, on selling a home and any mortgage interest relief depend on where you live and your own situation, so they are left out.",
    },
  ],
  related: [
    "financial/mortgage-calculator",
    "financial/stamp-duty-calculator",
    "financial/rental-yield-calculator",
    "financial/investment-calculator",
    "financial/compound-interest-calculator",
    "financial/inflation-calculator",
  ],
};

export default content;
