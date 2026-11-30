/**
 * Content pack: tax, salary-linked and retirement-planning calculators.
 * Slab tables mirror the rates hard-coded in each page's own script, so the
 * article and the tool can never drift apart silently.
 */

const related = {
  tax:      { href: '../financial/income-tax-calculator.html', icon: '📋', title: 'Income Tax', color: '' },
  hra:      { href: '../financial/hra-calculator.html', icon: '🏘️', title: 'HRA', color: 'purple' },
  gst:      { href: '../financial/gst-calculator.html', icon: '🧾', title: 'GST', color: 'orange' },
  salary:   { href: '../business/salary-calculator.html', icon: '💼', title: 'Salary', color: 'orange' },
  nps:      { href: '../financial/nps-calculator.html', icon: '🏛️', title: 'NPS', color: 'orange' },
  ret:      { href: '../financial/retirement-calculator.html', icon: '🌴', title: 'Retirement', color: 'purple' },
  ppf:      { href: '../financial/ppf-calculator.html', icon: '🛡️', title: 'PPF', color: '' },
  sip:      { href: '../financial/sip-calculator.html', icon: '📈', title: 'SIP', color: '' },
  emi:      { href: '../financial/emi-calculator.html', icon: '🧮', title: 'EMI', color: 'blue' },
  home:     { href: '../financial/home-loan-calculator.html', icon: '🏡', title: 'Home Loan', color: 'blue' },
  fd:       { href: '../financial/fd-calculator.html', icon: '🏦', title: 'Fixed Deposit', color: 'blue' },
  pct:      { href: '../math/percentage-calculator.html', icon: '％', title: 'Percentage', color: 'pink' },
};
const R = (...k) => k.map((x) => related[x]);

const RULES_CAVEAT = '<strong>Tax rules change.</strong> Slabs, deduction limits and rebate thresholds are revised in most budgets, and they differ by country. The figures here reflect the rates built into this calculator at the time of writing. Always confirm the current provisions, or speak to a qualified tax professional, before filing or making a decision based on them.';

