// Written for US/UK/EU readers on 2026-12-05. Every figure comes from
// tools/figures/stock-average-calculator.mts. Share prices in the examples
// are made up and labelled as examples.
import type { ToolContent } from "@/site/types";
import { STOCK_AVERAGE_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: STOCK_AVERAGE_SOURCES,
  h1: "Stock Average Calculator",
  intro: "Work out the average price you paid per share after buying the same stock, ETF or fund several times, and your gain or loss today.",
  title: "Stock Average Calculator - Average Price Per Share",
  description:
    "Free stock average calculator. Enter each purchase of a stock, ETF or fund to see your total shares, total cost, average price per share and gain or loss.",
  keywords:
    "stock average calculator, average down calculator, average share price calculator, average cost per share, stock average price, averaging down, share average calculator",
  features:
    "Average price per share from any number of purchases; total shares and total cost; fractional shares; optional current price for value, gain or loss and percentage; works in dollars, pounds, euros and other currencies; shareable result links",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your first purchase", text: "Type the number of shares you bought and the price you paid per share." },
    { name: "Add the other purchases", text: "Use Add another purchase for each later buy of the same stock or fund." },
    { name: "Read the average", text: "See your total shares, total cost and average price per share." },
    { name: "Check today's position", text: "Optionally, open More options and enter the current price to see your gain or loss." },
  ],
  body: [
    { h2: "What this stock average calculator shows", id: "what" },
    {
      lead: "If you bought <strong>100 shares at $50</strong> and later <strong>50 more at $40</strong>, you own 150 shares that cost <strong>$7,000.00</strong> in total. Your average price is <strong>$46.67</strong> per share.",
    },
    {
      p: "Buying the same stock, ETF or fund more than once at different prices leaves you with one holding but several prices. The average price per share, also called your average cost, sums them up in one number. It is the price the stock has to reach for your whole holding to break even, before fees and taxes.",
    },
    {
      p: "Enter each purchase as a row. The calculator adds up the shares and the cost and divides one by the other. Add today's price under More options to see what the holding is worth and your gain or loss.",
    },
    {
      takeaways: [
        "Average price = total cost / total shares.",
        "It is a weighted average: a bigger purchase moves it more.",
        "Your average price is your break-even price, before fees.",
        "Buying more at a lower price lowers the average, but puts more money at risk.",
        "Fractional shares work the same way as whole shares.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter each purchase.</strong> For every buy, type the number of shares and the price per share. Your broker's order history or contract notes show both.",
        "<strong>Add more rows</strong> with Add another purchase, up to 20. Remove a row with its Remove button.",
        "<strong>Read the results.</strong> The headline is your average price per share, with total shares and total cost below it.",
        "<strong>Optional:</strong> open More options and enter the current share price to see the value of your holding and your gain or loss in money and percent.",
      ],
    },
    {
      callout: "Only include purchases of the same stock or fund. If you have sold some shares, the right figure depends on the cost basis method your broker or tax authority uses, so this calculator does not cover sales.",
    },

    { h2: "The stock average formula", id: "formula" },
    {
      formula: "Average price = (S<sub>1</sub> × P<sub>1</sub> + S<sub>2</sub> × P<sub>2</sub> + ...) / (S<sub>1</sub> + S<sub>2</sub> + ...)",
      where: ["S = number of shares in a purchase", "P = price paid per share in that purchase", "Top line = total cost, bottom line = total shares"],
    },
    {
      p: "For the default example: 100 × $50 = $5,000.00 and 50 × $40 = $2,000.00, so the total cost is $7,000.00 for 150 shares. $7,000.00 / 150 = <strong>$46.67</strong> per share.",
    },
    {
      p: "Note that this is not the simple average of the two prices. ($50 + $40) / 2 would be $45.00, which is wrong here because you bought twice as many shares at $50 as at $40.",
    },
    {
      formula: "Gain or loss = total shares × current price - total cost<br><br>Gain or loss % = gain or loss / total cost × 100",
      where: ["A negative result is a loss"],
    },
    {
      p: "At an example current price of $48, the default 150 shares are worth $7,200.00, a gain of <strong>$200.00 (2.86%)</strong>. At $45 they are worth $6,750.00, a loss of <strong>$250.00 (-3.57%)</strong>.",
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "Three purchases of a US stock" },
    {
      p: "You buy 20 shares at $180, then 15 at $150, then 25 at $120. That is $3,600.00 + $2,250.00 + $3,000.00 = $8,850.00 for 60 shares, an average of <strong>$147.50</strong>. If the stock now trades at $140, the holding is worth $8,400.00: a loss of $450.00, or -5.08%.",
    },
    { h3: "A UK fund bought in pounds" },
    {
      p: "You buy 200 units of a fund at £4.50 and later 300 units at £3.80. The total cost is £900.00 + £1,140.00 = £2,040.00 for 500 units, an average of <strong>£4.08</strong> per unit. At £4.20 the holding is worth £2,100.00, a gain of £60.00 (2.94%).",
    },
    { h3: "Fractional shares of a European ETF" },
    {
      p: "Many brokers let you buy part of a share. You buy 10.5 shares at €95, 12.25 at €82 and 4 at €101.50: €997.50 + €1,004.50 + €406.00 = €2,408.00 for 26.75 shares, an average of <strong>€90.02</strong>. At €95 the holding is worth €2,541.25, a gain of €133.25 (5.53%).",
    },
    {
      p: "All prices in these examples are made up to show the arithmetic.",
    },

    { h2: "How averaging down changes your break-even price", id: "averaging-down" },
    {
      p: "Averaging down means buying more of something you already own after its price has fallen, which lowers your average price. Here is an example with made-up prices.",
    },
    {
      p: "You bought 100 shares at $50. The price falls to $30, so your holding shows a loss of $2,000.00 (-40.00%). To get back to your $50.00 break-even, the price would have to rise 66.67% from $30.",
    },
    {
      p: "If you buy 100 more shares at $30, you own 200 shares that cost $8,000.00, an average of <strong>$40.00</strong>. The break-even price is now $40.00, a rise of 33.33% from $30. If the price recovers to $40, the larger holding breaks even, while the original 100 shares alone would still be $1,000.00 down.",
    },
    {
      callout: "A lower average does not reduce your loss on the day you buy: right after the second purchase, the 200 shares are still $2,000.00 down. It also puts more money into the same stock. If the price falls to $25 instead of recovering, the 200 shares are $3,000.00 down, against $2,500.00 for the original 100 shares.",
      warn: true,
    },

    { h2: "Average price after buying more at a lower price", id: "table" },
    {
      p: "The average price per share if you hold 100 shares bought at an average of $50 and buy N more shares at $40 or at $30. Example prices only.",
    },
    {
      table: {
        head: ["Extra shares bought (N)", "New average if bought at $40", "New average if bought at $30"],
        rows: [
          ["0", "$50.00", "$50.00"],
          ["25", "$48.00", "$46.00"],
          ["50", "$46.67", "$43.33"],
          ["100", "$45.00", "$40.00"],
          ["200", "$43.33", "$36.67"],
          ["300", "$42.50", "$35.00"],
          ["500", "$41.67", "$33.33"],
        ],
        num: [0, 1, 2],
        note: "Each extra share pulls the average toward the new price, but by less each time: the average gets closer to $40 or $30 without ever reaching it.",
      },
    },

    { h2: "Not investment advice", id: "not-advice" },
    {
      p: "This calculator does arithmetic on the numbers you enter. It is not a recommendation to buy more of any stock or fund, or to hold or sell one. A falling price can keep falling, and a lower average price is only useful if the price recovers. Decide how much to invest in one company or fund based on your own situation, and consider speaking to a qualified financial adviser.",
    },
    {
      p: 'To see how regular investing could grow over the years at an assumed rate of return, try the <a href="/financial/investment-calculator">Investment Calculator</a>.',
    },

    { h2: "What the average price leaves out", id: "limits" },
    {
      ul: [
        "<strong>Fees and commissions.</strong> If you paid a fee on a purchase, you can add it to that row's cost by raising the price slightly (fee / shares), or leave it out to see the average price alone.",
        "<strong>Dividends.</strong> Cash dividends are not included. Reinvested dividends buy new shares, so you can add each one as a purchase.",
        "<strong>Sales and tax.</strong> The cost basis rules used for tax after a sale differ between countries and accounts. Use your broker's statement or official guidance for tax figures.",
        "<strong>Currency.</strong> Enter every price in the same currency. If you bought a foreign stock, use the prices in the currency you want the result in.",
      ],
    },
  ],
  faq: [
    {
      q: "How do I calculate my average price per share?",
      a: "Multiply the shares by the price for each purchase, add those costs together and divide by the total number of shares. 100 shares at $50 and 50 at $40 cost $7,000.00 for 150 shares, an average of $46.67.",
    },
    {
      q: "Why is my average not the average of my purchase prices?",
      a: "Because purchases of different sizes count differently. The simple average of $50 and $40 is $45.00, but if you bought 100 shares at $50 and 50 at $40 your real average is $46.67.",
    },
    {
      q: "What does averaging down mean?",
      a: "Buying more shares of a stock you own after its price has dropped, which lowers your average price. With 100 shares at $50, buying 100 more at $30 brings the average to $40.00.",
    },
    {
      q: "Is my average price my break-even price?",
      a: "Yes, before fees and taxes. If the stock trades at your average price, the holding is worth exactly what you paid for it.",
    },
    {
      q: "Can I enter fractional shares?",
      a: "Yes. Enter shares with decimals, such as 10.5 or 12.25. The calculation is the same.",
    },
    {
      q: "Should I buy more shares to lower my average?",
      a: "This calculator cannot tell you that and is not investment advice. A lower average only helps if the price recovers, and buying more increases how much you could lose if it does not.",
    },
    {
      q: "Does the calculator include fees or dividends?",
      a: "No. To include a fee, add fee / shares to that purchase's price. A reinvested dividend can be entered as another purchase.",
    },
  ],
  related: [
    "financial/investment-calculator",
    "financial/compound-interest-calculator",
    "financial/mutual-fund-calculator",
    "business/roi-calculator",
    "math/percentage-calculator",
  ],
};

export default content;
