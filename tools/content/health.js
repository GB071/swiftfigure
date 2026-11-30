/**
 * Content pack: health & fitness calculators.
 * These pages describe general health information, not medical advice. Every
 * page carries an explicit caveat pointing the reader to a clinician.
 */

const related = {
  bmi:    { href: '../health/bmi-calculator.html', icon: '⚖️', title: 'BMI', color: 'blue' },
  bmr:    { href: '../health/bmr-calculator.html', icon: '🔥', title: 'BMR & TDEE', color: 'orange' },
  cal:    { href: '../health/calorie-calculator.html', icon: '🍎', title: 'Calorie', color: '' },
  fat:    { href: '../health/body-fat-calculator.html', icon: '📏', title: 'Body Fat', color: 'purple' },
  ideal:  { href: '../health/ideal-weight-calculator.html', icon: '🎯', title: 'Ideal Weight', color: 'pink' },
  preg:   { href: '../health/pregnancy-due-date-calculator.html', icon: '👶', title: 'Due Date', color: 'pink' },
  water:  { href: '../health/water-intake.html', icon: '💧', title: 'Water Intake', color: 'blue' },
  age:    { href: '../math/age-calculator.html', icon: '🎂', title: 'Age', color: 'blue' },
  weight: { href: '../math/weight-converter.html', icon: '🏋️', title: 'Weight Converter', color: 'orange' },
};
const R = (...k) => k.map((x) => related[x]);

const MEDICAL = '<strong>This is general information, not medical advice.</strong> Every formula here is a population-level estimate built from averages, and no calculator can account for your medical history, medication, body composition or individual circumstances. Talk to a doctor or a registered dietitian before making significant changes to your diet, exercise or weight.';