module.exports = {
  categoryId: 'financial',
  categoryName: 'Financial Calculators',
  appCategory: 'FinanceApplication',

  pages: [

    /* ================================================== GST ============== */
    {
      file: 'financial/gst-calculator.html',
      name: 'GST Calculator',
      title: 'GST Calculator - Add or Remove GST Instantly | CalcHub',
      ogTitle: 'GST Calculator - Add or Remove GST Instantly',
      description: 'Free GST calculator to add or remove GST at 5%, 12%, 18% or 28%. See the base amount, CGST, SGST and total with a clear breakdown.',
      keywords: 'GST calculator, GST inclusive calculator, GST exclusive calculator, CGST SGST calculator, reverse GST calculator, add GST, remove GST',
      features: 'Add GST and remove GST modes, 5/12/18/28 percent rates, CGST and SGST split',
      howto: [
        { name: 'Enter the amount', text: 'Type the amount you want to calculate GST on.' },
        { name: 'Choose the GST rate', text: 'Select the slab that applies to the goods or service: 5, 12, 18 or 28 percent.' },
        { name: 'Choose add or remove', text: 'Pick Add GST if your amount excludes tax, or Remove GST if the amount already includes it.' },
        { name: 'Read the breakdown', text: 'The calculator shows the base amount, the CGST and SGST halves, the total GST and the final total.' },
      ],
      body: [
        { h2: 'What is GST?', id: 'what' },
        { lead: 'GST (Goods and Services Tax) is a single indirect tax applied to the supply of goods and services, replacing a patchwork of earlier central and state taxes. It is charged as a percentage of the value of the supply, and it is ultimately borne by the final consumer.' },
        { p: 'Two calculations come up constantly in practice. The first is <em>adding</em> GST: you know the pre-tax price and need the amount to invoice. The second is <em>removing</em> GST, sometimes called reverse GST: you know the total that was charged and need to split it back into base value and tax - which is what you need for accounting entries and input tax credit. This calculator does both.' },

        { takeaways: [
          'Add GST: Total = Amount × (1 + rate). Remove GST: Base = Amount ÷ (1 + rate).',
          'The common slabs are 5%, 12%, 18% and 28%.',
          'For a supply within one state, GST splits equally into CGST and SGST.',
          'For a supply between states, the same total is charged as a single IGST.',
          'Removing GST is not the same as subtracting the percentage - that is the most common mistake.',
        ] },

        { h2: 'How to use this GST calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter the amount.</strong> This is either the pre-tax value or the tax-inclusive total, depending on the mode you choose next.',
          '<strong>Select the GST rate</strong> applicable to the product or service.',
          '<strong>Choose the calculation type.</strong> <em>Add GST</em> treats your figure as exclusive of tax; <em>Remove GST</em> treats it as already including tax.',
          '<strong>Read the split.</strong> The result shows the base amount, CGST, SGST, total GST and the final total.',
        ] },

        { h2: 'GST formulas', id: 'formula' },
        { h3: 'Adding GST (amount excludes tax)' },
        { formula: 'GST = Amount × Rate ÷ 100<br>Total = Amount + GST', where: [
          'Use this when quoting or invoicing from a pre-tax price.',
        ] },
        { h3: 'Removing GST (amount includes tax)' },
        { formula: 'Base = Amount ÷ (1 + Rate ÷ 100)<br>GST = Amount - Base', where: [
          'Use this to extract the tax from a tax-inclusive total.',
        ] },
        { callout: '<strong>The most common GST mistake.</strong> To remove 18% GST from 1,180, people subtract 18% and get 967.60. That is wrong. The correct base is 1,180 ÷ 1.18 = 1,000, and the GST is 180. Subtracting the percentage takes it off the <em>larger</em> figure, so it always removes too much.', warn: true },

        { h2: 'Worked examples', id: 'examples' },
        { h3: 'Adding GST' },
        { ul: [
          'Base amount: 1,000 at 18%',
          'GST = 1,000 × 0.18 = <strong>180</strong> (CGST 90 + SGST 90)',
          'Total invoice = <strong>1,180</strong>',
        ] },
        { h3: 'Removing GST' },
        { ul: [
          'Tax-inclusive total: 5,000 at 18%',
          'Base = 5,000 ÷ 1.18 = <strong>4,237.29</strong>',
          'GST = 5,000 - 4,237.29 = <strong>762.71</strong> (CGST 381.36 + SGST 381.36)',
        ] },

        { h2: 'GST on 1,000 at each rate', id: 'rates' },
        { table: {
          head: ['GST rate', 'GST amount', 'CGST', 'SGST', 'Total payable'],
          num: [1, 2, 3, 4],
          rows: [
            ['5%', '50.00', '25.00', '25.00', '1,050.00'],
            ['12%', '120.00', '60.00', '60.00', '1,120.00'],
            ['18%', '180.00', '90.00', '90.00', '1,180.00'],
            ['28%', '280.00', '140.00', '140.00', '1,280.00'],
          ],
          note: 'On an inter-state supply the same total is charged as a single IGST line rather than being split into CGST and SGST.',
        } },

        { h2: 'CGST, SGST, IGST and UTGST', id: 'components' },
        { table: {
          head: ['Component', 'Full name', 'When it applies', 'Who collects it'],
          rows: [
            ['CGST', 'Central GST', 'Supply within a single state', 'Central government'],
            ['SGST', 'State GST', 'Supply within a single state', 'That state'],
            ['IGST', 'Integrated GST', 'Supply between two states', 'Centre, then apportioned'],
            ['UTGST', 'Union Territory GST', 'Supply within a union territory', 'That union territory'],
          ],
          note: 'The total rate is the same either way. An 18% intra-state supply is 9% CGST plus 9% SGST; the same supply across states is a single 18% IGST.',
        } },

        { h2: 'Which rate applies to what?', id: 'slabs' },
        { ul: [
          '<strong>Nil / exempt</strong> - most unbranded staple foods, fresh produce, and certain essential services.',
          '<strong>5%</strong> - common household necessities, transport services and economy items.',
          '<strong>12%</strong> - processed foods, business-class travel and a range of everyday goods.',
          '<strong>18%</strong> - the broadest slab, covering most services, electronics and industrial goods.',
          '<strong>28%</strong> - luxury and demerit goods, often with an additional cess.',
        ] },
        { callout: 'Rate classification is decided by HSN or SAC code, not by intuition, and rates are revised at GST Council meetings. Always confirm the current rate for your specific HSN/SAC code before invoicing.' },

        { h2: 'Input tax credit, briefly', id: 'itc' },
        { p: 'A registered business does not bear GST on its own purchases. It collects GST on sales (output tax), claims credit for GST paid on business inputs (input tax credit), and pays only the difference to the government.' },
        { ul: [
          'Output GST collected on sales: 18,000',
          'Input GST paid on purchases: 12,000',
          'Net GST payable: <strong>6,000</strong>',
        ] },
        { p: 'This is precisely why the reverse-GST calculation matters: to claim credit you need the tax component separated correctly out of every tax-inclusive figure you record.' },
      ],
      faq: [
        { q: 'How do I calculate GST on an amount?', a: 'To add GST, multiply the amount by the rate and add it: GST = Amount × Rate ÷ 100, and Total = Amount + GST. For example, 1,000 at 18 percent gives 180 of GST and a total of 1,180.' },
        { q: 'How do I remove GST from a total?', a: 'Divide the tax-inclusive total by one plus the rate: Base = Amount ÷ (1 + Rate ÷ 100). Removing 18 percent from 1,180 gives 1,180 ÷ 1.18 = 1,000, so the GST is 180. Do not subtract 18 percent from the total - that removes too much.' },
        { q: 'What are the GST slabs?', a: 'The main rates are 5, 12, 18 and 28 percent, with a nil rate for exempt items and an additional cess on some luxury and demerit goods. The correct rate is determined by the HSN or SAC code of the item, and rates are revised at GST Council meetings.' },
        { q: 'What is the difference between CGST, SGST and IGST?', a: 'On a supply within one state the tax splits equally into Central GST and State GST, so 18 percent becomes 9 percent CGST plus 9 percent SGST. On a supply between states the same 18 percent is charged as a single Integrated GST. The total the customer pays is identical.' },
        { q: 'What does GST inclusive mean?', a: 'A GST-inclusive price already contains the tax, so nothing further is added at checkout. A GST-exclusive price is before tax, and GST is added on top. Use the Remove GST mode for inclusive figures and the Add GST mode for exclusive ones.' },
        { q: 'Is GST calculated on the discounted price?', a: 'Yes. GST is charged on the transaction value, so a discount shown on the face of the invoice reduces the taxable value before tax is applied. Discounts given after the sale only reduce taxable value if specific conditions are met.' },
        { q: 'What is input tax credit?', a: 'Input tax credit lets a registered business offset the GST it paid on purchases against the GST it collected on sales, so it remits only the difference. This is why GST is a tax on value added rather than a tax charged repeatedly at every stage.' },
        { q: 'Do I need to register for GST?', a: 'Registration becomes mandatory once turnover crosses a prescribed threshold, which differs for goods and services and by state, and is compulsory regardless of turnover in certain cases such as inter-state supply or e-commerce sales. Check the current thresholds for your situation.' },
        { q: 'Does this calculator handle cess?', a: 'No. It computes the standard GST at the rate you select and splits it into CGST and SGST. Compensation cess applies to a limited set of luxury and demerit goods at item-specific rates and needs to be added separately.' },
      ],
      related: R('tax', 'hra', 'salary', 'pct', 'emi', 'fd', 'sip', 'ppf'),
    },

    /* ================================================== HRA ============== */
    {
      file: 'financial/hra-calculator.html',
      name: 'HRA Calculator',
      title: 'HRA Calculator - House Rent Allowance Exemption | CalcHub',
      ogTitle: 'HRA Calculator - House Rent Allowance Exemption',
      description: 'Free HRA exemption calculator under Section 10(13A). Enter basic salary, HRA received and rent paid to see your exempt and taxable HRA instantly.',
      keywords: 'HRA calculator, HRA exemption calculator, house rent allowance, section 10 13A, HRA tax exemption, metro non metro HRA',
      features: 'Three-rule HRA exemption, metro and non-metro rates, taxable HRA breakdown',
      howto: [
        { name: 'Enter your basic salary', text: 'Use annual basic salary, plus dearness allowance if it counts towards retirement benefits.' },
        { name: 'Enter the HRA received', text: 'Type the total house rent allowance your employer paid you for the year.' },
        { name: 'Enter the rent paid', text: 'Type the total rent you actually paid during the year.' },
        { name: 'Select your city type', text: 'Choose metro or non-metro, which changes the third rule from 50 to 40 percent.' },
        { name: 'Read the exemption', text: 'The calculator shows all three rule amounts, the exempt HRA (the lowest of the three) and the taxable balance.' },
      ],
      body: [
        { h2: 'What is HRA exemption?', id: 'what' },
        { lead: 'House Rent Allowance is a salary component paid to employees who rent their home. Under Section 10(13A) of the Indian Income Tax Act, part of that allowance can be exempt from tax - but only if you actually pay rent, and only up to a limit set by three simultaneous tests.' },
        { p: 'The exemption is the <em>lowest</em> of three amounts. This trips people up constantly: receiving a large HRA does not by itself give you a large exemption, and neither does paying a high rent. All three tests apply at once, and the smallest one wins.' },
        { p: 'HRA exemption is available under the old tax regime. If you opt for the new regime, this particular exemption is generally not available - which is one of the main things to weigh when choosing between regimes.' },

        { takeaways: [
          'Exempt HRA is the lowest of three amounts, not whichever is most favourable.',
          'The three tests are: actual HRA received; rent paid minus 10% of salary; and 50% (metro) or 40% (non-metro) of salary.',
          '"Salary" here means basic pay plus dearness allowance that counts for retirement benefits.',
          'If you pay no rent, the exemption is zero regardless of how much HRA you receive.',
          'HRA exemption is an old-regime benefit and is generally unavailable under the new regime.',
        ] },

        { h2: 'How to use this HRA calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter annual basic salary.</strong> Use basic pay, not gross CTC - this is the single most common input error.',
          '<strong>Add dearness allowance</strong> only if it forms part of your retirement benefits. Leave it at zero if it does not apply.',
          '<strong>Enter total HRA received</strong> for the year, as shown in your salary structure.',
          '<strong>Enter total rent actually paid</strong> for the year.',
          '<strong>Select metro or non-metro.</strong> For this purpose, metro means Mumbai, Delhi, Kolkata or Chennai only.',
          '<strong>Compare the three rule amounts</strong> shown in the result panel - the smallest is your exemption.',
        ] },

        { h2: 'The three-rule HRA formula', id: 'formula' },
        { formula: 'Exempt HRA = the LOWEST of these three', where: [
          '1. Actual HRA received from your employer',
          '2. Rent paid - 10% of (Basic + DA)',
          '3. 50% of (Basic + DA) if metro, else 40% of (Basic + DA)',
        ] },
        { p: 'Whatever is left over - HRA received minus the exempt portion - is added to your taxable salary.' },
        { callout: '<strong>Why rule 2 can be zero or negative.</strong> If your rent is less than 10% of your salary, rule 2 produces zero (or a negative number, treated as zero), and your exemption is zero no matter how generous the HRA component is. The rule exists to ensure the benefit only goes to people whose rent is a meaningful share of income.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'Basic salary 6,00,000 a year, no DA, HRA received 2,40,000, rent paid 2,40,000, living in a metro city:' },
        { table: {
          head: ['Rule', 'Calculation', 'Amount'],
          num: [2],
          rows: [
            ['1. Actual HRA received', '-', '2,40,000'],
            ['2. Rent - 10% of salary', '2,40,000 - 60,000', '1,80,000'],
            ['3. 50% of salary (metro)', '50% × 6,00,000', '3,00,000'],
          ],
          note: 'The lowest is rule 2, so exempt HRA is 1,80,000 and the remaining 60,000 of HRA is taxable.',
        } },
        { p: 'Change nothing except the city - move to a non-metro - and rule 3 becomes 2,40,000. Rule 2 is still the lowest at 1,80,000, so the exemption is unchanged. That is a useful illustration: the metro/non-metro distinction only matters when rule 3 is the binding constraint.' },

        { h2: 'How rent paid changes the exemption', id: 'sensitivity' },
        { p: 'Same 6,00,000 basic and 2,40,000 HRA, metro city:' },
        { table: {
          head: ['Annual rent paid', 'Rule 2 amount', 'Exempt HRA', 'Taxable HRA'],
          num: [1, 2, 3],
          rows: [
            ['0', '0', '0', '2,40,000'],
            ['60,000', '0', '0', '2,40,000'],
            ['1,20,000', '60,000', '60,000', '1,80,000'],
            ['2,40,000', '1,80,000', '1,80,000', '60,000'],
            ['3,00,000', '2,40,000', '2,40,000', '0'],
            ['5,00,000', '4,40,000', '2,40,000', '0'],
          ],
          note: 'Beyond a rent of 3,00,000 the exemption stops growing, because rule 1 - the HRA you actually received - becomes the binding limit.',
        } },

        { h2: 'Documents and conditions', id: 'documents' },
        { ul: [
          '<strong>Rent receipts</strong> for the period claimed, which employers usually collect before the year end.',
          '<strong>A rent agreement,</strong> often requested for larger claims.',
          '<strong>The landlord\'s PAN</strong> is generally required once annual rent exceeds a prescribed threshold.',
          '<strong>You must not own the home you live in.</strong> HRA is for rented accommodation only.',
          '<strong>Rent must genuinely be paid,</strong> ideally by bank transfer so there is a verifiable trail.',
          '<strong>Paying rent to a family member is allowed</strong> if the arrangement is genuine, the property is actually theirs, and they declare the income - but such claims attract scrutiny.',
        ] },

        { h2: 'HRA and home loan together', id: 'home-loan' },
        { p: 'You can claim HRA exemption and home loan deductions in the same year, provided the facts support both. The usual valid situations are:' },
        { ul: [
          'You own a home in one city but work and rent in another.',
          'Your owned property is genuinely let out while you rent elsewhere.',
          'Your owned home is under construction and not yet habitable.',
        ] },
        { p: 'What you cannot do is live in your own home and simultaneously claim HRA for it. Use the <a href="../financial/home-loan-calculator.html">home loan calculator</a> to work out the interest component of your EMI for the corresponding deduction.' },
        { callout: RULES_CAVEAT },
      ],
      faq: [
        { q: 'How is HRA exemption calculated?', a: 'HRA exemption is the lowest of three amounts: the actual HRA received; the rent paid minus 10 percent of basic salary plus dearness allowance; and 50 percent of basic plus DA for metro cities or 40 percent for non-metro. Whatever HRA is left after the exemption is added to taxable salary.' },
        { q: 'Which cities count as metro for HRA?', a: 'For HRA purposes only four cities are treated as metro: Mumbai, Delhi, Kolkata and Chennai. Every other city, including Bengaluru, Hyderabad and Pune, is treated as non-metro and uses the 40 percent rate in the third rule.' },
        { q: 'Can I claim HRA if I live with my parents?', a: 'Yes, if the arrangement is genuine. You must actually pay rent to a parent who owns the property, ideally by bank transfer, and they must declare that rent as income in their own return. Claims of this kind are legitimate but do attract scrutiny, so keep proper documentation.' },
        { q: 'Can I claim HRA and a home loan deduction together?', a: 'Yes, when the facts support both - for example if you own a home in one city while renting in another for work, or your owned property is let out, or it is still under construction. You cannot claim HRA for a home you own and live in.' },
        { q: 'Is HRA exemption available in the new tax regime?', a: 'Generally no. HRA exemption under Section 10(13A) is an old-regime benefit. If you opt for the new regime you usually forgo it, which is a key factor when comparing the two. Use the income tax calculator to see which regime leaves you better off.' },
        { q: 'What if I pay no rent?', a: 'Then rule two produces zero and your exemption is zero, no matter how large the HRA component of your salary is. The entire HRA you receive becomes taxable.' },
        { q: 'Do I need my landlord PAN to claim HRA?', a: 'Once annual rent crosses a prescribed threshold, employers are generally required to collect the landlord PAN before allowing the exemption. Below that threshold, rent receipts are usually sufficient. Requirements can change, so check what your employer asks for.' },
        { q: 'Does HRA use basic salary or gross salary?', a: 'Basic salary, plus dearness allowance where the DA forms part of retirement benefits. It does not use gross salary or CTC. Using gross salary by mistake inflates rules two and three and produces a much larger exemption than you are entitled to.' },
        { q: 'What if my employer does not pay HRA?', a: 'Section 10(13A) requires an HRA component in your salary. If there is none, a separate deduction for rent paid may be available under Section 80GG, subject to its own conditions and much lower limits, provided neither you nor your family owns a home at your place of work.' },
      ],
      related: R('tax', 'salary', 'home', 'gst', 'emi', 'ppf', 'nps', 'sip'),
    },

    /* ================================================== INCOME TAX ======= */
    {
      file: 'financial/income-tax-calculator.html',
      name: 'Income Tax Calculator',
      title: 'Income Tax Calculator - New vs Old Regime | CalcHub',
      ogTitle: 'Income Tax Calculator - New vs Old Regime',
      description: 'Free income tax calculator comparing the new and old regime. Enter income and deductions to see tax, cess and which regime saves you more money.',
      keywords: 'income tax calculator, new vs old regime, tax calculator India, income tax slabs, 87A rebate, tax saving calculator, standard deduction',
      features: 'New and old regime side by side, standard deduction, 87A rebate with marginal relief, 4 percent cess, senior citizen slabs',
      howto: [
        { name: 'Enter your annual income', text: 'Type your gross salary or CTC for the year.' },
        { name: 'Add any other income', text: 'Include interest, rental and other taxable income.' },
        { name: 'Select your age group', text: 'Senior and super senior citizens get a higher basic exemption under the old regime.' },
        { name: 'Enter old regime deductions', text: 'Fill in 80C, 80D, HRA exemption and home loan interest if you plan to use the old regime.' },
        { name: 'Compare the two regimes', text: 'The calculator shows tax under both regimes, the cess on each, and which one leaves you paying less.' },
      ],
      body: [
        { h2: 'What this income tax calculator does', id: 'what' },
        { lead: 'This calculator works out your income tax under both the new and the old regime at the same time, applies the standard deduction, the Section 87A rebate and the 4% health and education cess, and tells you which regime costs you less.' },
        { p: 'That side-by-side comparison is the whole point. The new regime offers lower slab rates but strips out almost every deduction and exemption. The old regime keeps the deductions but taxes at higher rates. Which one wins depends entirely on how much you actually claim - and the crossover point is different for every taxpayer.' },

        { takeaways: [
          'The new regime has lower rates and a higher standard deduction but almost no deductions.',
          'The old regime keeps 80C, 80D, HRA and home loan interest, but taxes at higher rates.',
          'The Section 87A rebate can reduce tax to zero up to a threshold, with marginal relief just above it.',
          'A 4% health and education cess is added on top of the computed tax in both regimes.',
          'The more deductions you genuinely claim, the more likely the old regime wins.',
        ] },

        { h2: 'How to use this calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter annual income.</strong> Use gross salary or CTC before deductions.',
          '<strong>Add other income</strong> such as bank interest, rental income or freelance earnings.',
          '<strong>Pick your age group.</strong> The old regime gives senior and super senior citizens a higher basic exemption limit.',
          '<strong>Fill in your deductions.</strong> These only affect the old regime column, so enter what you can realistically claim, not the maximum permitted.',
          '<strong>Read the comparison.</strong> The panel shows tax under each regime with cess, and names the cheaper option along with the saving.',
        ] },

        { h2: 'New regime slabs used here', id: 'new-slabs' },
        { p: 'The new regime applies a standard deduction to salary income and then taxes the balance:' },
        { table: {
          head: ['Taxable income', 'Rate'],
          rows: [
            ['Up to 4,00,000', 'Nil'],
            ['4,00,001 - 8,00,000', '5%'],
            ['8,00,001 - 12,00,000', '10%'],
            ['12,00,001 - 16,00,000', '15%'],
            ['16,00,001 - 20,00,000', '20%'],
            ['20,00,001 - 24,00,000', '25%'],
            ['Above 24,00,000', '30%'],
          ],
          note: 'A Section 87A rebate makes tax nil where taxable income is within the rebate threshold, with marginal relief in the band just above it. A 4% cess is then added to any remaining tax.',
        } },

        { h2: 'Old regime slabs used here', id: 'old-slabs' },
        { table: {
          head: ['Taxable income', 'Below 60', 'Senior (60-79)', 'Super senior (80+)'],
          rows: [
            ['Up to 2,50,000', 'Nil', 'Nil', 'Nil'],
            ['2,50,001 - 3,00,000', '5%', 'Nil', 'Nil'],
            ['3,00,001 - 5,00,000', '5%', '5%', 'Nil'],
            ['5,00,001 - 10,00,000', '20%', '20%', '20%'],
            ['Above 10,00,000', '30%', '30%', '30%'],
          ],
          note: 'The old regime also allows a standard deduction on salary, plus the deductions you enter in the form. A 4% cess applies here too.',
        } },

        { h2: 'Which regime should you choose?', id: 'which-regime' },
        { p: 'There is no universal answer - it depends on the total deductions you actually claim. The logic is straightforward:' },
        { ul: [
          '<strong>The old regime wins</strong> when your genuine deductions are large: a full 80C, meaningful health insurance under 80D, a real HRA exemption, and home loan interest.',
          '<strong>The new regime wins</strong> when you claim little or nothing: no home loan, no rent, minimal investments earmarked for tax saving.',
          '<strong>It is close in the middle,</strong> and the only reliable way to decide is to run your actual numbers - which is what the comparison panel above is for.',
        ] },
        { callout: '<strong>Do not invest purely to win the comparison.</strong> Locking money into a product you would not otherwise choose, in order to claim a deduction, often costs more in flexibility and poor returns than the tax it saves. Claim deductions for things you were going to do anyway.' },

        { h2: 'The main old-regime deductions', id: 'deductions' },
        { table: {
          head: ['Section', 'Covers', 'Notes'],
          rows: [
            ['80C', 'PF, PPF, ELSS, life insurance premium, principal on a home loan, tuition fees', 'Subject to a combined annual cap'],
            ['80D', 'Health insurance premiums for self, family and parents', 'Higher limit where parents are senior citizens'],
            ['10(13A)', 'HRA exemption on rent paid', 'Computed by the three-rule test - see the HRA calculator'],
            ['24(b)', 'Interest on a home loan', 'Capped for a self-occupied property'],
            ['80CCD(1B)', 'Additional NPS contribution', 'Over and above the 80C cap'],
            ['80TTA / 80TTB', 'Interest on savings deposits', 'A higher limit applies to senior citizens'],
            ['80E', 'Interest on an education loan', 'No upper cap, but time-limited'],
            ['80G', 'Donations to eligible institutions', 'Rate of deduction varies by institution'],
          ],
          note: 'Limits and eligibility change with each budget. This calculator applies caps to the 80C, 80D and Section 24 fields as you type.',
        } },

        { h2: 'How the tax is actually computed', id: 'computation' },
        { steps: [
          '<strong>Add up gross income</strong> - salary plus other income.',
          '<strong>Subtract the standard deduction,</strong> and under the old regime any other deductions you claim, to get taxable income.',
          '<strong>Apply the slab rates</strong> progressively. Only the income within each band is taxed at that band\'s rate - moving into a higher slab never reduces your take-home pay.',
          '<strong>Apply the Section 87A rebate</strong> if taxable income is within the threshold, including marginal relief just above it.',
          '<strong>Add 4% health and education cess</strong> on the tax after rebate.',
        ] },
        { callout: '<strong>Slabs are marginal, not cliff-edged.</strong> If you cross into the 30% band, only the portion above that threshold is taxed at 30% - not your whole income. A pay rise can never leave you worse off because of a slab change.' },

        { h2: 'What this calculator does not cover', id: 'limits' },
        { ul: [
          '<strong>Surcharge</strong> on very high incomes, which applies above prescribed thresholds.',
          '<strong>Capital gains,</strong> which are taxed under their own rules and rates rather than at slab rates.',
          '<strong>Business and professional income</strong> with presumptive taxation or depreciation.',
          '<strong>Foreign income, relief for double taxation, and clubbing provisions.</strong>',
          '<strong>Advance tax scheduling, TDS already deducted, and interest for late payment.</strong>',
        ] },
        { callout: RULES_CAVEAT },
      ],
      faq: [
        { q: 'Which is better, the new or the old tax regime?', a: 'It depends entirely on how much you claim in deductions. The old regime usually wins when you have a full 80C, meaningful health insurance, a real HRA exemption and home loan interest. The new regime usually wins when you claim little or nothing. Enter your actual figures above and the calculator names the cheaper option.' },
        { q: 'How is income tax calculated?', a: 'Add up gross income, subtract the standard deduction and any other deductions you are entitled to, then apply the slab rates progressively to the remaining taxable income. Apply the Section 87A rebate if you qualify, and add 4 percent health and education cess to whatever tax remains.' },
        { q: 'What is the Section 87A rebate?', a: 'A rebate that reduces tax to nil when taxable income falls within a prescribed threshold. Just above that threshold, marginal relief limits the tax to roughly the amount by which income exceeds the threshold, so that crossing it by a small amount does not create a disproportionate tax bill.' },
        { q: 'Does moving into a higher tax slab reduce my take-home pay?', a: 'No. Slabs are marginal, which means only the income inside each band is taxed at that band rate. If you cross into the 30 percent band, only the portion above the threshold is taxed at 30 percent. A pay rise always leaves you with more money after tax.' },
        { q: 'What is the standard deduction?', a: 'A flat deduction from salary income that requires no proof or documentation. It is available under both regimes, and the amount allowed under the new regime is higher, which is part of why the new regime can win even without other deductions.' },
        { q: 'What is the 4 percent cess?', a: 'A health and education cess charged at 4 percent of the income tax computed after any rebate. It applies under both regimes and is included in the totals shown by this calculator.' },
        { q: 'Can I switch between the regimes each year?', a: 'Salaried taxpayers without business income can generally choose the regime afresh each year when filing. Taxpayers with business or professional income face tighter restrictions on switching back once they have opted out. Confirm the current rules for your situation before assuming flexibility.' },
        { q: 'Are HRA and home loan interest allowed in the new regime?', a: 'Generally no. The new regime removes most exemptions and deductions, including HRA under Section 10(13A), 80C and home loan interest on a self-occupied property, in exchange for lower slab rates and a higher standard deduction.' },
        { q: 'Does this calculator include surcharge and capital gains?', a: 'No. It computes tax on ordinary income at slab rates with the standard deduction, the 87A rebate and cess. Surcharge on very high incomes, capital gains taxed at their own rates, and presumptive business income are outside its scope.' },
        { q: 'Do senior citizens get a different tax treatment?', a: 'Under the old regime, yes - senior citizens aged 60 to 79 and super senior citizens aged 80 and above get a higher basic exemption limit, which this calculator applies when you select the age group. The new regime uses the same slabs for all age groups.' },
      ],
      related: R('hra', 'salary', 'gst', 'nps', 'ppf', 'home', 'sip', 'fd'),
    },

    /* ================================================== NPS ============== */
    {
      file: 'financial/nps-calculator.html',
      name: 'NPS Calculator',
      title: 'NPS Calculator - Pension Corpus &amp; Monthly Pension | CalcHub',
      ogTitle: 'NPS Calculator - Pension Corpus &amp; Monthly Pension',
      description: 'Free NPS calculator. Estimate your National Pension System corpus at 60, the lumpsum you can withdraw and the monthly pension your annuity will pay.',
      keywords: 'NPS calculator, national pension system calculator, NPS pension calculator, NPS corpus calculator, NPS annuity, retirement pension',
      features: 'Monthly contribution plus existing lumpsum corpus, annuity split, estimated monthly pension',
      howto: [
        { name: 'Enter your monthly contribution', text: 'Type the amount you will pay into the NPS account each month.' },
        { name: 'Add any existing corpus', text: 'If you already hold an NPS balance, enter it as a lumpsum so it is compounded alongside your contributions.' },
        { name: 'Enter your current age', text: 'The calculator runs contributions from this age until 60.' },
        { name: 'Set the expected return', text: 'Enter the annual return you expect from your chosen asset mix.' },
        { name: 'Set the annuity share and rate', text: 'Choose how much of the corpus buys an annuity and the annuity rate, to see the estimated monthly pension.' },
      ],
      body: [
        { h2: 'What is the National Pension System?', id: 'what' },
        { lead: 'The National Pension System (NPS) is a government-regulated retirement scheme in India. You contribute during your working life, the money is invested across equity and debt funds of your choosing, and at 60 the accumulated corpus is split: part is withdrawn as a lumpsum, and the rest must buy an annuity that pays you a monthly pension for life.' },
        { p: 'That compulsory annuity is what distinguishes NPS from an ordinary mutual fund. It is designed to stop retirees from spending their corpus too quickly, at the cost of locking a large share of it into a product whose payout rate is fixed at the moment of purchase.' },
        { p: 'This calculator projects the corpus you will have at 60 from your monthly contributions and any balance you already hold, then shows how it divides between the withdrawable lumpsum and the annuity, and what monthly pension that annuity might produce.' },

        { takeaways: [
          'NPS runs to age 60, when the corpus splits between a lumpsum and a compulsory annuity.',
          'A minimum share of the corpus must be used to buy the annuity; the rest can be withdrawn.',
          'Starting early matters enormously - the last decade of contributions compounds the least.',
          'The pension figure depends on annuity rates at retirement, which nobody can know in advance.',
          'NPS offers a tax deduction over and above the ordinary 80C limit.',
        ] },

        { h2: 'How to use this NPS calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter your monthly contribution.</strong> Include both your own and, if applicable, your employer\'s share.',
          '<strong>Enter any existing NPS corpus.</strong> This lumpsum is compounded to age 60 alongside your monthly contributions, so the projection reflects where you actually stand today.',
          '<strong>Enter your current age.</strong> Contributions run from here to 60.',
          '<strong>Set the expected return</strong> based on your asset allocation - an equity-heavy mix justifies a higher figure than a debt-heavy one.',
          '<strong>Set the annuity share.</strong> The regulatory minimum is 40%; using more raises your pension but lowers the lumpsum.',
          '<strong>Set the annuity rate</strong> to model what an insurer might pay. This is the least predictable input in the whole calculation.',
        ] },

        { h2: 'How the projection works', id: 'formula' },
        { p: 'Your monthly contributions are treated as a series of payments, each compounding for the months remaining until you turn 60, while any existing balance compounds for the whole period:' },
        { formula: 'Corpus = P × [((1 + r)<sup>n</sup> - 1) / r] × (1 + r) + C × (1 + R)<sup>y</sup>', where: [
          'P = Monthly contribution',
          'C = Existing NPS corpus (the lumpsum you already hold)',
          'r = Monthly return = Annual return ÷ 12 ÷ 100',
          'R = Annual return ÷ 100',
          'n = Months remaining to age 60',
          'y = Years remaining to age 60',
        ] },
        { p: 'At 60 the corpus is divided. The annuity share buys a pension; the balance is withdrawn. The estimated monthly pension is simply the annuity amount multiplied by the annuity rate, divided by twelve.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'Contributing 5,000 a month from age 30 to 60, at an expected 10% return, with no existing balance:' },
        { ul: [
          'Total contributed = 5,000 × 360 = <strong>18,00,000</strong>',
          'Corpus at 60 ≈ <strong>1,13,96,627</strong>',
          'Growth ≈ <strong>95,96,627</strong>',
          'Annuity at 40% ≈ 45,58,651 to  estimated pension at 6% ≈ <strong>22,793 per month</strong>',
          'Lumpsum withdrawn at 60 ≈ <strong>68,37,976</strong>',
        ] },

        { h2: 'Why starting age dominates everything', id: 'start-age' },
        { p: 'The same 5,000 a month at 10%, started at different ages:' },
        { table: {
          head: ['Start age', 'Years to 60', 'Total contributed', 'Corpus at 60'],
          num: [2, 3],
          rows: [
            ['25', '35', '21,00,000', '1,91,41,384'],
            ['30', '30', '18,00,000', '1,13,96,627'],
            ['35', '25', '15,00,000', '66,89,452'],
            ['40', '20', '12,00,000', '38,28,485'],
            ['45', '15', '9,00,000', '20,89,621'],
          ],
          note: 'Starting at 25 instead of 35 means contributing 6,00,000 more in total - and ending with roughly 1.24 crore more.',
        } },
        { callout: '<strong>Read that table again.</strong> The five years between starting at 25 and starting at 30 are worth more than the entire contribution made by someone who starts at 45. In a compounding system, early money is not slightly better - it is categorically different.' },

        { h2: 'The annuity decision', id: 'annuity' },
        { p: 'At 60 you must use at least the regulatory minimum share of the corpus to buy an annuity. Raising that share increases your guaranteed lifetime income but reduces the lumpsum you control.' },
        { table: {
          head: ['Annuity share', 'Annuity purchased', 'Lumpsum withdrawn', 'Monthly pension at 6%'],
          num: [1, 2, 3],
          rows: [
            ['40% (minimum)', '45,58,651', '68,37,976', '22,793'],
            ['50%', '56,98,314', '56,98,314', '28,492'],
            ['75%', '85,47,470', '28,49,157', '42,737'],
            ['100%', '1,13,96,627', '0', '56,983'],
          ],
          note: 'Based on the 1,13,96,627 corpus from the example above. Actual annuity rates depend on the insurer, the annuity type and prevailing interest rates at the time of purchase.',
        } },
        { p: 'Annuity types differ in important ways: a simple life annuity pays the most but stops when you die; a joint-life annuity continues for your spouse at a lower rate; a return-of-purchase-price annuity returns the capital to your nominee but pays the least. There is no best option, only the one that matches your circumstances.' },

        { h2: 'Tiers, asset choice and tax', id: 'structure' },
        { ul: [
          '<strong>Tier I</strong> is the main retirement account, with the lock-in and withdrawal rules described here, and the tax benefits attached.',
          '<strong>Tier II</strong> is a voluntary, liquid account with no lock-in and generally no tax benefit - closer to an ordinary investment account.',
          '<strong>Active choice</strong> lets you set your own split across equity, corporate bonds and government securities, subject to an age-linked cap on equity.',
          '<strong>Auto choice</strong> follows a lifecycle path that reduces equity automatically as you get older.',
          '<strong>Tax</strong> - contributions attract a deduction, including an additional amount over the ordinary 80C limit, and a portion of the final lumpsum is exempt. Pension income from the annuity is taxable as income.',
        ] },
        { callout: RULES_CAVEAT },
      ],
      faq: [
        { q: 'What is an NPS calculator?', a: 'An NPS calculator estimates the retirement corpus you will accumulate in the National Pension System by age 60, based on your monthly contribution, any existing balance, your expected return and your current age. It then splits that corpus into the withdrawable lumpsum and the annuity, and estimates the monthly pension.' },
        { q: 'How is the NPS corpus calculated?', a: 'Monthly contributions are compounded as an annuity, with each contribution growing for the months remaining until you turn 60, while any existing balance is compounded for the whole remaining period. The two are added together to give the corpus at 60.' },
        { q: 'Can I include an existing NPS balance?', a: 'Yes. Enter it in the existing corpus field and the calculator compounds that lumpsum to age 60 at your expected return, alongside your future monthly contributions. This gives a realistic projection rather than one that assumes you are starting from zero.' },
        { q: 'How much of the NPS corpus must buy an annuity?', a: 'At least 40 percent of the corpus must be used to purchase an annuity at 60, with the remainder available as a lumpsum. You may choose to annuitise more than the minimum, which raises your monthly pension but reduces the amount you keep control of.' },
        { q: 'What monthly pension will I get from NPS?', a: 'It depends on the annuity amount and the annuity rate available when you retire. As a rough guide, an annuity of 45,58,651 at a 6 percent rate produces about 22,793 a month. Because annuity rates move with interest rates, the pension figure is the least predictable part of any NPS projection.' },
        { q: 'What return should I assume for NPS?', a: 'It depends on your asset allocation. An equity-heavy active choice might justify 10 to 12 percent, a balanced mix 9 to 10 percent, and a debt-heavy allocation 7 to 8 percent. NPS caps the equity share by age, so very high assumptions become unrealistic as you approach 60.' },
        { q: 'What is the difference between NPS Tier I and Tier II?', a: 'Tier I is the retirement account, with a lock-in until 60, the compulsory annuity at maturity, and the tax benefits. Tier II is a voluntary account with no lock-in and free withdrawals, but generally no tax benefit - it behaves more like an ordinary investment account.' },
        { q: 'Can I withdraw from NPS before 60?', a: 'Partial withdrawals are permitted after a minimum number of years for specific purposes such as higher education, marriage, buying a home or serious illness, subject to a cap on the share of your own contributions. Full early exit is allowed but requires a larger portion of the corpus to be annuitised.' },
        { q: 'Is NPS better than PPF or an equity SIP?', a: 'They do different jobs. PPF gives a guaranteed tax-free return with a 15-year term. An equity SIP offers full flexibility and no compulsory annuity. NPS sits in between: market-linked growth, an extra tax deduction, but a mandatory annuity at 60. Many people use a combination rather than choosing one.' },
        { q: 'Is the NPS maturity amount taxable?', a: 'A portion of the lumpsum withdrawn at 60 is exempt from tax, while the pension you subsequently receive from the annuity is taxable as income in the year you receive it. Exact limits and treatment are set by current tax law and change from time to time.' },
      ],
      related: R('ret', 'ppf', 'sip', 'tax', 'fd', 'salary', 'hra'),
    },

    /* ================================================== RETIREMENT ======= */
    {
      file: 'financial/retirement-calculator.html',
      name: 'Retirement Calculator',
      title: 'Retirement Calculator - Corpus &amp; Monthly SIP Needed | CalcHub',
      ogTitle: 'Retirement Calculator - Corpus &amp; Monthly SIP Needed',
      description: 'Free retirement calculator. Find the corpus you need, adjusted for inflation, and the monthly SIP required to reach it from your current savings.',
      keywords: 'retirement calculator, retirement corpus calculator, retirement planning calculator, how much to retire, retirement SIP calculator, inflation adjusted retirement',
      features: 'Inflation-adjusted corpus, existing savings lumpsum, required monthly SIP, separate pre and post retirement returns',
      howto: [
        { name: 'Enter your current and retirement age', text: 'These set how many years you have left to invest.' },
        { name: 'Enter your life expectancy', text: 'This determines how many years the corpus has to last.' },
        { name: 'Enter your current monthly expense', text: 'Use what you spend today; the calculator inflates it to your retirement date.' },
        { name: 'Add your existing savings', text: 'Enter any retirement savings you already hold as a lumpsum, so only the shortfall has to come from new investing.' },
        { name: 'Set inflation and return assumptions', text: 'Enter expected inflation, your pre-retirement return and the lower return you expect after retiring.' },
        { name: 'Read the required SIP', text: 'The panel shows the corpus you need and the monthly investment required to build it.' },
      ],
      body: [
        { h2: 'How much do you actually need to retire?', id: 'what' },
        { lead: 'Retirement planning comes down to one question: how large a pot of money do you need on your last working day so that it can pay your bills, rising with inflation, for the rest of your life? This calculator answers that, then works backwards to the monthly investment required to build it.' },
        { p: 'Two forces make the answer larger than most people expect. The first is inflation before retirement, which raises the cost of the lifestyle you are planning for. The second is inflation <em>during</em> retirement, which keeps raising it for another twenty or thirty years while you are no longer earning. A corpus that looks generous in today\'s money can be uncomfortably small by the time you actually need it.' },

        { takeaways: [
          'Your expenses at retirement will be far higher than today\'s in nominal terms - inflation compounds for decades.',
          'The corpus must survive inflation throughout retirement, not just up to it.',
          'Returns should be assumed lower after retiring, because the portfolio shifts towards safety.',
          'Existing savings reduce the required SIP substantially - enter them as a lumpsum.',
          'Every year you delay starting raises the required monthly investment sharply.',
        ] },

        { h2: 'How to use this retirement calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter your current age and intended retirement age.</strong> The gap is your remaining accumulation period.',
          '<strong>Enter a life expectancy.</strong> Plan long rather than short - running out of money at 88 is a far worse error than leaving a surplus.',
          '<strong>Enter your current monthly expense</strong> in today\'s money. Exclude costs that will stop, such as a home loan EMI that will have ended, and include ones that will rise, such as healthcare.',
          '<strong>Enter your existing retirement savings</strong> as a lumpsum. This is compounded at your pre-retirement return, and only the shortfall has to be funded by new monthly investing.',
          '<strong>Set inflation</strong> to a realistic long-run figure for your country.',
          '<strong>Set two different return rates</strong> - a higher one while working and a lower one after retiring, when the portfolio becomes more conservative.',
        ] },

        { h2: 'How the calculation works', id: 'formula' },
        { h3: 'Step 1 - your expense at retirement' },
        { formula: 'Future expense = Current expense × (1 + inflation)<sup>years to retirement</sup>' },
        { h3: 'Step 2 - the corpus that funds it' },
        { p: 'The corpus must pay an inflating income for the whole of retirement, so it is valued using the <em>real</em> rate of return - the amount by which your post-retirement return exceeds inflation:' },
        { formula: 'Real rate = (1 + post-retirement return) / (1 + inflation) - 1<br><br>Corpus = Annual expense at retirement × [1 - (1 + real rate)<sup>-retirement years</sup>] / real rate' },
        { h3: 'Step 3 - the monthly SIP required' },
        { p: 'Any lumpsum you already hold is grown to retirement first, and only the shortfall needs new investment:' },
        { formula: 'Shortfall = Corpus - Existing savings × (1 + pre-retirement return)<sup>years</sup><br><br>SIP = Shortfall × r / [((1 + r)<sup>n</sup> - 1) × (1 + r)]' },
        { callout: '<strong>Why the real rate matters so much.</strong> If your portfolio earns 7% after retiring while inflation runs at 6%, your real return is only about 0.94% - almost nothing. The corpus has to be large enough to fund the withdrawals almost entirely from capital. Small changes to either assumption move the required corpus dramatically, which is why it is worth running several scenarios.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'Age 30, retiring at 60, life expectancy 85, current monthly expense 50,000, inflation 6%, 12% return while working and 7% after:' },
        { ul: [
          'Monthly expense at 60 = 50,000 × (1.06)<sup>30</sup> ≈ <strong>2,87,175</strong>',
          'Real post-retirement rate ≈ 0.94%',
          'Corpus needed at 60 ≈ <strong>7,64,27,465</strong>',
          'Required monthly SIP from zero ≈ <strong>21,651</strong>',
        ] },
        { p: 'Now suppose you already have 10,00,000 saved. That lumpsum compounds to about 2,99,59,922 by 60 on its own, leaving a much smaller shortfall - and the required SIP falls to roughly <strong>13,164</strong> a month. Existing savings do a great deal of the work, which is exactly why the field is there.' },

        { h2: 'The cost of starting late', id: 'delay' },
        { p: 'For the same target corpus at 60, with no existing savings and a 12% return:' },
        { table: {
          head: ['Start age', 'Years to invest', 'Required monthly SIP'],
          num: [1, 2],
          rows: [
            ['25', '35', '11,767'],
            ['30', '30', '21,651'],
            ['35', '25', '40,275'],
            ['40', '20', '76,493'],
            ['45', '15', '1,51,469'],
          ],
          note: 'Every five years of delay roughly doubles the monthly amount required. Starting at 45 costs nearly thirteen times as much per month as starting at 25.',
        } },

        { h2: 'Choosing sensible assumptions', id: 'assumptions' },
        { ul: [
          '<strong>Inflation.</strong> Use a long-run figure rather than the current headline rate. Personal inflation - especially healthcare and education - often runs above the published index.',
          '<strong>Pre-retirement return.</strong> With a long horizon and a mostly-equity portfolio, 10-12% is a conventional assumption.',
          '<strong>Post-retirement return.</strong> Assume less, typically 6-8%, because the portfolio shifts towards debt to protect against sequence-of-returns risk.',
          '<strong>Life expectancy.</strong> Plan to at least 85, and to 90 if there is longevity in your family. The cost of over-planning is a surplus; the cost of under-planning is destitution at 87.',
          '<strong>Expenses.</strong> Some fall in retirement (commuting, the mortgage, supporting children) while others rise sharply (healthcare, insurance premiums, help around the house).',
        ] },
        { callout: '<strong>Sequence-of-returns risk.</strong> A bad market in the first few years of retirement is far more damaging than the same fall later, because you are selling assets to live on while prices are low. This is why most plans move towards a more conservative mix as retirement approaches, and why keeping two to three years of expenses in cash or short-term debt at retirement is a common precaution.' },

        { h2: 'What the calculator does not model', id: 'limits' },
        { ul: [
          '<strong>Pension or social security income,</strong> which would reduce the corpus you need. Subtract any guaranteed income from your expense figure before entering it.',
          '<strong>Tax on withdrawals,</strong> which reduces the spendable value of the corpus.',
          '<strong>Lump-sum future expenses</strong> such as a child\'s wedding or a house purchase.',
          '<strong>Market volatility.</strong> Real returns arrive unevenly; a constant-rate model always looks smoother than reality.',
          '<strong>Any inheritance you intend to leave,</strong> which requires the corpus to outlive you rather than run to zero.',
        ] },
      ],
      faq: [
        { q: 'How much money do I need to retire?', a: 'Enough to fund your inflation-adjusted expenses for the whole of retirement. For someone aged 30 spending 50,000 a month today, retiring at 60 with 6 percent inflation and a 7 percent post-retirement return, the corpus works out to roughly 7.64 crore - because that 50,000 becomes about 2,87,175 a month by the time they retire.' },
        { q: 'How does this retirement calculator work?', a: 'It inflates your current monthly expense to your retirement date, values the stream of inflation-adjusted withdrawals over your retirement years using the real rate of return, then works backwards to the monthly SIP needed to reach that corpus - after first growing any savings you already have.' },
        { q: 'Can I include my existing savings?', a: 'Yes. Enter them in the retirement savings field. The calculator compounds that lumpsum at your pre-retirement return and subtracts it from the corpus needed, so only the shortfall has to come from new monthly investing. In the worked example, 10 lakh of existing savings cuts the required SIP from about 21,651 to about 13,164.' },
        { q: 'What inflation rate should I use?', a: 'Use a long-run average rather than the current headline figure - commonly 5 to 7 percent in India. Bear in mind that personal inflation, particularly for healthcare and education, often runs above the published index, so erring slightly high is the safer error.' },
        { q: 'Why are the pre and post retirement return rates different?', a: 'Before retiring you have decades to ride out volatility, so a mostly-equity portfolio and a higher assumed return are reasonable. After retiring you are drawing money out and cannot afford a deep drawdown, so the portfolio shifts towards debt and the expected return falls accordingly.' },
        { q: 'What is the 4 percent rule and does it apply here?', a: 'The 4 percent rule is an American guideline suggesting you can withdraw 4 percent of your corpus in the first year and adjust for inflation thereafter. It assumes historical US returns and a 30-year retirement. This calculator does something more direct and more transportable: it values your actual expenses at your actual assumptions.' },
        { q: 'What happens if I start planning late?', a: 'The required monthly investment rises steeply, roughly doubling with every five years of delay. Reaching the same corpus costs about 11,767 a month if you start at 25, but about 1,51,469 a month if you start at 45. If you are starting late, the realistic levers are working longer, saving far more aggressively, or planning for lower expenses.' },
        { q: 'Should I include my pension or provident fund?', a: 'Any guaranteed pension income reduces the corpus you need, so subtract it from your monthly expense figure before entering it. Provident fund balances and existing NPS holdings are better entered in the retirement savings field, where they are compounded to your retirement date.' },
        { q: 'How long should I assume I will live?', a: 'Plan to at least 85, and to 90 if there is longevity in your family. Under-planning is far more costly than over-planning: a surplus becomes an inheritance, while a shortfall means running out of money at an age when returning to work is not an option.' },
        { q: 'Does the calculator account for tax on withdrawals?', a: 'No. It projects the gross corpus and gross withdrawals. Depending on where the money sits, withdrawals may attract capital gains tax or be taxed as income, which reduces what you can actually spend. Building in a margin above the calculated corpus is prudent.' },
      ],
      related: R('nps', 'sip', 'ppf', 'fd', 'tax', 'salary', 'emi'),
    },
  ],
};
