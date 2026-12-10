// Written for US/UK/EU readers on 2026-12-10. Every figure comes from
// tools/figures/runway-calculator.mts. All businesses and amounts are
// examples; dates assume a start of 1 January 2027.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  h1: "Runway and Burn Rate Calculator",
  intro: "See how many months your cash will last, your monthly burn rate and when the money runs out, with optional revenue and cost growth.",
  title: "Runway Calculator - Startup Burn Rate and Cash Runway",
  description:
    "Free runway and burn rate calculator for startups and small businesses. Enter cash, monthly expenses and revenue to see net burn and when cash runs out.",
  keywords:
    "runway calculator, burn rate calculator, startup runway calculator, cash runway calculator, net burn rate, gross burn rate, how long will my cash last, months of runway",
  features:
    "Gross and net burn per month; runway in months and in years and months; the month cash runs out from today; optional monthly revenue and expense growth with a month-by-month simulation up to 10 years; the month revenue overtakes expenses and the extra cash needed to get there; chart and table of cash in the bank; works in dollars, pounds, euros and other currencies",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your cash", text: "Type the cash the business has in the bank today." },
    { name: "Enter monthly expenses", text: "Add up everything the business pays out in a typical month: salaries, rent, software, contractors and so on." },
    { name: "Enter monthly revenue", text: "Type the money coming in from customers each month. Use zero if you have no revenue yet." },
    { name: "Add growth if you expect it", text: "Open More options to let revenue and expenses grow by a percentage each month." },
    { name: "Read the runway", text: "See your net burn, how many months the cash lasts, when it runs out and a month-by-month chart and table." },
  ],
  body: [
    { h2: "What this runway calculator shows", id: "what" },
    {
      lead: "<strong>Runway</strong> is how long a business can keep going on the cash it has now. A company with <strong>$500,000</strong> in the bank that spends <strong>$60,000</strong> a month and takes in <strong>$25,000</strong> is burning <strong>$35,000</strong> a month, so its cash lasts <strong>14.3 months</strong>.",
    },
    {
      p: "The calculator works out your <strong>gross burn</strong> (what you spend each month), your <strong>net burn</strong> (what you spend minus what comes in), your runway in months and the month the cash runs out, counted from today. If revenue covers your expenses, it tells you the cash is growing instead.",
    },
    {
      p: "Most businesses do not stand still, so under More options you can let revenue and expenses grow by a percentage each month. The calculator then works through the months one at a time, up to 10 years ahead, and shows whether revenue catches up with expenses before the money runs out.",
    },
    {
      takeaways: [
        "Gross burn = monthly expenses.",
        "Net burn = monthly expenses - monthly revenue.",
        "Runway = cash in the bank / net burn, in months.",
        "Cutting net burn from $35,000 to $25,000 a month stretches $500,000 from 14.3 to 20.0 months.",
        "With growth, the calculator simulates each month instead of using a single division.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Cash in the bank.</strong> The cash the business can spend today. Leave out money you have been promised but not received.",
        "<strong>Monthly expenses.</strong> Everything you pay out in a normal month. If costs vary, use an average of the last few months.",
        "<strong>Monthly revenue.</strong> Cash coming in from customers each month. Enter zero if you have not started selling.",
        "<strong>More options.</strong> Revenue growth and expense growth are percentages per month. Leave them at zero for a simple runway.",
        "<strong>Read the results.</strong> The headline is your runway. The chart and table below show cash in the bank month by month, or quarter by quarter for long projections.",
      ],
    },

    { h2: "Burn rate: gross burn and net burn", id: "burn-rate" },
    {
      p: "<strong>Burn rate</strong> is how fast a business spends its cash. There are two versions, and it matters which one you mean.",
    },
    {
      ul: [
        "<strong>Gross burn</strong> is total spending per month, ignoring revenue. In the default example it is $60,000. It shows what the business costs to run.",
        "<strong>Net burn</strong> is spending minus revenue, the cash you actually lose each month. In the default example it is $60,000 - $25,000 = $35,000. Runway is based on net burn.",
      ],
    },
    {
      callout: "Use cash figures, not accounting profit. A sale invoiced this month but paid in 60 days does not help your bank balance yet, and a yearly bill paid up front hits it all at once. If your months vary, average a few of them.",
    },

    { h2: "The runway formula", id: "formula" },
    {
      formula: "Net burn = E - R<br><br>Runway (months) = C / (E - R)",
      where: ["C = cash in the bank today", "E = monthly expenses (gross burn)", "R = monthly revenue"],
    },
    {
      p: "In the default example: $500,000 / ($60,000 - $25,000) = $500,000 / $35,000 = <strong>14.29 months</strong>, which is 1 year and 2 full months. If revenue is equal to or above expenses, net burn is zero or negative and the cash does not run out.",
    },
    { h3: "With monthly growth" },
    {
      formula: "R<sub>m</sub> = R × (1 + g<sub>r</sub>)<sup>m-1</sup><br>E<sub>m</sub> = E × (1 + g<sub>e</sub>)<sup>m-1</sup><br>Cash<sub>m</sub> = Cash<sub>m-1</sub> + R<sub>m</sub> - E<sub>m</sub>",
      where: ["m = month number, 1 for the coming month", "g<sub>r</sub> = revenue growth per month", "g<sub>e</sub> = expense growth per month"],
    },
    {
      p: "The calculator repeats this for up to 120 months. Cash runs out part-way through the first month that ends below zero: the runway is the months before it plus the cash left at the start of that month divided by that month's net burn. With no growth this gives exactly the simple formula above.",
    },
    { h3: "The run-out date" },
    {
      p: "The date is today plus the runway. Whole months are added on the calendar, and the part month is turned into days. Starting on 1 January 2027, a 14.29-month runway runs out around <strong>10 March 2028</strong>. The calculator shows the month and year, using today's date on your device.",
    },

    { h2: "Runway at different burn rates", id: "table" },
    {
      p: "How long $500,000 lasts at different net burn rates, with no growth:",
    },
    {
      table: {
        head: ["Net burn per month", "Runway"],
        rows: [
          ["$20,000", "25.0 months"],
          ["$25,000", "20.0 months"],
          ["$35,000", "14.3 months"],
          ["$50,000", "10.0 months"],
          ["$75,000", "6.7 months"],
          ["$100,000", "5.0 months"],
        ],
        num: [0, 1],
        note: "Example cash balance of $500,000. Runway scales with cash: double the cash and every runway doubles.",
      },
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "The default: a startup with some revenue" },
    {
      p: "Cash $500,000, expenses $60,000 a month, revenue $25,000. Net burn is $35,000 and the runway is <strong>14.29 months</strong>. The bank balance falls by $35,000 a month, to $80,000 after 12 months and $10,000 after 14. Starting on 1 January 2027, the cash runs out around <strong>March 2028</strong>.",
    },
    { h3: "Cutting costs" },
    {
      p: "On the same business, cutting expenses by $5,000 a month brings net burn to $30,000 and the runway to <strong>16.7 months</strong>. Cutting $10,000 gives $25,000 and <strong>20.0 months</strong>; cutting $15,000 gives $20,000 and <strong>25.0 months</strong>.",
    },
    { h3: "Before any revenue" },
    {
      p: "A new company with $250,000 and costs of $20,000 a month, no revenue yet, has a gross and net burn of $20,000 and a runway of <strong>12.50 months</strong>. From 1 January 2027 that runs out around mid-January 2028.",
    },
    { h3: "A UK small business" },
    {
      p: "A business with £120,000 in the bank, costs of £15,000 a month and revenue of £9,000 has a net burn of £6,000 and a runway of exactly <strong>20 months</strong> (1 year 8 months). From 1 January 2027 the cash lasts until 1 September 2028.",
    },
    { h3: "Revenue growing 8% a month, costs 2%" },
    {
      p: "Back to the default business, but revenue grows 8% a month and expenses 2% (new hires, say). Net burn starts at $35,000 and shrinks each month. In month 16 revenue is $79,304.23 against expenses of $80,752.10; in month 17 revenue of $85,648.57 passes expenses of $82,367.14. Cash bottoms out at <strong>$139,749.96</strong> at the end of month 16 and then grows, so it never runs out.",
    },
    { h3: "Revenue growing 3% a month" },
    {
      p: "With 3% monthly revenue growth and flat costs, revenue would pass expenses in month 31, but the cash runs out first, after <strong>18.31 months</strong>. To reach month 31 the business would need about <strong>$110,614.61</strong> more cash. The calculator shows this figure when the money runs out before break-even.",
    },
    { h3: "Costs rising 3% a month" },
    {
      p: "If the default business's revenue stays flat but its expenses grow 3% a month, net burn rises every month and the runway shrinks from 14.29 to <strong>11.11 months</strong>.",
    },

    { h2: "Ways to extend your runway", id: "extend" },
    {
      ul: [
        "<strong>Cut net burn.</strong> Every amount saved each month works on runway the same way as extra revenue. The table above shows the effect.",
        "<strong>Collect cash sooner.</strong> Shorter payment terms, deposits or annual plans paid up front bring cash in earlier.",
        "<strong>Raise money or borrow.</strong> New investment or a loan adds to cash in the bank. Rerun the calculator with the new balance, and include any loan repayments in your monthly expenses.",
        "<strong>Check growth assumptions.</strong> Try the growth options at lower rates too. A plan that only works if revenue grows fast every month is a risk worth seeing.",
      ],
    },

    { h2: "Limits of the calculator", id: "limits" },
    {
      p: "It assumes steady monthly figures, or steady percentage growth, from the numbers you enter. Real months are lumpy: taxes, annual bills, seasonal sales and one-off costs all move the date. It does not include interest earned on cash, money you expect to raise or loans you have not drawn. For decisions such as hiring or fundraising, use it as a quick check alongside a full cash flow forecast.",
    },
  ],
  faq: [
    {
      q: "How do I calculate runway?",
      a: "Divide the cash in the bank by your net burn, which is monthly expenses minus monthly revenue. $500,000 / ($60,000 - $25,000) = 14.29 months.",
    },
    {
      q: "What is the difference between gross burn and net burn?",
      a: "Gross burn is total monthly spending. Net burn is spending minus revenue, the cash you actually lose each month. Runway is based on net burn.",
    },
    {
      q: "What is a burn rate?",
      a: "How fast a business spends its cash, usually per month. It is most often quoted as net burn: expenses minus revenue.",
    },
    {
      q: "How does the calculator work out when the cash runs out?",
      a: "It adds the runway to today's date on your device: whole months on the calendar, then the part month as days. It shows the month and year.",
    },
    {
      q: "What if my revenue is growing?",
      a: "Open More options and enter the monthly revenue growth. The calculator works through each month, shows the month revenue overtakes expenses, and tells you whether the cash lasts until then. If it does not, it shows roughly how much more cash you would need.",
    },
    {
      q: "What does it mean if the calculator says cash grows?",
      a: "Your revenue is equal to or above your expenses, so net burn is zero or negative and the cash in the bank does not fall at these figures.",
    },
    {
      q: "Should I include loan repayments and taxes?",
      a: "Yes, if they are paid from the same cash. Include loan repayments, tax payments and other regular outgoings in monthly expenses, averaged if they are not monthly. Runway is about cash, not profit.",
    },
  ],
  related: [
    "business/profit-margin",
    "business/roi-calculator",
    "business/freelance-rate",
    "financial/loan-calculator",
    "financial/compound-interest-calculator",
    "financial/inflation-calculator",
  ],
};

export default content;