module.exports = {
  categoryId: 'health',
  categoryName: 'Health Calculators',
  appCategory: 'HealthApplication',

  pages: [

    /* ================================================== BMI ============== */
    {
      file: 'health/bmi-calculator.html',
      name: 'BMI Calculator',
      title: 'BMI Calculator - Body Mass Index, Metric &amp; Imperial | CalcHub',
      ogTitle: 'BMI Calculator - Body Mass Index',
      description: 'Free BMI calculator in metric and imperial units. Find your body mass index, your weight category and the healthy weight range for your height.',
      keywords: 'BMI calculator, body mass index calculator, BMI chart, healthy weight calculator, BMI metric imperial, obesity calculator',
      features: 'Metric and imperial units, BMI category gauge, healthy weight range for your height',
      howto: [
        { name: 'Choose your unit system', text: 'Switch between metric centimetres and kilograms or imperial feet, inches and pounds.' },
        { name: 'Enter your height', text: 'Type your height in the selected units.' },
        { name: 'Enter your weight', text: 'Type your current weight.' },
        { name: 'Read your BMI', text: 'The gauge shows your body mass index, its category and the healthy weight range for your height.' },
      ],
      body: [
        { h2: 'What is BMI?', id: 'what' },
        { lead: 'Body Mass Index is a single number that relates your weight to your height. It was designed in the nineteenth century as a way of describing populations, and it survives today because it is cheap, quick and needs nothing but a set of scales and a tape measure.' },
        { p: 'BMI does not measure body fat, health or fitness. It measures mass relative to height, and then assumes that people of the same height and weight have broadly similar body composition. For large groups of people that assumption holds well enough to be useful. For any individual person it can be badly wrong - which is why BMI is best treated as a starting point for a conversation, not a verdict.' },

        { takeaways: [
          'BMI = weight (kg) ÷ height (m)², or 703 × weight (lb) ÷ height (in)².',
          'The standard healthy range for adults is 18.5 to 24.9.',
          'BMI cannot distinguish muscle from fat, so athletes are routinely misclassified.',
          'Waist circumference and waist-to-height ratio often say more about health risk.',
          'Children and teenagers need age- and sex-specific percentile charts, not adult categories.',
        ] },

        { h2: 'How to use this BMI calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Pick your unit system.</strong> Metric uses centimetres and kilograms; imperial uses feet, inches and pounds.',
          '<strong>Enter your height</strong> as accurately as you can - a two-centimetre error changes BMI noticeably.',
          '<strong>Enter your weight.</strong> For consistency, weigh yourself at the same time of day, ideally in the morning.',
          '<strong>Read the gauge and the category,</strong> then look at the healthy weight range shown for your height.',
        ] },

        { h2: 'BMI formula', id: 'formula' },
        { h3: 'Metric' },
        { formula: 'BMI = weight (kg) ÷ [height (m)]<sup>2</sup>' },
        { h3: 'Imperial' },
        { formula: 'BMI = 703 × weight (lb) ÷ [height (in)]<sup>2</sup>' },
        { p: 'The 703 factor simply converts pounds and inches into the metric result, so both formulas give the same number.' },

        { h2: 'Worked example', id: 'example' },
        { ul: [
          'Height 175 cm = 1.75 m, weight 70 kg',
          'BMI = 70 ÷ (1.75 × 1.75) = 70 ÷ 3.0625',
          'BMI ≈ <strong>22.9</strong> - within the healthy range',
        ] },

        { h2: 'BMI categories for adults', id: 'categories' },
        { table: {
          head: ['BMI range', 'Category', 'General interpretation'],
          rows: [
            ['Below 18.5', 'Underweight', 'May indicate undernutrition or an underlying condition'],
            ['18.5 - 24.9', 'Healthy weight', 'Associated with the lowest average health risk'],
            ['25.0 - 29.9', 'Overweight', 'Raised average risk of metabolic conditions'],
            ['30.0 - 34.9', 'Obesity class I', 'Substantially raised risk'],
            ['35.0 - 39.9', 'Obesity class II', 'Severely raised risk'],
            ['40.0 and above', 'Obesity class III', 'Very severely raised risk'],
          ],
          note: 'Some health authorities apply lower thresholds for people of South Asian, Chinese and other Asian ancestry, where metabolic risk rises at a lower BMI - often using about 23 for overweight and 27.5 for obesity.',
        } },

        { h2: 'Healthy weight range by height', id: 'ranges' },
        { p: 'A BMI of 18.5-24.9 corresponds to these weight ranges:' },
        { table: {
          head: ['Height', 'Healthy weight range', 'Overweight above', 'Obesity above'],
          num: [1, 2, 3],
          rows: [
            ['150 cm (4\'11")', '41.6 - 56.0 kg', '56.3 kg', '67.5 kg'],
            ['160 cm (5\'3")', '47.4 - 63.7 kg', '64.0 kg', '76.8 kg'],
            ['165 cm (5\'5")', '50.4 - 67.8 kg', '68.1 kg', '81.7 kg'],
            ['170 cm (5\'7")', '53.5 - 72.0 kg', '72.3 kg', '86.7 kg'],
            ['175 cm (5\'9")', '56.7 - 76.3 kg', '76.6 kg', '91.9 kg'],
            ['180 cm (5\'11")', '59.9 - 80.7 kg', '81.0 kg', '97.2 kg'],
            ['185 cm (6\'1")', '63.3 - 85.2 kg', '85.6 kg', '102.7 kg'],
          ],
          note: 'Ranges are rounded to one decimal place. The same BMI band covers a spread of roughly 15-22 kg, which is a reminder of how coarse the measure is.',
        } },

        { h2: 'Where BMI goes wrong', id: 'limitations' },
        { ul: [
          '<strong>It cannot tell muscle from fat.</strong> Muscle is denser than fat, so trained athletes and manual workers routinely score in the "overweight" or even "obese" band while carrying very little fat.',
          '<strong>It ignores fat distribution.</strong> Fat around the abdomen carries far more metabolic risk than fat on the hips and thighs, and BMI cannot see the difference.',
          '<strong>It is unreliable for older adults,</strong> who lose muscle mass with age and can have a "healthy" BMI while carrying a high fat percentage.',
          '<strong>It does not apply to children</strong> without age- and sex-specific percentile charts.',
          '<strong>It is not valid in pregnancy.</strong>',
          '<strong>Risk thresholds vary by ancestry,</strong> with several health bodies recommending lower cut-offs for people of Asian descent.',
        ] },
        { callout: '<strong>A better quick check: waist-to-height ratio.</strong> Divide your waist circumference by your height, in the same units. A ratio below 0.5 is the usual target. It takes the same thirty seconds as BMI, needs only a tape measure, and captures abdominal fat - the kind that actually predicts metabolic risk.' },

        { h2: 'What to do with the number', id: 'next-steps' },
        { ul: [
          '<strong>Treat it as one input among several,</strong> alongside waist measurement, blood pressure, blood glucose and lipid results.',
          '<strong>Look at the trend rather than the reading.</strong> A BMI moving steadily in one direction is far more informative than a single measurement.',
          '<strong>Check body composition</strong> if you train seriously - the <a href="../health/body-fat-calculator.html">body fat calculator</a> gives a more relevant picture.',
          '<strong>Work out your energy needs</strong> with the <a href="../health/bmr-calculator.html">BMR and TDEE calculator</a> before changing your diet.',
          '<strong>See a clinician</strong> if your BMI is below 18.5 or above 30, or if it has changed sharply without an obvious reason.',
        ] },
        { callout: MEDICAL },
      ],
      faq: [
        { q: 'How is BMI calculated?', a: 'In metric units, BMI is weight in kilograms divided by height in metres squared. In imperial units it is 703 multiplied by weight in pounds divided by height in inches squared. Both give the same result - someone 175 cm tall weighing 70 kg has a BMI of about 22.9.' },
        { q: 'What is a healthy BMI?', a: 'For most adults, 18.5 to 24.9 is considered the healthy range. Below 18.5 is classed as underweight, 25 to 29.9 as overweight and 30 or above as obesity. Several health authorities recommend lower thresholds for people of Asian ancestry, where metabolic risk rises at a lower BMI.' },
        { q: 'Is BMI accurate?', a: 'It is accurate as a description of weight relative to height, but that is not the same as being an accurate measure of health. It cannot distinguish muscle from fat, ignores where fat is stored, and misclassifies athletes and older adults regularly. Use it as a screening tool, not a diagnosis.' },
        { q: 'Why do athletes get a high BMI?', a: 'Because muscle is denser than fat. A well-trained rugby player or weightlifter can weigh a great deal for their height while carrying very little body fat, which pushes BMI into the overweight or obese band even though their body composition is excellent.' },
        { q: 'Does BMI work for children?', a: 'Not with adult categories. Children and teenagers are assessed on age- and sex-specific percentile charts, because healthy body composition changes substantially through growth. A paediatrician or the relevant national growth chart is the right reference.' },
        { q: 'Is BMI different for men and women?', a: 'The formula and the standard categories are the same for both. Women typically carry a higher proportion of body fat than men at the same BMI, which is one more reason the number alone does not describe body composition.' },
        { q: 'What is a better alternative to BMI?', a: 'Waist-to-height ratio is a simple and often more useful check: divide waist circumference by height in the same units and aim below 0.5. Waist circumference alone, body fat percentage and, in clinical settings, DEXA scanning all give a fuller picture than BMI.' },
        { q: 'Can BMI be used during pregnancy?', a: 'No. BMI is not valid in pregnancy because weight gain is expected and healthy. Pre-pregnancy BMI is sometimes used to guide recommended weight gain during pregnancy, but that assessment belongs with your midwife or doctor.' },
        { q: 'What should I do if my BMI is outside the healthy range?', a: 'Look at it alongside your waist measurement and, ideally, blood pressure and blood test results. A single reading outside the range is a prompt to look more closely rather than a cause for alarm. If your BMI is under 18.5 or over 30, or has changed sharply without explanation, speak to a doctor.' },
      ],
      related: R('bmr', 'cal', 'fat', 'ideal', 'water', 'weight', 'age', 'preg'),
    },

    /* ================================================== BMR ============== */
    {
      file: 'health/bmr-calculator.html',
      name: 'BMR Calculator',
      title: 'BMR Calculator - Basal Metabolic Rate &amp; TDEE | CalcHub',
      ogTitle: 'BMR Calculator - Basal Metabolic Rate &amp; TDEE',
      description: 'Free BMR and TDEE calculator using the Mifflin-St Jeor equation. Find the calories you burn at rest and the daily total for your activity level.',
      keywords: 'BMR calculator, basal metabolic rate, TDEE calculator, Mifflin St Jeor, daily calorie needs, maintenance calories, metabolism calculator',
      features: 'Mifflin-St Jeor BMR, five activity multipliers, maintenance and weight-change targets',
      howto: [
        { name: 'Enter your details', text: 'Select gender and enter your age, height in centimetres and weight in kilograms.' },
        { name: 'Choose your activity level', text: 'Pick the option that honestly reflects a typical week, not your best week.' },
        { name: 'Read your BMR and TDEE', text: 'BMR is what you burn at complete rest; TDEE is your total daily energy expenditure.' },
        { name: 'Use the targets', text: 'The panel also shows calorie targets for maintaining, losing or gaining weight.' },
      ],
      body: [
        { h2: 'What are BMR and TDEE?', id: 'what' },
        { lead: 'Basal Metabolic Rate (BMR) is the energy your body uses simply to stay alive - breathing, circulating blood, maintaining temperature, repairing tissue - measured at complete rest. Total Daily Energy Expenditure (TDEE) is BMR plus everything else you do: moving, working, exercising and digesting food.' },
        { p: 'BMR is the larger of the two by far. For most people it accounts for roughly 60-70% of the calories they burn in a day, which is why "eating less than you burn" is mostly a question of what your body does while you are sitting still.' },
        { p: 'TDEE is the number that actually matters for diet planning. Eat at your TDEE and your weight stays roughly stable; eat consistently below it and you lose; above it and you gain.' },

        { takeaways: [
          'BMR is energy burnt at complete rest; TDEE is BMR multiplied by an activity factor.',
          'This calculator uses the Mifflin-St Jeor equation, currently the most accurate general-purpose formula.',
          'A deficit of about 500 calories a day corresponds to roughly 0.5 kg of weight loss a week.',
          'Most people overestimate their activity level - choosing one step lower is usually more accurate.',
          'Individual metabolism varies by 10% or more either side of any equation.',
        ] },

        { h2: 'How to use this BMR calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter gender, age, height and weight.</strong> All four change the result, and age matters more than people expect.',
          '<strong>Choose an activity level honestly.</strong> Deskbound with three gym sessions a week is "lightly active", not "very active".',
          '<strong>Read BMR and TDEE.</strong> BMR is your floor; TDEE is your maintenance level.',
          '<strong>Pick a target.</strong> The panel shows maintenance plus deficits and a surplus.',
          '<strong>Re-run it as your weight changes.</strong> A lighter body burns fewer calories, so a target set three months ago will already be wrong.',
        ] },

        { h2: 'The Mifflin-St Jeor equation', id: 'formula' },
        { h3: 'For men' },
        { formula: 'BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) + 5' },
        { h3: 'For women' },
        { formula: 'BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) - 161' },
        { p: 'Mifflin-St Jeor was published in 1990 and has since been found more accurate for the general population than the older Harris-Benedict equation, which tends to overestimate. Neither accounts for body composition, which is why a very muscular person will burn more than either formula predicts.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'A 30-year-old man, 175 cm tall, weighing 70 kg:' },
        { ul: [
          'BMR = (10 × 70) + (6.25 × 175) - (5 × 30) + 5',
          'BMR = 700 + 1,093.75 - 150 + 5',
          'BMR ≈ <strong>1,649 calories a day</strong>',
          'At "lightly active" (× 1.375), TDEE ≈ <strong>2,267 calories a day</strong>',
        ] },

        { h2: 'Activity multipliers explained', id: 'activity' },
        { table: {
          head: ['Activity level', 'Multiplier', 'What it actually means', 'TDEE for the example above'],
          num: [1, 3],
          rows: [
            ['Sedentary', '1.200', 'Desk job, little or no deliberate exercise', '1,979'],
            ['Lightly active', '1.375', 'Light exercise or sport 1-3 days a week', '2,267'],
            ['Moderately active', '1.550', 'Moderate exercise 3-5 days a week', '2,556'],
            ['Very active', '1.725', 'Hard exercise 6-7 days a week', '2,844'],
            ['Extra active', '1.900', 'Physical job plus daily training', '3,133'],
          ],
          note: 'The gap between sedentary and extra active is over 1,150 calories a day for the same body - which is why choosing this honestly matters more than any other input.',
        } },
        { callout: '<strong>Most people pick one level too high.</strong> Activity multipliers are meant to describe your average week including rest days, commuting and everything else. If you have a desk job and train four times a week, "moderately active" is usually generous. When in doubt, choose the lower option and adjust after two or three weeks of real-world results.' },

        { h2: 'Turning TDEE into a plan', id: 'targets' },
        { p: 'Roughly 7,700 calories correspond to a kilogram of body fat, which gives the familiar rules of thumb:' },
        { table: {
          head: ['Goal', 'Daily calories vs TDEE', 'Expected rate of change'],
          rows: [
            ['Maintain weight', 'TDEE', 'Stable'],
            ['Gentle fat loss', 'TDEE - 300 to 500', 'About 0.25-0.5 kg per week'],
            ['Faster fat loss', 'TDEE - 500 to 1,000', 'About 0.5-1 kg per week'],
            ['Lean gain', 'TDEE + 250 to 500', 'About 0.25-0.5 kg per week'],
          ],
          note: 'Very aggressive deficits tend to cost muscle as well as fat and are harder to sustain. A slower rate that you can actually maintain beats a fast one you abandon.',
        } },
        { callout: '<strong>Do not eat below your BMR for long.</strong> Sustained very low intake risks nutrient deficiency and muscle loss, and it tends to reduce spontaneous movement, which quietly lowers TDEE and stalls progress. Any aggressive deficit should be medically supervised.', warn: true },

        { h2: 'What changes your metabolic rate', id: 'factors' },
        { ul: [
          '<strong>Lean body mass.</strong> The single biggest driver. Muscle is metabolically active tissue; more of it raises BMR.',
          '<strong>Body size.</strong> A larger body costs more to maintain, which is why weight appears directly in the formula.',
          '<strong>Age.</strong> BMR declines gradually with age, largely through loss of muscle mass rather than age itself.',
          '<strong>Sex.</strong> Men average more lean mass at the same height and weight, hence the different constants.',
          '<strong>Genetics.</strong> Two people with identical measurements can differ by several hundred calories a day.',
          '<strong>Thyroid function and some medications,</strong> which can move BMR substantially in either direction.',
          '<strong>Large weight loss,</strong> after which BMR often sits somewhat below what the equation predicts.',
        ] },
        { callout: MEDICAL },
      ],
      faq: [
        { q: 'What is BMR?', a: 'Basal Metabolic Rate is the number of calories your body burns at complete rest just to keep functioning - breathing, circulation, temperature regulation and tissue repair. It typically accounts for 60 to 70 percent of the calories most people burn in a day.' },
        { q: 'What is the difference between BMR and TDEE?', a: 'BMR is what you burn at rest. TDEE, or Total Daily Energy Expenditure, is BMR multiplied by an activity factor to include movement, exercise and digestion. TDEE is the number to use for diet planning, because it reflects what you actually burn in a normal day.' },
        { q: 'Which BMR formula is most accurate?', a: 'The Mifflin-St Jeor equation, used here, is generally considered the most accurate for the general population. The older Harris-Benedict equation tends to overestimate. The Katch-McArdle formula can be more accurate still, but it requires a known body fat percentage.' },
        { q: 'How accurate is a BMR calculator?', a: 'For most people it lands within about 10 percent of measured values, which is close enough to plan from. It cannot account for body composition, thyroid function, medication or genetics, so treat the number as a starting estimate and adjust based on two or three weeks of real results.' },
        { q: 'How many calories should I eat to lose weight?', a: 'A deficit of 300 to 500 calories below your TDEE gives roughly 0.25 to 0.5 kg of loss a week, which is sustainable for most people. Larger deficits lose weight faster but tend to cost muscle and are harder to maintain. Avoid eating below your BMR for extended periods without medical supervision.' },
        { q: 'Should I eat below my BMR?', a: 'Generally no. Sustained intake below BMR risks nutrient deficiencies and muscle loss, and it usually reduces spontaneous daily movement, which lowers your total expenditure and stalls progress. Very low calorie approaches should only be done under medical supervision.' },
        { q: 'Which activity level should I choose?', a: 'Choose the one that describes your average week including rest days. A desk job with three or four training sessions is usually lightly to moderately active, not very active. Most people overestimate, so if you are between two options, take the lower one.' },
        { q: 'Does BMR decrease with age?', a: 'Yes, gradually - the equation subtracts five calories per year of age. Much of that decline is driven by loss of muscle mass rather than age directly, which is why resistance training is one of the more effective ways to slow it.' },
        { q: 'Can I increase my BMR?', a: 'To a degree. Building and keeping muscle through resistance training raises it, since lean tissue is metabolically active. Eating adequate protein and avoiding prolonged severe restriction also help. Claims about foods or supplements meaningfully boosting metabolism are largely overstated.' },
      ],
      related: R('cal', 'bmi', 'fat', 'ideal', 'water', 'weight', 'age', 'preg'),
    },

    /* ================================================== CALORIE ========== */
    {
      file: 'health/calorie-calculator.html',
      name: 'Calorie Calculator',
      title: 'Calorie Calculator - Daily Calorie Needs &amp; Macros | CalcHub',
      ogTitle: 'Calorie Calculator - Daily Calorie Needs',
      description: 'Free daily calorie calculator. Find how many calories you need to maintain, lose or gain weight, based on your age, size and activity level.',
      keywords: 'calorie calculator, daily calorie needs, calorie deficit calculator, weight loss calories, maintenance calories, how many calories',
      features: 'Maintenance, deficit and surplus targets, five activity levels, Mifflin-St Jeor basis',
      howto: [
        { name: 'Enter your details', text: 'Select gender and enter age, height in centimetres and weight in kilograms.' },
        { name: 'Choose your activity level', text: 'Select the option that reflects a typical week including rest days.' },
        { name: 'Choose your goal', text: 'Pick maintenance, gentle loss, faster loss or weight gain.' },
        { name: 'Read your target', text: 'The calculator shows the daily calorie target for the goal you selected.' },
      ],
      body: [
        { h2: 'How many calories do you need a day?', id: 'what' },
        { lead: 'Your daily calorie requirement is your Total Daily Energy Expenditure - the energy your body uses at rest plus everything you do on top of that. Eat around that number and your weight holds steady; eat consistently under it and you lose weight; over it and you gain.' },
        { p: 'This calculator estimates your requirement from the Mifflin-St Jeor equation, applies an activity multiplier, and then adjusts for the goal you choose. It gives you a concrete starting number instead of a guess.' },
        { p: 'A word of realism before you use it: no equation can know your exact metabolism. The output is a well-founded estimate, and the way to turn it into your true number is to eat at it consistently for two to three weeks and see what the scale does.' },

        { takeaways: [
          'Your maintenance level is BMR × an activity multiplier.',
          'About 7,700 calories correspond to roughly 1 kg of body fat.',
          'A 500-calorie daily deficit gives roughly 0.5 kg of loss per week.',
          'Recalculate every few kilograms - a lighter body needs fewer calories.',
          'Protein intake and resistance training determine how much of the loss is fat rather than muscle.',
        ] },

        { h2: 'How to use this calorie calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter your details</strong> - gender, age, height and current weight.',
          '<strong>Choose an activity level</strong> that describes an average week, rest days included.',
          '<strong>Choose your goal.</strong> Gentle loss is more sustainable than aggressive loss for almost everyone.',
          '<strong>Use the target for two to three weeks,</strong> tracking honestly.',
          '<strong>Adjust from real results.</strong> If your weight has not moved, lower the target by around 100-200 calories rather than assuming the calculator is broken.',
        ] },

        { h2: 'How the target is calculated', id: 'formula' },
        { formula: 'Target = BMR × activity multiplier + goal adjustment', where: [
          'BMR from the Mifflin-St Jeor equation',
          'Activity multiplier from 1.2 (sedentary) to 1.9 (extra active)',
          'Goal adjustment: 0 to maintain, -500 or -1,000 to lose, +500 to gain',
        ] },
        { p: 'The Mifflin-St Jeor equation itself is (10 × kg) + (6.25 × cm) - (5 × age), plus 5 for men or minus 161 for women. See the <a href="../health/bmr-calculator.html">BMR calculator</a> for a full explanation of that step.' },

        { h2: 'Worked example', id: 'example' },
        { p: 'A 30-year-old man, 175 cm, 70 kg, lightly active, aiming to lose 0.5 kg a week:' },
        { ul: [
          'BMR ≈ 1,649 calories',
          'TDEE = 1,649 × 1.375 ≈ <strong>2,267 calories</strong> (maintenance)',
          'Target = 2,267 - 500 ≈ <strong>1,767 calories a day</strong>',
        ] },

        { h2: 'Calorie targets by goal', id: 'goals' },
        { table: {
          head: ['Goal', 'Adjustment', 'Target for the example', 'Expected change per week'],
          num: [2],
          rows: [
            ['Maintain weight', '0', '2,267', 'No change'],
            ['Lose weight', '-500', '1,767', 'About 0.5 kg'],
            ['Aggressive loss', '-1,000', '1,267', 'About 1 kg'],
            ['Gain weight', '+500', '2,767', 'About 0.5 kg'],
          ],
          note: 'Note that the aggressive target of 1,267 sits below this person\'s BMR of 1,649 - which is exactly the situation to avoid sustaining for long.',
        } },
        { callout: '<strong>Faster is not better.</strong> Very large deficits reliably produce faster scale movement in the first fortnight, mostly water. After that they tend to cost muscle, worsen adherence and reduce spontaneous movement. A deficit you can hold for six months beats one you abandon in three weeks.', warn: true },

        { h2: 'Macronutrients: dividing up the calories', id: 'macros' },
        { p: 'Total calories decide whether you lose or gain weight. Macronutrient split influences body composition, satiety and how you feel while doing it.' },
        { table: {
          head: ['Macronutrient', 'Calories per gram', 'Common range', 'Why it matters'],
          num: [1],
          rows: [
            ['Protein', '4', '25-35% of calories', 'Preserves muscle in a deficit and is the most filling'],
            ['Fat', '9', '20-35% of calories', 'Needed for hormones and absorbing vitamins A, D, E and K'],
            ['Carbohydrate', '4', 'The remainder', 'The body\'s preferred fuel, especially for hard training'],
          ],
          note: 'A widely used protein guideline while dieting is roughly 1.6-2.2 g per kg of body weight - for the 70 kg example, about 112-154 g a day.',
        } },

        { h2: 'Why the scale does not always agree', id: 'plateau' },
        { ul: [
          '<strong>Water retention</strong> from salt, carbohydrates, hard training or hormonal cycles can mask several weeks of real fat loss.',
          '<strong>Under-reporting intake</strong> is extremely common - cooking oil, drinks and untracked bites add up quickly.',
          '<strong>Adaptive changes.</strong> As you lose weight your TDEE genuinely falls, both because the body is smaller and because people move less when in a deficit.',
          '<strong>Digestive contents</strong> can swing scale weight by a kilogram or more day to day.',
          '<strong>Muscle gain</strong> can offset fat loss on the scale, especially for beginners training seriously.',
        ] },
        { p: 'Weigh yourself at the same time under the same conditions, and judge progress on a weekly average rather than any single reading.' },
        { callout: MEDICAL },
      ],
      faq: [
        { q: 'How many calories should I eat a day?', a: 'It depends on your size, age, sex and activity level. This calculator estimates your maintenance level using the Mifflin-St Jeor equation and an activity multiplier, then adjusts it for your goal. A lightly active 30-year-old man of 175 cm and 70 kg needs roughly 2,267 calories to maintain weight.' },
        { q: 'How many calories should I cut to lose weight?', a: 'A deficit of about 500 calories a day produces roughly 0.5 kg of loss per week, since around 7,700 calories correspond to a kilogram of body fat. Deficits of 300 to 500 are sustainable for most people; larger ones tend to cost muscle and are harder to maintain.' },
        { q: 'Is 1,200 calories a day safe?', a: 'For many adults it is below their basal metabolic rate, which makes it hard to meet nutritional needs and risks muscle loss. Very low calorie intakes are sometimes used clinically but should be medically supervised rather than self-prescribed.' },
        { q: 'Why am I not losing weight in a calorie deficit?', a: 'The most common reasons are under-reporting intake, water retention masking real fat loss, and a genuine fall in energy expenditure as you get lighter and move less. Judge progress on a weekly average rather than daily readings, and if four weeks show no trend, lower the target by 100 to 200 calories.' },
        { q: 'Do I need to count macros as well as calories?', a: 'Not necessarily. Total calories determine whether you lose or gain weight. Macros influence how much of that change is muscle versus fat, and how full you feel. Getting adequate protein - roughly 1.6 to 2.2 g per kg while dieting - matters most; the rest can be flexible.' },
        { q: 'How accurate is a calorie calculator?', a: 'It typically lands within about 10 percent of your true requirement, which is a good starting point but not a precise prescription. The reliable method is to eat at the calculated number for two to three weeks, track your weight trend and adjust from what actually happens.' },
        { q: 'Do I need to recalculate as I lose weight?', a: 'Yes. A lighter body burns fewer calories, so a target set at 90 kg will be too generous at 80 kg. Re-run the calculation every four to five kilograms, or whenever progress stalls for several weeks.' },
        { q: 'Should I eat back the calories I burn exercising?', a: 'Usually not fully, because activity trackers and gym machines tend to overestimate calorie burn substantially. Choosing an activity multiplier that already reflects your training is more reliable than adding exercise calories back on top.' },
        { q: 'Are all calories equal?', a: 'For weight change, calories are what count. For health, satiety and body composition the source matters a great deal - protein preserves muscle and keeps you fuller, and whole foods with fibre are far more filling per calorie than refined ones. Both statements are true at the same time.' },
      ],
      related: R('bmr', 'bmi', 'fat', 'ideal', 'water', 'weight', 'age', 'preg'),
    },

    /* ================================================== BODY FAT ========= */
    {
      file: 'health/body-fat-calculator.html',
      name: 'Body Fat Calculator',
      title: 'Body Fat Calculator - US Navy Tape Method | CalcHub',
      ogTitle: 'Body Fat Calculator - US Navy Tape Method',
      description: 'Free body fat percentage calculator using the US Navy tape method. Enter your measurements to see body fat percent, fat mass and lean mass.',
      keywords: 'body fat calculator, body fat percentage, US Navy body fat, fat mass lean mass, body composition calculator, waist neck measurement',
      features: 'US Navy circumference method, body fat category, fat mass and lean mass breakdown',
      howto: [
        { name: 'Select your gender', text: 'The formula uses different measurements for men and women.' },
        { name: 'Measure your neck and waist', text: 'Use a flexible tape, snug but not compressing the skin.' },
        { name: 'Measure your hips if female', text: 'The female formula also requires hip circumference.' },
        { name: 'Enter height and weight', text: 'These convert the percentage into fat mass and lean mass.' },
        { name: 'Read the result', text: 'The gauge shows your body fat percentage and category, with the mass breakdown below.' },
      ],
      body: [
        { h2: 'What is body fat percentage?', id: 'what' },
        { lead: 'Body fat percentage is the proportion of your total body weight that is fat tissue. Unlike BMI, which only knows your weight and height, it distinguishes between the two things that make up that weight: fat mass and everything else - muscle, bone, organs and water.' },
        { p: 'That distinction is why body fat percentage is a far more informative number than BMI for anyone who trains. Two people at 80 kg and 180 cm have an identical BMI of 24.7; one may be 12% body fat and the other 30%. Their health profiles are not remotely comparable.' },
        { p: 'This calculator uses the US Navy circumference method, which estimates body fat from tape measurements. It needs no equipment beyond a tape measure, and it is considerably better than BMI at describing composition - though it remains an estimate, not a measurement.' },

        { takeaways: [
          'Body fat percentage separates fat mass from lean mass; BMI cannot.',
          'The US Navy method uses neck and waist for men, plus hips for women, along with height.',
          'Expect accuracy within roughly 3-4 percentage points against a DEXA scan.',
          'Women naturally carry more essential fat than men, so the healthy ranges differ.',
          'Measurement technique matters - a 2 cm error at the waist meaningfully shifts the result.',
        ] },

        { h2: 'How to measure correctly', id: 'measuring' },
        { p: 'The formula is only as good as the tape work. Measure in the morning before eating, standing relaxed, using a flexible non-stretch tape held snug against the skin without compressing it.' },
        { ul: [
          '<strong>Neck.</strong> Just below the larynx, with the tape sloping slightly downward at the front. Do not flare the shoulders.',
          '<strong>Waist (men).</strong> At the navel, at the end of a normal exhale. Do not suck in.',
          '<strong>Waist (women).</strong> At the narrowest point of the torso, usually above the navel.',
          '<strong>Hips (women).</strong> At the widest point of the buttocks, feet together.',
          '<strong>Height.</strong> Without shoes, standing straight against a wall.',
        ] },
        { callout: '<strong>Take each measurement three times and use the average.</strong> Tape placement is the single largest source of error in this method. Being consistent from one month to the next matters more than being perfectly accurate once - a trend built from slightly-off measurements is still a useful trend.' },

        { h2: 'The US Navy formula', id: 'formula' },
        { h3: 'For men' },
        { formula: '%BF = 495 / [1.0324 - 0.19077 × log<sub>10</sub>(waist - neck) + 0.15456 × log<sub>10</sub>(height)] - 450' },
        { h3: 'For women' },
        { formula: '%BF = 495 / [1.29579 - 0.35004 × log<sub>10</sub>(waist + hip - neck) + 0.22100 × log<sub>10</sub>(height)] - 450' },
        { p: 'All measurements are in centimetres. Fat mass is then body fat percentage multiplied by weight, and lean mass is whatever remains. The female formula includes hip circumference because women store proportionally more fat around the hips and thighs, which the male formula would otherwise miss entirely.' },

        { h2: 'Body fat categories', id: 'categories' },
        { table: {
          head: ['Category', 'Men', 'Women', 'Notes'],
          rows: [
            ['Essential fat', '2-5%', '10-13%', 'The minimum needed for basic physiological function'],
            ['Athletes', '6-13%', '14-20%', 'Typical of competitive endurance and physique athletes'],
            ['Fitness', '14-17%', '21-24%', 'Lean and visibly conditioned'],
            ['Average', '18-24%', '25-31%', 'Typical of the general adult population'],
            ['Above average', '25%+', '32%+', 'Associated with raised metabolic risk'],
          ],
          note: 'Women require substantially more essential fat than men for hormonal and reproductive function. Comparing a woman\'s percentage against male ranges is a common and misleading error.',
        } },
        { callout: '<strong>Extremely low body fat is not a health goal.</strong> Dropping below the essential range impairs hormone production, immune function, bone density and, in women, menstrual regularity. The very low figures quoted by physique competitors are held for days around a contest, not year-round.', warn: true },

        { h2: 'How this compares with other methods', id: 'methods' },
        { table: {
          head: ['Method', 'Typical accuracy', 'Cost', 'Practicality'],
          rows: [
            ['US Navy tape (this page)', '±3-4 percentage points', 'Free', 'Excellent - a tape measure and two minutes'],
            ['Bioelectrical impedance scales', '±4-8 points', 'Low', 'Easy, but very sensitive to hydration'],
            ['Skinfold callipers', '±3-5 points', 'Low', 'Good in trained hands, poor in untrained ones'],
            ['DEXA scan', '±1-2 points', 'High', 'Requires a clinic appointment'],
            ['Hydrostatic weighing', '±2-3 points', 'High', 'Rarely available outside research settings'],
            ['Air displacement (Bod Pod)', '±2-3 points', 'High', 'Limited availability'],
          ],
          note: 'For tracking change over time, consistency beats absolute accuracy. A method that is reliably 3 points off will still show your progress correctly.',
        } },

        { h2: 'Fat mass, lean mass and why they matter', id: 'composition' },
        { p: 'Splitting your weight into fat mass and lean mass turns a vague goal into a specific one. Someone at 80 kg and 25% body fat carries 20 kg of fat and 60 kg of lean mass. Losing 5 kg is only a good outcome if most of it comes from the first number.' },
        { ul: [
          '<strong>Track lean mass, not just weight.</strong> If lean mass is falling during a diet, the deficit is too aggressive or protein is too low.',
          '<strong>Body recomposition is real</strong> for beginners and people returning after a layoff - fat can fall while muscle rises, leaving scale weight unchanged.',
          '<strong>Lean mass drives metabolic rate,</strong> so protecting it protects your ability to keep eating a reasonable amount of food.',
          '<strong>Resistance training plus adequate protein</strong> is the reliable way to keep lean mass while losing fat.',
        ] },
        { callout: MEDICAL },
      ],
      faq: [
        { q: 'How is body fat percentage calculated?', a: 'This calculator uses the US Navy circumference method, which estimates body fat from tape measurements and height. Men need neck and waist measurements; women need neck, waist and hips. The formula applies logarithms to those circumferences to produce a percentage.' },
        { q: 'How accurate is the US Navy body fat method?', a: 'It is typically within 3 to 4 percentage points of a DEXA scan, which makes it considerably more informative than BMI and roughly comparable to skinfold callipers. Its main weakness is sensitivity to tape placement, so consistent technique matters.' },
        { q: 'What is a healthy body fat percentage?', a: 'For men, roughly 14 to 24 percent covers the fitness and average ranges; for women, roughly 21 to 31 percent. Women require more essential fat than men for hormonal function, so the ranges are genuinely different rather than being adjusted for convenience.' },
        { q: 'Why do women have higher body fat than men?', a: 'Women carry more essential fat - around 10 to 13 percent compared with 2 to 5 percent in men - because of hormonal and reproductive requirements. This is a physiological difference, not a fitness difference, which is why the healthy ranges are set separately.' },
        { q: 'How do I measure my waist correctly?', a: 'Men should measure at the navel at the end of a normal exhale. Women should measure at the narrowest point of the torso, usually just above the navel. Keep the tape snug but not compressing the skin, stand relaxed without sucking in, and take the average of three attempts.' },
        { q: 'Is body fat percentage better than BMI?', a: 'For assessing an individual, yes. BMI cannot distinguish muscle from fat, so it misclassifies athletes and misses high body fat in people with low muscle mass. Body fat percentage measures the thing that actually matters, though it takes slightly more effort to obtain.' },
        { q: 'How quickly can I lower my body fat percentage?', a: 'A rate of about 0.5 to 1 percent per month is realistic and sustainable while preserving muscle. Faster loss usually means losing lean tissue as well. Combining a moderate calorie deficit with resistance training and adequate protein is what keeps the loss weighted towards fat.' },
        { q: 'Can body fat percentage be too low?', a: 'Yes. Below the essential fat range, hormone production, immune function and bone density are all impaired, and in women menstrual function is commonly disrupted. The very low percentages seen in physique competition are held briefly around a contest, not maintained.' },
        { q: 'Why does my smart scale give a different number?', a: 'Bioelectrical impedance scales pass a small current through the body and infer composition from resistance, which makes them highly sensitive to hydration, recent food and even foot moisture. They can swing several points day to day. Use one method consistently rather than comparing across methods.' },
      ],
      related: R('bmi', 'bmr', 'cal', 'ideal', 'weight', 'water', 'age', 'preg'),
    },

    /* ================================================== IDEAL WEIGHT ===== */
    {
      file: 'health/ideal-weight-calculator.html',
      name: 'Ideal Weight Calculator',
      title: 'Ideal Weight Calculator - Devine, Robinson &amp; Miller | CalcHub',
      ogTitle: 'Ideal Weight Calculator - Four Formulas Compared',
      description: 'Free ideal body weight calculator comparing the Devine, Robinson, Miller and Hamwi formulas, plus your healthy BMI weight range by height.',
      keywords: 'ideal weight calculator, ideal body weight, Devine formula, Robinson formula, Hamwi formula, healthy weight for height',
      features: 'Four ideal-weight formulas side by side, healthy BMI range, metric output',
      howto: [
        { name: 'Select your gender', text: 'All four formulas use different constants for men and women.' },
        { name: 'Enter your height', text: 'Type your height in centimetres.' },
        { name: 'Compare the results', text: 'The calculator shows the Devine, Robinson, Miller and Hamwi estimates side by side.' },
        { name: 'Read the healthy range', text: 'The BMI-based healthy weight range is usually more useful than any single ideal figure.' },
      ],
      body: [
        { h2: 'What is "ideal body weight"?', id: 'what' },
        { lead: 'Ideal body weight (IBW) formulas produce a single target weight from your height and sex. They were not created for fitness or aesthetics - most originated in clinical medicine, principally for calculating drug dosages and ventilator settings where a standardised weight is needed.' },
        { p: 'That origin explains their main limitation. A formula that takes only height and sex cannot know your frame size, muscle mass or age. Four different formulas applied to the same person routinely disagree by several kilograms, which is itself a useful signal: there is no single correct weight for a given height.' },
        { p: 'This calculator shows all four common formulas together, precisely so you can see the spread rather than being handed one falsely precise number.' },

        { takeaways: [
          'IBW formulas use only height and sex, so they cannot account for build or muscle.',
          'Devine, Robinson, Miller and Hamwi typically disagree by 3-5 kg for the same person.',
          'They were designed for clinical dosing, not for personal weight goals.',
          'A healthy BMI range is broader and more realistic than any single ideal figure.',
          'Body composition matters far more than hitting a specific number on the scale.',
        ] },

        { h2: 'The four formulas', id: 'formulas' },
        { p: 'All four share the same structure: a base weight at 152.4 cm (5 feet), plus a fixed amount for every inch above that.' },
        { table: {
          head: ['Formula', 'Year', 'Men', 'Women'],
          rows: [
            ['Devine', '1974', '50 kg + 2.3 kg per inch over 5 ft', '45.5 kg + 2.3 kg per inch over 5 ft'],
            ['Robinson', '1983', '52 kg + 1.9 kg per inch over 5 ft', '49 kg + 1.7 kg per inch over 5 ft'],
            ['Miller', '1983', '56.2 kg + 1.41 kg per inch over 5 ft', '53.1 kg + 1.36 kg per inch over 5 ft'],
            ['Hamwi', '1964', '48 kg + 2.7 kg per inch over 5 ft', '45.5 kg + 2.2 kg per inch over 5 ft'],
          ],
          note: 'Devine remains the most widely used in clinical settings, largely because it came first and is embedded in dosing protocols - not because it is demonstrably the most accurate.',
        } },

        { h2: 'Worked example', id: 'example' },
        { p: 'A man 175 cm tall. That is 22.6 cm - about 8.9 inches - above 152.4 cm:' },
        { table: {
          head: ['Formula', 'Calculation', 'Ideal weight'],
          num: [2],
          rows: [
            ['Devine', '50 + 2.3 × 8.9', '70.5 kg'],
            ['Robinson', '52 + 1.9 × 8.9', '68.9 kg'],
            ['Miller', '56.2 + 1.41 × 8.9', '68.7 kg'],
            ['Hamwi', '48 + 2.7 × 8.9', '72.0 kg'],
          ],
          note: 'A spread of 3.3 kg between the highest and lowest estimate - for the same person, on the same day.',
        } },
        { p: 'For comparison, the healthy BMI range for 175 cm spans 56.7 kg to 76.3 kg. Every one of the four formulas sits comfortably inside that band, which tells you something important: the range is the meaningful answer, and the point estimates are arbitrary positions within it.' },

        { h2: 'Healthy weight range by height', id: 'ranges' },
        { p: 'Based on a BMI of 18.5-24.9:' },
        { table: {
          head: ['Height', 'Healthy weight range'],
          num: [1],
          rows: [
            ['155 cm (5\'1")', '44.4 - 59.8 kg'],
            ['160 cm (5\'3")', '47.4 - 63.7 kg'],
            ['165 cm (5\'5")', '50.4 - 67.8 kg'],
            ['170 cm (5\'7")', '53.5 - 72.0 kg'],
            ['175 cm (5\'9")', '56.7 - 76.3 kg'],
            ['180 cm (5\'11")', '59.9 - 80.7 kg'],
            ['185 cm (6\'1")', '63.3 - 85.2 kg'],
            ['190 cm (6\'3")', '66.8 - 89.9 kg'],
          ],
          note: 'Each band is roughly 15-23 kg wide. Where you sit within it depends on frame size and muscle mass, neither of which any height-based formula can see.',
        } },

        { h2: 'What these formulas cannot see', id: 'limitations' },
        { ul: [
          '<strong>Frame size.</strong> Two people of identical height can have meaningfully different skeletal builds, which no height-only formula captures.',
          '<strong>Muscle mass.</strong> A trained athlete will exceed every one of these figures while being leaner and healthier than someone who matches them exactly.',
          '<strong>Age.</strong> Body composition shifts with age even when weight does not.',
          '<strong>Ancestry.</strong> Body proportions and metabolic risk thresholds vary across populations.',
          '<strong>Health context.</strong> Pregnancy, illness, amputation and many medical conditions make these formulas inapplicable.',
        ] },
        { callout: '<strong>Do not treat any of these numbers as a target to hit.</strong> They exist to standardise clinical calculations, not to define what your body should weigh. If you want a meaningful goal, work from <a href="../health/body-fat-calculator.html">body fat percentage</a> and waist measurement instead - both describe composition, which is what actually relates to health.' },

        { h2: 'A more useful way to set a weight goal', id: 'better' },
        { ol: [
          '<strong>Find your healthy BMI range</strong> for your height - that is the band you are aiming to be inside, not a point.',
          '<strong>Check your waist-to-height ratio.</strong> Below 0.5 is the usual target and captures abdominal fat directly.',
          '<strong>Estimate body fat percentage</strong> to see how much of your weight is actually fat.',
          '<strong>Set a behavioural goal, not a scale goal</strong> - training consistency and protein intake are things you control; the number on the scale is a lagging indicator.',
          '<strong>Reassess every couple of months,</strong> judging by the trend rather than any single measurement.',
        ] },
        { callout: MEDICAL },
      ],
      faq: [
        { q: 'How is ideal body weight calculated?', a: 'Each formula starts from a base weight at 152.4 cm (five feet) and adds a fixed amount for every inch above that. The Devine formula for men, for example, is 50 kg plus 2.3 kg per inch over five feet. All four formulas here use only height and sex.' },
        { q: 'Which ideal weight formula is most accurate?', a: 'None is demonstrably best. Devine is the most widely used clinically, largely because it came first and is embedded in drug dosing protocols. For the same 175 cm man the four formulas range from 68.7 to 72.0 kg, which shows the concept is approximate by nature.' },
        { q: 'Why do the four formulas give different answers?', a: 'They were developed at different times from different reference populations and for different purposes. The disagreement is genuinely informative: it demonstrates that there is no single correct weight for a given height, only a reasonable range.' },
        { q: 'Should I aim for my ideal body weight?', a: 'Not as a precise target. These formulas were built for clinical dosing, not personal goal setting, and they cannot account for frame size or muscle mass. A healthy BMI range, a waist-to-height ratio below 0.5, and a reasonable body fat percentage are all more meaningful goals.' },
        { q: 'What is a healthy weight for my height?', a: 'A BMI of 18.5 to 24.9 defines the usual healthy band. For 175 cm that is 56.7 to 76.3 kg; for 165 cm it is 50.4 to 67.8 kg. Where you sit within that range depends on your build and muscle mass.' },
        { q: 'Does ideal weight differ for men and women?', a: 'Yes. Every formula uses lower base weights for women, reflecting average differences in build and body composition. The gap is typically around 3 to 5 kg at the same height.' },
        { q: 'Do these formulas account for muscle?', a: 'No. They use only height and sex. A muscular person will exceed all four figures while being leaner and healthier than someone who matches them exactly, which is the clearest illustration of why these numbers are not fitness targets.' },
        { q: 'What about frame size?', a: 'None of these formulas adjust for it. Some clinicians add or subtract roughly 10 percent for a large or small frame, estimated from wrist circumference or elbow breadth, but this is a rough correction rather than a validated adjustment.' },
      ],
      related: R('bmi', 'fat', 'bmr', 'cal', 'weight', 'water', 'age', 'preg'),
    },

    /* ================================================== WATER ============ */
    {
      file: 'health/water-intake.html',
      name: 'Water Intake Calculator',
      title: 'Water Intake Calculator - Daily Hydration Needs | CalcHub',
      ogTitle: 'Water Intake Calculator - Daily Hydration Needs',
      description: 'Free daily water intake calculator based on weight, activity, climate and pregnancy. See how many litres, cups and glasses you need each day.',
      keywords: 'water intake calculator, daily water intake, how much water should I drink, hydration calculator, water per day by weight',
      features: 'Weight-based baseline, activity, climate and pregnancy adjustments, litres, ounces, cups and hourly pacing',
      howto: [
        { name: 'Enter your weight', text: 'Type your body weight in kilograms.' },
        { name: 'Select your activity level', text: 'Choose the option matching how much you exercise on a typical day.' },
        { name: 'Select your climate', text: 'Hot or humid conditions increase fluid losses substantially.' },
        { name: 'Note any special condition', text: 'Pregnancy and breastfeeding both raise daily requirements.' },
        { name: 'Read your target', text: 'The result shows litres per day along with cups, glasses and an hourly pace.' },
      ],
      body: [
        { h2: 'How much water do you actually need?', id: 'what' },
        { lead: 'There is no single correct answer, which is why the familiar "eight glasses a day" advice has survived despite having no real evidence behind it. Fluid requirements scale with body size, how much you sweat, the climate you are in, and your physiological state.' },
        { p: 'This calculator starts from a weight-based baseline - around 33 ml per kilogram of body weight - and adds allowances for exercise, heat and pregnancy or breastfeeding. That produces a personalised target rather than a one-size-fits-all number.' },
        { p: 'One important clarification: this is total <em>fluid</em>, and roughly 20% of most people\'s intake comes from food. Fruit, vegetables, soup, milk, tea and coffee all count towards it.' },

        { takeaways: [
          'A common baseline is about 33 ml of fluid per kg of body weight per day.',
          'Exercise, heat, altitude, pregnancy and breastfeeding all raise requirements.',
          'Roughly 20% of daily fluid typically comes from food.',
          'Tea and coffee do count - the diuretic effect of moderate caffeine is modest.',
          'Urine colour is a more practical guide than any calculated target.',
        ] },

        { h2: 'How to use this calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Enter your weight in kilograms.</strong> This sets the baseline requirement.',
          '<strong>Choose your activity level</strong> based on how much you exercise on a typical day, not your hardest day.',
          '<strong>Select your climate.</strong> Hot and humid conditions raise sweat losses considerably.',
          '<strong>Flag pregnancy or breastfeeding,</strong> both of which add a meaningful allowance.',
          '<strong>Use the hourly figure</strong> to pace intake through the day rather than drinking large amounts at once.',
        ] },

        { h2: 'How the target is built', id: 'formula' },
        { formula: 'Daily fluid = (weight in kg × 0.033) + activity + climate + special', where: [
          'Baseline: 33 ml per kg of body weight',
          'Activity: +0.35 L for 30 min, +0.7 L for 60 min, +1.05 L for 90+ min of exercise',
          'Climate: +0.3 L in warm conditions, +0.6 L in hot or humid conditions',
          'Special: +0.3 L during pregnancy, +0.7 L while breastfeeding',
        ] },

        { h2: 'Worked example', id: 'example' },
        { p: 'A 70 kg adult, sedentary, in a temperate climate:' },
        { ul: [
          'Baseline = 70 × 0.033 = <strong>2.31 litres a day</strong>',
          'Add an hour of exercise: 2.31 + 0.7 = <strong>3.01 litres</strong>',
          'Add a hot climate as well: 3.01 + 0.6 = <strong>3.61 litres</strong>',
        ] },
        { p: 'Note how quickly the requirement rises. Training in heat can more than double a sedentary baseline, which is the situation where under-drinking causes real problems.' },

        { h2: 'Baseline intake by body weight', id: 'by-weight' },
        { table: {
          head: ['Body weight', 'Baseline fluid', 'Approx. cups (240 ml)', 'With 60 min exercise'],
          num: [1, 2, 3],
          rows: [
            ['50 kg', '1.65 L', '7', '2.35 L'],
            ['60 kg', '1.98 L', '8', '2.68 L'],
            ['70 kg', '2.31 L', '10', '3.01 L'],
            ['80 kg', '2.64 L', '11', '3.34 L'],
            ['90 kg', '2.97 L', '12', '3.67 L'],
            ['100 kg', '3.30 L', '14', '4.00 L'],
          ],
          note: 'Baseline figures are total fluid including what you get from food, so the amount you need to drink is somewhat lower.',
        } },

        { h2: 'The best real-world check: urine colour', id: 'urine' },
        { p: 'No calculator can see how much you are actually losing. Urine colour is free, immediate and genuinely informative:' },
        { table: {
          head: ['Colour', 'What it suggests', 'Action'],
          rows: [
            ['Clear / colourless', 'Possibly drinking more than needed', 'Ease off slightly'],
            ['Pale straw', 'Well hydrated', 'Carry on'],
            ['Light yellow', 'Adequate', 'Carry on'],
            ['Dark yellow', 'Mildly dehydrated', 'Drink now'],
            ['Amber or darker', 'Dehydrated', 'Drink promptly and keep drinking'],
          ],
          note: 'Some vitamin supplements, notably B vitamins, turn urine bright yellow regardless of hydration. Certain medications and foods can also affect colour.',
        } },

        { h2: 'What counts towards your intake', id: 'sources' },
        { ul: [
          '<strong>Water,</strong> obviously, and the easiest thing to increase.',
          '<strong>Tea and coffee count.</strong> The diuretic effect of moderate caffeine is small and does not offset the fluid consumed.',
          '<strong>Milk and juice count,</strong> though juice brings a substantial amount of sugar with it.',
          '<strong>Food contributes roughly 20%.</strong> Cucumber, watermelon, tomatoes, soup and yoghurt are especially water-dense.',
          '<strong>Alcohol does not count</strong> - it increases fluid loss rather than replacing it.',
          '<strong>Sports drinks</strong> are useful mainly for sessions over about an hour, where electrolyte replacement genuinely matters.',
        ] },

        { h2: 'When you need more - and when to be careful', id: 'adjustments' },
        { h3: 'Drink more when' },
        { ul: [
          'You are exercising, especially for longer than an hour or in heat.',
          'You are in a hot, humid or high-altitude environment.',
          'You have a fever, vomiting or diarrhoea.',
          'You are pregnant or breastfeeding.',
          'You are on a high-protein or high-fibre diet.',
        ] },
        { h3: 'Take medical advice on fluid intake if' },
        { ul: [
          'You have heart failure, kidney disease or liver disease - several of these require deliberate fluid restriction.',
          'You take diuretics or medication affecting fluid balance.',
          'You are undertaking prolonged endurance events, where sodium balance matters as much as volume.',
        ] },
        { callout: '<strong>Over-drinking is a real, if uncommon, risk.</strong> Consuming very large volumes of plain water in a short period can dilute blood sodium, a condition called hyponatraemia, which is dangerous and occasionally fatal. It occurs most often in endurance athletes who drink heavily without replacing electrolytes. Spread intake through the day rather than forcing large volumes at once.', warn: true },
        { callout: MEDICAL },
      ],
      faq: [
        { q: 'How much water should I drink a day?', a: 'A reasonable baseline is about 33 ml per kilogram of body weight, so roughly 2.3 litres for a 70 kg adult. Add around 0.7 litres for an hour of exercise and up to 0.6 litres for hot conditions. Pregnancy and breastfeeding raise the requirement further.' },
        { q: 'Is eight glasses a day correct?', a: 'It is a rough approximation that happens to land near the right figure for an average-sized sedentary adult, but it has no strong evidence behind it. Requirements scale with body size, activity and climate, so a 50 kg office worker and a 90 kg labourer in the heat need very different amounts.' },
        { q: 'Does tea or coffee count towards water intake?', a: 'Yes. The diuretic effect of moderate caffeine intake is modest and does not cancel out the fluid in the drink. Tea and coffee contribute meaningfully to daily hydration for most people.' },
        { q: 'How do I know if I am drinking enough?', a: 'Urine colour is the most practical check. Pale straw to light yellow suggests good hydration; dark yellow or amber means you should drink. Note that B vitamin supplements can turn urine bright yellow regardless of hydration status.' },
        { q: 'Can I drink too much water?', a: 'Yes, though it is uncommon. Consuming very large volumes of plain water in a short time can dilute blood sodium, causing hyponatraemia, which is dangerous. It is most often seen in endurance athletes drinking heavily without replacing electrolytes. Spreading intake through the day avoids the risk.' },
        { q: 'How much water do I need while pregnant?', a: 'Pregnancy typically adds around 0.3 litres a day to baseline requirements, and breastfeeding adds substantially more - around 0.7 litres. Both figures are built into this calculator, but your midwife or doctor can advise on your specific situation.' },
        { q: 'Does food count towards hydration?', a: 'Yes - roughly 20 percent of most people\'s fluid intake comes from food. Fruit and vegetables such as cucumber, watermelon and tomatoes are particularly water-dense, as are soups, yoghurt and milk.' },
        { q: 'Should I drink more when exercising?', a: 'Yes. Add roughly 0.35 litres per 30 minutes of exercise, and more in heat. For sessions longer than about an hour, or in hot conditions, replacing electrolytes as well as water becomes important, which is where sports drinks have a genuine use.' },
      ],
      related: R('bmr', 'cal', 'bmi', 'fat', 'ideal', 'weight', 'age', 'preg'),
    },

    /* ================================================== PREGNANCY ======== */
    {
      file: 'health/pregnancy-due-date-calculator.html',
      name: 'Pregnancy Due Date Calculator',
      title: 'Due Date Calculator - Pregnancy Weeks &amp; Trimester | CalcHub',
      ogTitle: 'Due Date Calculator - Pregnancy Weeks &amp; Trimester',
      description: 'Free pregnancy due date calculator using LMP or conception date. See your estimated due date, current week, trimester and days remaining.',
      keywords: 'due date calculator, pregnancy calculator, EDD calculator, Naegele rule, pregnancy weeks calculator, conception date calculator',
      features: 'LMP and conception date methods, adjustable cycle length, current week and trimester, days remaining',
      howto: [
        { name: 'Choose your method', text: 'Calculate from the first day of your last menstrual period, or from a known conception date.' },
        { name: 'Enter the date', text: 'Pick the relevant date from the calendar.' },
        { name: 'Adjust your cycle length', text: 'If using LMP and your cycle is not 28 days, enter your actual average length.' },
        { name: 'Read the results', text: 'The calculator shows your estimated due date, current week, trimester and days remaining.' },
      ],
      body: [
        { h2: 'How is a due date calculated?', id: 'what' },
        { lead: 'A pregnancy due date - clinically the Estimated Date of Delivery (EDD) - is conventionally set at 280 days, or 40 weeks, from the first day of your last menstrual period. This calculator applies that standard method, adjusts for cycle length, and can also work backwards from a known conception date.' },
        { p: 'The 280-day convention contains a deliberate quirk worth understanding: pregnancy is dated from the last period, which is roughly two weeks <em>before</em> conception actually occurs. So at the moment of conception you are already considered "two weeks pregnant". Actual gestation is around 38 weeks; the 40-week figure includes those two notional weeks.' },

        { takeaways: [
          'The standard method adds 280 days to the first day of your last menstrual period.',
          'Pregnancy is dated from the last period, so week 1 precedes conception by about two weeks.',
          'A due date is an estimate - only about 4% of babies arrive on it exactly.',
          'Most births occur between 37 and 42 weeks, and anywhere in that window is normal.',
          'An early ultrasound dates a pregnancy more accurately than any calculation.',
        ] },

        { h2: 'How to use this due date calculator', id: 'how-to-use' },
        { steps: [
          '<strong>Choose your method.</strong> LMP is the standard clinical approach; conception date is useful if you know it precisely, for example after IVF or tracked ovulation.',
          '<strong>Enter the date.</strong> For LMP, use the <em>first</em> day of bleeding, not the last.',
          '<strong>Set your cycle length</strong> if it differs from 28 days. A longer cycle means later ovulation and a later due date.',
          '<strong>Read the results</strong> - estimated due date, the week you are currently in, your trimester and days remaining.',
        ] },

        { h2: 'Naegele\'s rule', id: 'formula' },
        { p: 'The traditional calculation, published by Franz Naegele in the early nineteenth century, is still what most clinicians use:' },
        { formula: 'EDD = First day of LMP + 1 year - 3 months + 7 days', where: [
          'Equivalent to simply adding 280 days',
          'Assumes a regular 28-day cycle with ovulation on day 14',
        ] },
        { h3: 'Adjusting for cycle length' },
        { formula: 'EDD = LMP + 280 days + (cycle length - 28)', where: [
          'A 35-day cycle shifts the due date 7 days later',
          'A 21-day cycle shifts it 7 days earlier',
        ] },
        { h3: 'From a conception date' },
        { formula: 'EDD = Conception date + 266 days', where: [
          '266 days = 38 weeks of actual gestation',
        ] },

        { h2: 'Worked example', id: 'example' },
        { p: 'Last menstrual period beginning 1 January, with a regular 28-day cycle:' },
        { ul: [
          'EDD = 1 January + 280 days = <strong>8 October</strong>',
          'Estimated conception ≈ 15 January (about 14 days after the LMP)',
          'End of first trimester ≈ 2 April (week 13)',
          'End of second trimester ≈ 9 July (week 27)',
        ] },
        { p: 'With a 35-day cycle instead, ovulation happens about a week later, and the due date moves to roughly 15 October.' },

        { h2: 'The three trimesters', id: 'trimesters' },
        { table: {
          head: ['Trimester', 'Weeks', 'What is broadly happening'],
          rows: [
            ['First', '1 - 13', 'Organ formation; morning sickness and fatigue are common; the highest risk of miscarriage'],
            ['Second', '14 - 27', 'Often the most comfortable stage; movement usually first felt around weeks 18-22; anatomy scan takes place'],
            ['Third', '28 - 40+', 'Rapid fetal growth and weight gain; increasing physical discomfort; preparation for birth'],
          ],
          note: 'Trimester boundaries vary slightly between sources and countries; these are the most commonly used divisions.',
        } },

        { h2: 'How likely is birth on the due date?', id: 'accuracy' },
        { table: {
          head: ['Timing', 'Clinical term', 'Approximate share of births'],
          rows: [
            ['Before 37 weeks', 'Preterm', 'Around 10%'],
            ['37 - 38 weeks', 'Early term', 'Around 25%'],
            ['39 - 40 weeks', 'Full term', 'Around 40%'],
            ['41 weeks', 'Late term', 'Around 20%'],
            ['42 weeks and beyond', 'Post term', 'Under 5%'],
          ],
          note: 'Only about 4% of babies are born on their exact due date. Shares are broad approximations that vary by population and by how many previous pregnancies a person has had.',
        } },
        { callout: '<strong>Think of it as a due month, not a due date.</strong> A single date is clinically convenient for scheduling scans and monitoring, but the realistic window spans several weeks. First pregnancies tend to run slightly longer than subsequent ones.' },

        { h2: 'When ultrasound dating takes over', id: 'ultrasound' },
        { p: 'A dating scan in the first trimester, measuring crown-rump length, estimates gestational age to within about five to seven days - more accurately than any calculation from dates. Clinicians will usually revise the EDD to the scan if it differs from the LMP-based date by more than about a week.' },
        { ul: [
          '<strong>Irregular cycles</strong> make LMP-based dating unreliable, because ovulation timing is unpredictable.',
          '<strong>An uncertain LMP date</strong> is common and a good reason to rely on the scan.',
          '<strong>Recent hormonal contraception</strong> can disrupt cycle regularity for several months.',
          '<strong>Bleeding in early pregnancy</strong> is sometimes mistaken for a period, shifting the calculated date by a month.',
          '<strong>IVF pregnancies</strong> are dated from the transfer date, which is known precisely and is more accurate than either method here.',
        ] },
        { callout: '<strong>This calculator is an estimate, not antenatal care.</strong> It cannot account for irregular cycles, multiple pregnancy, or any medical factor affecting your pregnancy. Your midwife, obstetrician or doctor - supported by an ultrasound scan - is the authority on your due date and your care. Seek prompt medical advice for any bleeding, severe pain, reduced fetal movement or other concern.', warn: true },
      ],
      faq: [
        { q: 'How is a pregnancy due date calculated?', a: 'The standard method adds 280 days, or 40 weeks, to the first day of your last menstrual period. This is Naegele\'s rule, and it assumes a regular 28-day cycle. If your cycle is longer or shorter, the due date shifts by the difference.' },
        { q: 'Why is pregnancy dated from the last period rather than conception?', a: 'Because the date of the last period is usually known, while the exact date of conception rarely is. It means that at the moment of conception you are already counted as about two weeks pregnant, and that the 40-week figure includes those two notional weeks. Actual gestation is around 38 weeks.' },
        { q: 'How accurate is a due date?', a: 'Only about 4 percent of babies are born on their exact due date. Roughly 60 percent arrive within a week either side, and most births happen between 37 and 42 weeks. It is more useful to think in terms of a due month than a due date.' },
        { q: 'What if my cycle is not 28 days?', a: 'Enter your actual average cycle length and the calculator adjusts the due date accordingly. A longer cycle means you ovulate later, so the due date moves later by the same number of days - a 35-day cycle shifts it about a week.' },
        { q: 'Can I calculate a due date from the conception date?', a: 'Yes. Switch the method to conception date and the calculator adds 266 days, which is 38 weeks of actual gestation. This is useful if you tracked ovulation or know the date from IVF or fertility treatment.' },
        { q: 'Which is more accurate, LMP or an ultrasound scan?', a: 'An ultrasound in the first trimester is more accurate, estimating gestational age within about five to seven days by measuring crown-rump length. Clinicians usually revise the due date to the scan if it differs from the LMP calculation by more than roughly a week.' },
        { q: 'What are the three trimesters?', a: 'The first trimester runs from weeks 1 to 13, the second from 14 to 27 and the third from 28 to birth. The divisions are conventional rather than biological, and they vary slightly between countries and sources.' },
        { q: 'How is a due date calculated for IVF?', a: 'IVF pregnancies are dated from the embryo transfer date, adjusted for the age of the embryo at transfer, which makes them the most precisely dated of all. Your fertility clinic will provide the due date rather than it being calculated from a last period.' },
        { q: 'What happens if I go past my due date?', a: 'It is common and usually not a problem - around 20 percent of pregnancies reach 41 weeks. Care teams typically increase monitoring after the due date and will discuss induction somewhere between 41 and 42 weeks. That decision belongs with your midwife or obstetrician.' },
      ],
      related: R('age', 'bmi', 'water', 'cal', 'bmr', 'ideal', 'fat', 'weight'),
    },
  ],
};
