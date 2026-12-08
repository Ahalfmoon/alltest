import type { QuizConfig } from "../types";

export const sevenSinsQuiz: QuizConfig = {
  slug: "seven-sins-test",
  name: "Seven Sins Test",
  badge: "Personality",
  category: "Personality & Vibes",
  h1: "Which Deadly Sin Are You?",
  tagline: "12 questions to find your most dominant deadly sin — we're all a little guilty.",
  cardHook: "Which sin is running your life? Be honest, it's anonymous.",
  symbol: "😈",
  gradient: ["#EF4444", "#450A0A"],
  metaTitle: "Seven Sins Test: Which Deadly Sin Are You? (Free 2-Min Quiz)",
  metaDescription:
    "Take this free 12-question Seven Sins test to see whether pride, envy, wrath, sloth, greed, gluttony or lust is your dominant energy. Instant, shareable result.",
  characters: [
    {
      id: "pride",
      name: "Pride",
      title: "main character, obviously",
      keywords: ["confident", "expressive", "proud"],
      description:
        "You have a very healthy sense of your own main-character energy, and honestly, the confidence is working. You want to be seen doing well, not just doing well quietly. Under the bravado is someone who genuinely cares what people think — and that's the plot twist.",
      quote: "humble? i've heard of it.",
      symbol: "👑",
      gradient: ["#FCD34D", "#92400E"],
      buddy: "envy",
    },
    {
      id: "envy",
      name: "Envy",
      title: "keeping score quietly",
      keywords: ["observant", "ambitious", "comparative"],
      description:
        "You keep a quiet mental scoreboard, and you notice exactly who has what you want. It isn't malice — it's a very sharp radar for what you're missing. Used well, that radar becomes a map of your next move.",
      quote: "no i'm happy for them. anyway.",
      symbol: "💚",
      gradient: ["#4ADE80", "#14532D"],
      buddy: "pride",
    },
    {
      id: "wrath",
      name: "Wrath",
      title: "sweet until the switch flips",
      keywords: ["passionate", "direct", "fired-up"],
      description:
        "Your patience has a limit, and everyone finds out where it is eventually. You feel things fast and hot, but you cool down faster than people expect. The trick is that your anger is almost always about something you actually care about.",
      quote: "i'm not mad. i'm just... specific.",
      symbol: "🔥",
      gradient: ["#F87171", "#7F1D1D"],
      buddy: "sloth",
    },
    {
      id: "sloth",
      name: "Sloth",
      title: "horizontal by choice",
      keywords: ["relaxed", "selective", "cozy"],
      description:
        "You have mastered the art of doing exactly enough and then going horizontal. You aren't lazy — you are deeply committed to saving energy for things that actually matter to you. Your couch has seen things.",
      quote: "i'll do it. emotionally, i already did.",
      symbol: "🦥",
      gradient: ["#A5B4FC", "#3730A3"],
      buddy: "wrath",
    },
    {
      id: "greed",
      name: "Greed",
      title: "one more, then one more",
      keywords: ["ambitious", "acquisitive", "driven"],
      description:
        "You like nice things, and you are refreshingly honest about it. One more upgrade, one more option, one more thing you definitely deserve. The fun part is that you are usually good at getting it.",
      quote: "it's not hoarding if it's curated.",
      symbol: "💰",
      gradient: ["#FBBF24", "#78350F"],
      buddy: "gluttony",
    },
    {
      id: "gluttony",
      name: "Gluttony",
      title: "dessert is a love language",
      keywords: ["indulgent", "joyful", "appetite-driven"],
      description:
        "You believe good things are meant to be enjoyed, preferably twice. Your appetite for comfort, flavor and 'one more episode' is unmatched, and you make indulgence look fun. Moderation is a lovely idea you fully support for other people.",
      quote: "one more bite. okay, three more.",
      symbol: "🍰",
      gradient: ["#FDA4AF", "#9F1239"],
      buddy: "greed",
    },
    {
      id: "lust",
      name: "Lust",
      title: "in love with the feeling",
      keywords: ["passionate", "magnetic", "dreamy"],
      description:
        "You are drawn to intensity: the spark, the chase, the feeling of being completely interested in something or someone. You romanticize small moments and turn them into whole stories. Boredom is your only real enemy.",
      quote: "in love with the feeling of it.",
      symbol: "💋",
      gradient: ["#F472B6", "#831843"],
      buddy: "balanced",
    },
    {
      id: "balanced",
      name: "The Balanced One",
      title: "shockingly well-adjusted",
      keywords: ["grounded", "self-aware", "steady"],
      description:
        "Somehow you got the one thing the other sins can't buy: perspective. You enjoy things without letting them run you, and you usually know when to stop. People find your calm slightly suspicious — and honestly, fair.",
      quote: "everything in moderation, including this quiz.",
      symbol: "🕊️",
      gradient: ["#67E8F9", "#155E75"],
      buddy: "lust",
    },
  ],
  questions: [
    {
      text: "Your friend gets the thing you've wanted for years. First feeling?",
      isValue: true,
      options: [
        { text: "Good for them. I'll get a better one.", scores: { pride: 2, greed: 1 } },
        { text: "I'm happy for them. I'm also refreshing their page.", scores: { envy: 2, gluttony: 1 } },
        { text: "I need to breathe before I say something I mean.", scores: { wrath: 2, balanced: 1 } },
        { text: "Honestly? I'm too tired to have feelings about it.", scores: { sloth: 2, lust: 1 } },
      ],
    },
    {
      text: "What actually motivates you most days?",
      options: [
        { text: "Being seen as someone who has it together", scores: { pride: 2, lust: 1 } },
        { text: "The gap between me and where I want to be", scores: { envy: 2, greed: 1 } },
        { text: "Proving the doubters wrong, quietly", scores: { wrath: 2, balanced: 1 } },
        { text: "A really good nap and a snack", scores: { sloth: 2, gluttony: 1 } },
      ],
    },
    {
      text: "The group orders one dessert to share. You...",
      options: [
        { text: "Take the biggest piece and act surprised", scores: { greed: 2, pride: 1 } },
        { text: "Order a second dessert 'for the table'", scores: { gluttony: 2, sloth: 1 } },
        { text: "Convince everyone to get what I actually want", scores: { lust: 2, envy: 1 } },
        { text: "Split it evenly, and actually mean it", scores: { balanced: 2, wrath: 1 } },
      ],
    },
    {
      text: "You're scrolling social media. What are you actually doing?",
      options: [
        { text: "Posting the highlight reel and checking the likes", scores: { pride: 2, lust: 1 } },
        { text: "Comparing my life to everyone's for an hour", scores: { envy: 2, wrath: 1 } },
        { text: "Adding three things to my cart and buying none", scores: { greed: 2, sloth: 1 } },
        { text: "Saving recipes I will never cook", scores: { gluttony: 2, balanced: 1 } },
      ],
    },
    {
      text: "Your most-used app is...",
      isValue: true,
      options: [
        { text: "A shopping app with 47 things in the cart", scores: { greed: 2, envy: 1 } },
        { text: "A food delivery app, opened daily", scores: { gluttony: 2, sloth: 1 } },
        { text: "A dating app I treat like a game", scores: { lust: 2, pride: 1 } },
        { text: "The notes app where I rant and delete", scores: { balanced: 2, wrath: 1 } },
      ],
    },
    {
      text: "Someone takes credit for your work. You...",
      options: [
        { text: "Correct the record, loudly, with receipts", scores: { wrath: 2, pride: 1 } },
        { text: "Let it go, but I'm definitely not helping them again", scores: { sloth: 2, greed: 1 } },
        { text: "Want the credit more than I want the win", scores: { lust: 2, envy: 1 } },
        { text: "Address it once, calmly, then move on", scores: { balanced: 2, gluttony: 1 } },
      ],
    },
    {
      text: "In a group project, you're the one who...",
      options: [
        { text: "Volunteers to present because I'm good at it", scores: { pride: 2, gluttony: 1 } },
        { text: "Quietly tracks who's doing the least", scores: { envy: 2, greed: 1 } },
        { text: "Keeps the peace until someone tests me", scores: { wrath: 2, lust: 1 } },
        { text: "Does my part well and goes home", scores: { sloth: 2, balanced: 1 } },
      ],
    },
    {
      text: "A friend asks for brutal honesty. You...",
      isValue: true,
      options: [
        { text: "Give the honest answer, carefully", scores: { pride: 2, sloth: 1 } },
        { text: "Give the answer with a little too much truth", scores: { envy: 2, wrath: 1 } },
        { text: "Give the answer that keeps the peace", scores: { greed: 2, lust: 1 } },
        { text: "Ask what they actually want first", scores: { gluttony: 2, balanced: 1 } },
      ],
    },
    {
      text: "Your notes app is full of...",
      options: [
        { text: "Ideas for making more money", scores: { greed: 2, wrath: 1 } },
        { text: "Restaurants I want to try", scores: { gluttony: 2, envy: 1 } },
        { text: "Unsent messages to people I like", scores: { lust: 2, sloth: 1 } },
        { text: "An actual to-do list I finish", scores: { balanced: 2, pride: 1 } },
      ],
    },
    {
      text: "What's your relationship with rules?",
      options: [
        { text: "I follow the ones that make sense to me", scores: { pride: 2, sloth: 1 } },
        { text: "I follow them while judging everyone who doesn't", scores: { envy: 2, wrath: 1 } },
        { text: "Rules are more like suggestions", scores: { greed: 2, lust: 1 } },
        { text: "I break them in small, delicious ways", scores: { gluttony: 2, balanced: 1 } },
      ],
    },
    {
      text: "Your guilty pleasure, no judgment...",
      options: [
        { text: "Watching the drama unfold from a safe distance", scores: { wrath: 2, envy: 1 } },
        { text: "An entire afternoon in bed with snacks", scores: { sloth: 2, gluttony: 1 } },
        { text: "Romanticizing a person I've spoken to once", scores: { lust: 2, pride: 1 } },
        { text: "A fancy coffee and zero regrets", scores: { balanced: 2, greed: 1 } },
      ],
    },
    {
      text: "Be honest — what's your real vice?",
      isValue: true,
      options: [
        { text: "I hold onto a grudge like a collectible", scores: { wrath: 2, pride: 1 } },
        { text: "I procrastinate, then compare myself to people who didn't", scores: { sloth: 2, envy: 1 } },
        { text: "I chase the feeling, then the next one", scores: { lust: 2, greed: 1 } },
        { text: "I'm fairly balanced, which is its own flex", scores: { balanced: 2, gluttony: 1 } },
      ],
    },
  ],
  faq: [
    {
      question: "Is this Seven Sins test accurate?",
      answer:
        "It is a playful personality quiz inspired by the classic seven deadly sins as cultural archetypes — not a religious judgment, moral assessment or psychological evaluation. Enjoy it as entertainment and a fun way to reflect on your habits.",
    },
    {
      question: "How many questions is this test?",
      answer:
        "Twelve quick multiple-choice questions, and it takes about two minutes. There are no right or wrong answers — just pick whichever option feels most honest.",
    },
    {
      question: "How is my sin chosen?",
      answer:
        "Each answer gives 2 points to your strongest match and 1 point to a secondary sin. A few value questions count during tie-breaking, and the highest total becomes your result.",
    },
    {
      question: "What does getting Sloth mean?",
      answer:
        "Sloth is a playful archetype for the person who protects their downtime and saves energy for what matters. It is not a flaw or a diagnosis — it is just the vibe your answers leaned toward today.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Yes — you can retake it any time, download your result card in four themes, copy your result text, or share it to X and Pinterest.",
    },
  ],
  related: ["animal-personality-test", "superpower-test", "emo-test"],
};
