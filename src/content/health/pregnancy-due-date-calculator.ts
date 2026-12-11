// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { PREGNANCY_SOURCES } from "@/formulas/health";

const content: ToolContent = {
  sources: PREGNANCY_SOURCES,
  "h1": "Pregnancy Due Date Calculator",
  "intro": "Estimate your baby's due date and track your current pregnancy week.",
  "title": "Due Date Calculator - Pregnancy Weeks &amp; Trimester",
  "ogTitle": "Due Date Calculator - Pregnancy Weeks &amp; Trimester",
  "description": "Free pregnancy due date calculator using LMP or conception date. See your estimated due date, current week, trimester and days remaining.",
  "keywords": "due date calculator, pregnancy calculator, EDD calculator, Naegele rule, pregnancy weeks calculator, conception date calculator",
  "features": "LMP and conception date methods, adjustable cycle length, current week and trimester, days remaining",
  "appCategory": "HealthApplication",
  "howto": [
    {
      "name": "Choose your method",
      "text": "Calculate from the first day of your last menstrual period, or from a known conception date."
    },
    {
      "name": "Enter the date",
      "text": "Pick the relevant date from the calendar."
    },
    {
      "name": "Adjust your cycle length",
      "text": "If using LMP and your cycle is not 28 days, enter your actual average length."
    },
    {
      "name": "Read the results",
      "text": "The calculator shows your estimated due date, current week, trimester and days remaining."
    }
  ],
  "body": [
    {
      "h2": "How is a due date calculated?",
      "id": "what"
    },
    {
      "lead": "A pregnancy due date - clinically the Estimated Date of Delivery (EDD) - is conventionally set at 280 days, or 40 weeks, from the first day of your last menstrual period. This calculator applies that standard method, adjusts for cycle length, and can also work backwards from a known conception date."
    },
    {
      "p": "The 280-day convention contains a deliberate quirk worth understanding: pregnancy is dated from the last period, which is roughly two weeks <em>before</em> conception actually occurs. So at the moment of conception you are already considered \"two weeks pregnant\". Actual gestation is around 38 weeks; the 40-week figure includes those two notional weeks."
    },
    {
      // Sources (checked 2026-12-01):
      // - Term definitions (early/full/late/post term): ACOG Committee Opinion
      //   579, "Definition of Term Pregnancy" (2013, reaffirmed).
      // - Cycle-length correction: Parikh's rule (StatPearls, "Estimated Date
      //   of Delivery"); ACOG Committee Opinion 700 for dating conventions.
      // The previous table of birth shares by week and the "60% within a
      // week" and "20% reach 41 weeks" figures had no source and were removed.
      "takeaways": [
        "The standard method adds 280 days to the first day of your last menstrual period.",
        "Pregnancy is dated from the last period, so week 1 precedes conception by about two weeks.",
        "A due date is an estimate: most babies arrive in the weeks around it, not on the day itself.",
        "Most births occur between 37 and 42 weeks, and anywhere in that window is normal.",
        "An early ultrasound dates a pregnancy more accurately than any calculation."
      ]
    },
    {
      "h2": "How to use this due date calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>Choose your method.</strong> LMP is the standard clinical approach; conception date is useful if you know it precisely, for example after IVF or tracked ovulation.",
        "<strong>Enter the date.</strong> For LMP, use the <em>first</em> day of bleeding, not the last.",
        "<strong>Set your cycle length</strong> if it differs from 28 days. A longer cycle means later ovulation and a later due date.",
        "<strong>Read the results</strong> - estimated due date, the week you are currently in, your trimester and days remaining."
      ]
    },
    {
      "h2": "Naegele's rule",
      "id": "formula"
    },
    {
      "p": "The traditional calculation, published by Franz Naegele in the early nineteenth century, is still what most clinicians use:"
    },
    {
      "formula": "EDD = First day of LMP + 1 year - 3 months + 7 days",
      "where": [
        "Close to adding 280 days: the month arithmetic gives 280 to 283 days depending on the months, so the calculator adds exactly 280",
        "Assumes a regular 28-day cycle with ovulation on day 14"
      ]
    },
    {
      "h3": "Adjusting for cycle length"
    },
    {
      "formula": "EDD = LMP + 280 days + (cycle length - 28)",
      "where": [
        "A 35-day cycle shifts the due date 7 days later",
        "A 21-day cycle shifts it 7 days earlier"
      ]
    },
    {
      "h3": "From a conception date"
    },
    {
      "formula": "EDD = Conception date + 266 days",
      "where": [
        "266 days = 38 weeks of actual gestation"
      ]
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "Last menstrual period beginning 1 January, with a regular 28-day cycle:"
    },
    {
      "ul": [
        "EDD = 1 January + 280 days = <strong>8 October</strong>",
        "Estimated conception ≈ 15 January (about 14 days after the LMP)",
        "Second trimester starts 2 April (13 weeks)",
        "Third trimester starts 16 July (28 weeks)"
      ]
    },
    {
      "p": "With a 35-day cycle instead, ovulation happens about a week later, and the due date moves to 15 October."
    },
    {
      "h2": "The three trimesters",
      "id": "trimesters"
    },
    {
      "table": {
        "head": [
          "Trimester",
          "Weeks",
          "What is broadly happening"
        ],
        "rows": [
          [
            "First",
            "Up to 12 weeks 6 days",
            "Organ formation; morning sickness and fatigue are common; the highest risk of miscarriage"
          ],
          [
            "Second",
            "13 weeks to 27 weeks 6 days",
            "Often the most comfortable stage; movement usually first felt around weeks 18-22; anatomy scan takes place"
          ],
          [
            "Third",
            "28 weeks to birth",
            "Rapid fetal growth and weight gain; increasing physical discomfort; preparation for birth"
          ]
        ],
        "note": "The calculator follows the NHS: the second trimester starts at 13 weeks and the third at 28 weeks. Some US sources start the second trimester at 14 weeks."
      }
    },
    {
      "h2": "How likely is birth on the due date?",
      "id": "accuracy"
    },
    {
      "table": {
        "head": [
          "Birth at",
          "Clinical term"
        ],
        "rows": [
          [
            "Before 37 weeks",
            "Preterm"
          ],
          [
            "37 weeks 0 days - 38 weeks 6 days",
            "Early term"
          ],
          [
            "39 weeks 0 days - 40 weeks 6 days",
            "Full term"
          ],
          [
            "41 weeks 0 days - 41 weeks 6 days",
            "Late term"
          ],
          [
            "42 weeks and beyond",
            "Post term"
          ]
        ],
        "note": "Terms as defined by the American College of Obstetricians and Gynecologists."
      }
    },
    {
      "callout": "<strong>Think of it as a due month, not a due date.</strong> A single date is clinically convenient for scheduling scans and monitoring, but the realistic window spans several weeks. First pregnancies tend to run slightly longer than subsequent ones."
    },
    {
      "h2": "When ultrasound dating takes over",
      "id": "ultrasound"
    },
    {
      "p": "A dating scan in the first trimester, measuring crown-rump length, estimates gestational age to within about five to seven days - more accurately than any calculation from dates. Clinicians will usually revise the EDD to the scan if it differs from the LMP-based date by more than about a week."
    },
    {
      "ul": [
        "<strong>Irregular cycles</strong> make LMP-based dating unreliable, because ovulation timing is unpredictable.",
        "<strong>An uncertain LMP date</strong> is common and a good reason to rely on the scan.",
        "<strong>Recent hormonal contraception</strong> can disrupt cycle regularity for several months.",
        "<strong>Bleeding in early pregnancy</strong> is sometimes mistaken for a period, shifting the calculated date by a month.",
        "<strong>IVF pregnancies</strong> are dated from the transfer date, which is known precisely and is more accurate than either method here."
      ]
    },
    {
      "callout": "<strong>This calculator is an estimate, not antenatal care.</strong> It cannot account for irregular cycles, multiple pregnancy, or any medical factor affecting your pregnancy. Your midwife, obstetrician or doctor - supported by an ultrasound scan - is the authority on your due date and your care. Seek prompt medical advice for any bleeding, severe pain, reduced fetal movement or other concern.",
      "warn": true
    }
  ],
  "faq": [
    {
      "q": "How is a pregnancy due date calculated?",
      "a": "The standard method adds 280 days, or 40 weeks, to the first day of your last menstrual period. This is Naegele's rule, and it assumes a regular 28-day cycle. If your cycle is longer or shorter, the due date shifts by the difference."
    },
    {
      "q": "Why is pregnancy dated from the last period rather than conception?",
      "a": "Because the date of the last period is usually known, while the exact date of conception rarely is. It means that at the moment of conception you are already counted as about two weeks pregnant, and that the 40-week figure includes those two notional weeks. Actual gestation is around 38 weeks."
    },
    {
      "q": "How accurate is a due date?",
      "a": "Few babies are born on their exact due date, and most births happen between 37 and 42 weeks. It is more useful to think in terms of a due month than a due date."
    },
    {
      "q": "What if my cycle is not 28 days?",
      "a": "Enter your actual average cycle length and the calculator adjusts the due date accordingly. A longer cycle means you ovulate later, so the due date moves later by the same number of days - a 35-day cycle shifts it about a week."
    },
    {
      "q": "Can I calculate a due date from the conception date?",
      "a": "Yes. Switch the method to conception date and the calculator adds 266 days, which is 38 weeks of actual gestation. This is useful if you tracked ovulation or know the date from IVF or fertility treatment."
    },
    {
      "q": "Which is more accurate, LMP or an ultrasound scan?",
      "a": "An ultrasound in the first trimester is more accurate, estimating gestational age within about five to seven days by measuring crown-rump length. Clinicians usually revise the due date to the scan if it differs from the LMP calculation by more than roughly a week."
    },
    {
      "q": "What are the three trimesters?",
      "a": "Following the NHS, the first trimester runs to the end of week 12, the second from 13 weeks to the end of week 27 and the third from 28 weeks to birth. The divisions are conventional rather than biological, and some US sources start the second trimester at 14 weeks."
    },
    {
      "q": "How is a due date calculated for IVF?",
      "a": "IVF pregnancies are dated from the embryo transfer date, adjusted for the age of the embryo at transfer, which makes them the most precisely dated of all. Your fertility clinic will provide the due date rather than it being calculated from a last period."
    },
    {
      "q": "What happens if I go past my due date?",
      "a": "It is common and usually not a problem. Care teams typically increase monitoring after the due date and will discuss induction somewhere between 41 and 42 weeks. That decision belongs with your midwife or obstetrician."
    }
  ],
  "related": [
    "time/age-calculator",
    "health/bmi-calculator",
    "health/water-intake",
    "health/calorie-calculator",
    "health/bmr-calculator",
    "health/ideal-weight-calculator",
    "health/body-fat-calculator",
    "conversion/weight-converter"
  ]
};

export default content;
