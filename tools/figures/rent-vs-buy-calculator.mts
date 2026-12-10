// Figures for src/content/financial/rent-vs-buy-calculator.ts.
// Run: node tools/figures/rent-vs-buy-calculator.mts
// Uses the calculator's own function. Every price, rate and growth figure is
// an EXAMPLE assumption, not a forecast or market data.
import { rentVsBuy, type RentBuyInput } from "../../src/formulas/rent-vs-buy.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => (x < 0 ? "-" : "") + s + fmtNum(Math.abs(x), 0);

export const DEFAULTS: RentBuyInput = {
  homePrice: 400000,
  deposit: 80000,
  ratePct: 6,
  monthlyRent: 1800,
  years: 7,
  termYears: 30,
  homeGrowthPct: 3,
  rentIncreasePct: 3,
  investReturnPct: 5,
  buyingCostsPct: 3,
  sellingCostsPct: 6,
  ownerCostsPct: 1.5,
};

function show(label: string, i: RentBuyInput, s = "$", table = false) {
  const r = rentVsBuy(i);
  const f = r.final;
  console.log(`\n== ${label}`);
  console.log(
    `loan ${m(r.loan, s)} | payment ${s}${fmtNum(r.monthlyPayment, 2)}/mo | buying costs ${m(r.buyingCosts, s)} | break-even ${r.breakEvenYear ?? "none"}`,
  );
  console.log(
    `after ${f.year} y: rent paid ${m(f.totalRent, s)}, renter growth ${m(f.renterGrowth, s)}, renter investments ${m(f.renterInvestments, s)} -> RENT NET ${m(f.rentNetCost, s)}`,
  );
  console.log(
    `  mortgage paid ${m(f.totalMortgage, s)}, owner costs ${m(f.totalOwnerCosts, s)}, home value ${m(f.homeValue, s)}, balance ${m(f.loanBalance, s)}, selling ${m(f.sellingCosts, s)}, equity ${m(f.equity, s)}, buyer growth ${m(f.buyerGrowth, s)} -> BUY NET ${m(f.buyNetCost, s)}`,
  );
  console.log(`  ${r.buyingSaves >= 0 ? "BUYING" : "RENTING"} cheaper by ${m(Math.abs(r.buyingSaves), s)}`);
  if (table)
    for (const y of r.rows)
      console.log(
        `  y${y.year}: rent ${m(y.rent, s)} | mortgage+owner ${m(y.mortgage + y.ownerCosts, s)} | equity ${m(y.equity, s)} | rent net ${m(y.rentNetCost, s)} | buy net ${m(y.buyNetCost, s)} | ${y.buyNetCost < y.rentNetCost ? "buy" : "rent"}`,
      );
  return r;
}

show("Defaults (7 years)", DEFAULTS, "$", true);
show("Defaults over 15 years", { ...DEFAULTS, years: 15 }, "$", true);
show("Short stay: 3 years", { ...DEFAULTS, years: 3 });
show("Cheaper rent: $1,500", { ...DEFAULTS, monthlyRent: 1500 });
show("Flat home prices (0% growth)", { ...DEFAULTS, homeGrowthPct: 0 });
show("Higher investment return (7%)", { ...DEFAULTS, investReturnPct: 7 });
show("Lower mortgage rate (4.5%)", { ...DEFAULTS, ratePct: 4.5 });
show(
  "UK example: GBP 300,000, GBP 30,000 deposit, 4.5%, GBP 1,300 rent, 25-year term, 2% selling, 1% owner",
  { ...DEFAULTS, homePrice: 300000, deposit: 30000, ratePct: 4.5, monthlyRent: 1300, termYears: 25, sellingCostsPct: 2, ownerCostsPct: 1 },
  "GBP ",
  true,
);
