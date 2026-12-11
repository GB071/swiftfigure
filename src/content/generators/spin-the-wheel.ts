// Written for US/UK/EU readers on 2026-12-05. Every probability comes from
// tools/figures/spin-the-wheel.mts, which uses the wheel's own functions.
// Replaces the Decision Maker (generators/decision-maker).
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  h1: "Spin the Wheel",
  intro: "Type the names or options, one per line, and spin. The wheel picks one at random, with every entry equally likely.",
  title: "Spin the Wheel - Random Name Picker Wheel",
  ogTitle: "Spin the Wheel - Random Name Picker",
  description:
    "Free spin the wheel random name picker. Add names or options, spin, and get a fair winner. Remove winners as you go, go full screen and share your wheel.",
  keywords:
    "spin the wheel, random name picker, name picker wheel, wheel spinner, random picker wheel, decision wheel, spinner wheel, random choice wheel, classroom name picker, yes or no wheel",
  features:
    "Up to 100 names or options; fair random pick from the browser's cryptographic generator; animated wheel that respects reduced-motion settings; remove the winner after each spin; shuffle, sort and clear the list; full screen mode for classrooms; share a link to your wheel; runs entirely in your browser",
  appCategory: "UtilitiesApplication",
  howto: [
    { name: "Enter your names", text: "Type or paste the names or options into the box, one per line. Up to 100 entries fit on the wheel." },
    { name: "Spin", text: "Press Spin or click the wheel. It turns for a few seconds and slows to a stop." },
    { name: "Read the winner", text: "The entry under the pointer is the winner, and it is also written below the wheel." },
    { name: "Spin again", text: "Tick Remove the winner after each spin to take each winner off the wheel before the next spin." },
  ],
  body: [
    { h2: "What this wheel does", id: "what" },
    {
      lead: "Spin the Wheel is a random name picker. Type a list of names or options, press Spin, and the wheel turns, slows down and stops on one entry. With <strong>6</strong> names on the wheel, each one has a <strong>16.67%</strong> chance of being picked on every spin.",
    },
    {
      p: "The winner is chosen the moment you press Spin, using the random number generator built into your browser, and the wheel then turns to land on it. The animation is for show; the choice itself is a fair draw in which every line on the list has the same chance.",
    },
    {
      takeaways: [
        "Every entry has the same chance: 1 in N, where N is the number of lines.",
        "Each spin is independent. A name that just won is as likely to win again as any other.",
        "Tick Remove the winner after each spin to pick everyone once, in a random order.",
        "Typing a name twice doubles its chance. That is the way to weight an entry.",
        "Your list stays in your browser. Nothing is uploaded or saved.",
      ],
    },

    { h2: "How to use the wheel", id: "how-to-use" },
    {
      steps: [
        "<strong>Add your entries.</strong> Type or paste names, options or prizes into the box, one per line. Blank lines are ignored, and up to 100 entries fit on the wheel. Long entries are shortened on the wheel but shown in full when they win.",
        "<strong>Spin.</strong> Press Spin or click anywhere on the wheel. The list is locked while the wheel turns.",
        "<strong>Read the winner.</strong> The pointer at the top marks the winner, and its name appears below the wheel.",
        "<strong>Keep going.</strong> With Remove the winner after each spin ticked, the winner comes off the list when you spin again. The page keeps a list of winners so far until you leave it.",
        "<strong>Go full screen.</strong> Full screen shows the wheel large enough for a classroom or a meeting room screen. Press Exit full screen or Esc to return.",
        "<strong>Sound.</strong> The wheel ticks as each slice passes the pointer and plays a short chime for the winner. Press Sound on to switch it off; the site remembers your choice on this device.",
      ],
    },
    {
      p: "Under More options you can shuffle the list, sort it from A to Z or clear it. Shuffling and sorting move the names around the wheel but do not change anyone's chance of winning.",
    },

    { h2: "Ways to use a name picker wheel", id: "uses" },
    {
      ul: [
        "<strong>Classrooms.</strong> Pick who answers next, who presents first or which group takes which topic. Turn on Remove the winner so every student gets a turn before anyone is picked twice.",
        "<strong>Giveaways and raffles.</strong> Paste the list of entrants and spin once for each prize. Spinning in front of an audience, or on a shared screen, shows that the draw was not chosen by hand.",
        "<strong>Team meetings.</strong> Choose who runs the stand-up, takes notes or speaks first, or put agenda items in a random order.",
        "<strong>Games and parties.</strong> Choose who goes first, pick a forfeit or a truth-or-dare question, or draw teams one name at a time.",
        "<strong>Yes or no, and everyday choices.</strong> Put Yes and No on the wheel, or the restaurants, films or chores you cannot decide between.",
      ],
    },
    {
      callout: "<strong>Let the wheel settle small choices.</strong> When the options are close and the choice is easy to undo, such as where to eat or which film to watch, a spin saves time. Notice how you feel about the result: relief or disappointment often tells you which option you wanted. For decisions that are big, hard to reverse or affect other people, weigh them properly instead, for example with the <a href=\"/productivity/pros-cons\">pros and cons list</a>.",
    },

    { h2: "Is the wheel fair?", id: "fairness" },
    {
      p: "Yes. When you press Spin, the winner is drawn with <code>crypto.getRandomValues</code>, the cryptographic random number generator built into every modern browser. The draw uses rejection sampling, so no entry is even slightly favored by the way the random number is converted to a position on the list. The wheel then turns to the chosen entry; where it starts, how fast it spins and the order of the names make no difference.",
    },
    {
      formula: "Chance of winning one spin = 1 / N",
      where: ["N = number of entries on the wheel (lines in the box)"],
    },
    {
      table: {
        head: ["Entries on the wheel", "Chance per spin"],
        rows: [
          ["2", "50.00%"],
          ["3", "33.33%"],
          ["4", "25.00%"],
          ["5", "20.00%"],
          ["6", "16.67%"],
          ["10", "10.00%"],
          ["20", "5.00%"],
          ["30", "3.33%"],
          ["50", "2.00%"],
          ["100", "1.00%"],
        ],
        num: [0, 1],
      },
    },
    {
      p: "As a check, the figure script behind this page drew 600,000 winners from a 6-entry list with the same function the wheel uses. Each entry's share came out very close to the exact 16.67%, and a new run gives slightly different counts, as random draws should.",
    },

    { h2: "Repeat winners are normal", id: "repeats" },
    {
      p: "Each spin is independent: the wheel has no memory, and an entry that just won is exactly as likely to win the next spin as any other. With 6 entries, the next winner is the same as the last one 16.7% of the time. A particular name winning twice in a row is rarer: 2.78% with 6 entries, because both spins have to land on it.",
    },
    {
      p: "The table shows the chance that one particular entry wins at least once in a number of spins when winners stay on the wheel. The formula is 1 - (1 - 1/N)<sup>k</sup> for N entries and k spins.",
    },
    {
      table: {
        head: ["Entries", "1 spin", "5 spins", "10 spins", "20 spins", "30 spins"],
        rows: [
          ["6", "16.7%", "59.8%", "83.8%", "97.4%", "99.6%"],
          ["10", "10.0%", "41.0%", "65.1%", "87.8%", "95.8%"],
          ["20", "5.0%", "22.6%", "40.1%", "64.2%", "78.5%"],
          ["30", "3.3%", "15.6%", "28.8%", "49.2%", "63.8%"],
        ],
        num: [0, 1, 2, 3, 4, 5],
        note: "Winners stay on the wheel. On average it takes N spins for a particular entry to win once: 6 spins with 6 entries, 30 with 30.",
      },
    },
    {
      p: "So in a class of 30, spinning 30 times with winners left on the wheel leaves any given student a 36.2% chance of never being picked, while some others are picked more than once. If everyone should get a turn, tick <strong>Remove the winner after each spin</strong>. Each spin then picks from the names not yet drawn, so a given student is picked within k spins with a chance of k/N: 16.7% in the first 5 spins out of 30, 33.3% in the first 10, and certainly by the 30th.",
    },

    { h2: "Giving an entry more chances", id: "weighting" },
    {
      p: "Every line on the list is one equal slice of the wheel, so an entry typed twice has two slices and twice the chance. With 5 names and one of them listed twice, there are 6 lines: the doubled name wins 33.3% of spins and each of the others 16.7%. This is useful for a raffle where some people bought two tickets. To keep the draw even, check the list for accidental duplicates before you spin.",
    },

    { h2: "Your names stay private", id: "privacy" },
    {
      p: "The wheel runs entirely in your browser. The names you type are not uploaded, logged or stored on any server, and the page does not save them on your device, so they are gone when you close or reload the page.",
    },
    {
      p: "The one exception is a link you choose to share. The Share button builds a link that contains your list and the Remove the winner setting, so the person who opens it sees the same wheel. Anyone with the link can read the names in it, so do not share a link to a list you want to keep private.",
    },
  ],
  faq: [
    {
      q: "Is the spin the wheel picker really random?",
      a: "Yes. The winner is drawn with your browser's cryptographic random number generator when you press Spin, and every entry has the same chance: 1 in the number of entries. The wheel's animation then turns to the chosen entry.",
    },
    {
      q: "What are the odds of each name being picked?",
      a: "1 divided by the number of entries. With 6 names each has a 16.67% chance per spin, with 20 names 5.00% and with 30 names 3.33%.",
    },
    {
      q: "Why did the same name win twice in a row?",
      a: "Because each spin is independent. With 6 entries, the next winner matches the last one 16.7% of the time. Tick Remove the winner after each spin if every entry should be picked only once.",
    },
    {
      q: "How do I make sure everyone gets picked once?",
      a: "Tick Remove the winner after each spin. Each winner comes off the wheel before the next spin, so every entry is picked exactly once, in a random order, until the wheel is empty.",
    },
    {
      q: "How many names can I put on the wheel?",
      a: "Up to 100. Extra lines are left off the wheel and the page tells you how many. Long names are shortened on the wheel but shown in full when they win.",
    },
    {
      q: "Can I give one option a better chance?",
      a: "Yes. Every line is one equal slice, so type an option twice to double its chance. With 5 names and one listed twice, that name wins 33.3% of spins and each of the others 16.7%.",
    },
    {
      q: "Are my names saved or uploaded?",
      a: "No. The wheel runs in your browser and nothing is sent to a server or saved on your device. A share link you create does contain the list, so anyone you send it to can read the names.",
    },
    {
      q: "Can I use it on a classroom screen?",
      a: "Yes. Press Full screen to show the wheel large on a projector or smart board, then press Exit full screen or Esc when you are done.",
    },
  ],
  related: [
    "generators/random-number",
    "generators/random-name",
    "productivity/pros-cons",
    "time/countdown-timer",
    "productivity/pomodoro-timer",
    "productivity/todo-list",
  ],
};

export default content;
