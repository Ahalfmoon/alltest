import type { QuizConfig } from "../types";

export const decisionMakingStyleQuiz: QuizConfig = {
  slug: "decision-making-style-test",
  name: "Decision Making Style Test",
  badge: "Work & Learning",
  category: "Work & Learning",
  h1: "What's Your Decision-Making Style?",
  tagline: "12 questions to reveal how you actually make up your mind.",
  cardHook: "Logic, gut, or group chat? Your decision style is showing.",
  symbol: "🧩",
  gradient: ["#94A3B8", "#1E293B"],
  metaTitle: "Decision Making Style Test: What's Your Decision Style? (2-Min Quiz)",
  metaDescription:
    "Are you an analytical, intuitive, deliberate or spontaneous decision-maker? Take this free 12-question test and get your decision-making style in two minutes.",
  characters: [
    {
      id: "analytical",
      name: "The Analyst",
      title: "spreadsheet for everything",
      keywords: ["logical", "careful", "objective"],
      description:
        "You feel calmer once the options are on paper, ranked and color-coded. You trust evidence over vibes, and you would rather spend an extra hour researching than a year regretting. People come to you when they need a decision that actually holds up.",
      quote: "if in doubt, make a spreadsheet.",
      symbol: "📊",
      gradient: ["#94A3B8", "#334155"],
      buddy: "intuitive",
    },
    {
      id: "intuitive",
      name: "The Gut-Feeler",
      title: "trusts the feeling first",
      keywords: ["instinctive", "fast", "perceptive"],
      description:
        "You usually know before you can explain why, and you have learned to trust that quiet internal ping. Your choices can look impulsive from the outside, but they are built on a hundred tiny details you noticed without trying. You are rarely wrong about people.",
      quote: "my gut doesn't do footnotes.",
      symbol: "🔮",
      gradient: ["#F472B6", "#BE185D"],
      buddy: "analytical",
    },
    {
      id: "deliberate",
      name: "The Deliberator",
      title: "sleeps on every option",
      keywords: ["thoughtful", "patient", "thorough"],
      description:
        "You believe a good decision needs a night, a walk, and maybe a second night. You are not indecisive — you are giving the choice enough room to show you what it really is. When you finally commit, you commit properly.",
      quote: "let me think about it. i mean it.",
      symbol: "🗓️",
      gradient: ["#818CF8", "#3730A3"],
      buddy: "spontaneous",
    },
    {
      id: "spontaneous",
      name: "The Spontaneous One",
      title: "decides mid-sentence",
      keywords: ["quick", "bold", "adaptable"],
      description:
        "You would rather choose and course-correct than sit in the waiting room of indecision. Your best decisions have come from saying yes before your brain could build a case against it. Regret is not really your style.",
      quote: "i'll figure it out on the way.",
      symbol: "⚡",
      gradient: ["#FBBF24", "#B45309"],
      buddy: "deliberate",
    },
    {
      id: "collaborative",
      name: "The Collaborator",
      title: "group chat decides",
      keywords: ["inclusive", "open", "social"],
      description:
        "You think out loud, and you think best with other people in the room. A decision feels right when everyone has been heard, even if it takes three group chats to get there. You are the reason no one feels left out of the plan.",
      quote: "we'll figure it out together.",
      symbol: "🤝",
      gradient: ["#34D399", "#047857"],
      buddy: "decisive",
    },
    {
      id: "cautious",
      name: "The Cautious One",
      title: "worst-case scanner",
      keywords: ["careful", "protective", "aware"],
      description:
        "Before you choose, you have already lived through every possible way it could go wrong. It is not pessimism — it is a very thorough kind of care. When you finally say yes, everyone knows it has been checked twice.",
      quote: "what's the worst that could happen? i made a list.",
      symbol: "🛡️",
      gradient: ["#A5B4FC", "#4338CA"],
      buddy: "balanced",
    },
    {
      id: "decisive",
      name: "The Decider",
      title: "picks in ten seconds",
      keywords: ["direct", "confident", "clear"],
      description:
        "You treat a decision as a thing to finish, not a place to live. You would rather move with imperfect information than lose a week to what-ifs. People love having you around when the group is stuck.",
      quote: "we can debate it, or we can do it.",
      symbol: "🎯",
      gradient: ["#F87171", "#991B1B"],
      buddy: "collaborative",
    },
    {
      id: "balanced",
      name: "The Balanced Mind",
      title: "a little of everything",
      keywords: ["even", "adaptive", "steady"],
      description:
        "You read the situation, take a little logic and a little instinct, and land somewhere that feels right. You are not wishy-washy — you just don't believe one style fits every moment. Your calm is genuinely contagious.",
      quote: "there's usually a middle way.",
      symbol: "⚖️",
      gradient: ["#67E8F9", "#0E7490"],
      buddy: "cautious",
    },
  ],
  questions: [
    {
      text: "A big decision lands in your lap. What's your first move?",
      isValue: true,
      options: [
        { text: "Build a quick pros-and-cons list before I feel anything", scores: { analytical: 2, balanced: 1 } },
        { text: "Ask for 24 hours and sleep on it", scores: { deliberate: 2, cautious: 1 } },
        { text: "Go with the first option that feels right", scores: { intuitive: 2, decisive: 1 } },
        { text: "Decide out loud while I'm still talking", scores: { spontaneous: 2, collaborative: 1 } },
      ],
    },
    {
      text: "You're buying something expensive. The process looks like...",
      options: [
        { text: "Hours of reviews, specs and comparison tabs", scores: { analytical: 2, collaborative: 1 } },
        { text: "I wait for a sale and revisit it three times", scores: { deliberate: 2, cautious: 1 } },
        { text: "I know it's the one the second I see it", scores: { intuitive: 2, decisive: 1 } },
        { text: "I buy it on a whim and call it self-care", scores: { spontaneous: 2, balanced: 1 } },
      ],
    },
    {
      text: "The group can't agree on where to eat. You...",
      options: [
        { text: "Send a poll and find the option everyone can live with", scores: { collaborative: 2, analytical: 1 } },
        { text: "Suggest the place I already know is safe", scores: { cautious: 2, deliberate: 1 } },
        { text: "Pick one, book it, and end the debate", scores: { decisive: 2, spontaneous: 1 } },
        { text: "Go wherever the group's mood is pointing", scores: { balanced: 2, intuitive: 1 } },
      ],
    },
    {
      text: "A job offer is on the table. What decides it for you?",
      options: [
        { text: "A weighted list of salary, growth and commute", scores: { analytical: 2, balanced: 1 } },
        { text: "A week of thinking, then one clean yes or no", scores: { deliberate: 2, decisive: 1 } },
        { text: "What the people who know me best can see", scores: { collaborative: 2, intuitive: 1 } },
        { text: "Whether it feels safe enough to say yes", scores: { cautious: 2, spontaneous: 1 } },
      ],
    },
    {
      text: "Making plans with friends usually goes like...",
      isValue: true,
      options: [
        { text: "I make a shared doc of options and times", scores: { collaborative: 2, analytical: 1 } },
        { text: "I book somewhere familiar with a backup plan", scores: { cautious: 2, deliberate: 1 } },
        { text: "I pick a time and we're going", scores: { decisive: 2, spontaneous: 1 } },
        { text: "I'm flexible — whatever everyone's feeling", scores: { balanced: 2, intuitive: 1 } },
      ],
    },
    {
      text: "Someone disagrees with your choice in a meeting. You...",
      options: [
        { text: "Check the feeling in the room before I answer", scores: { intuitive: 2, cautious: 1 } },
        { text: "Say the first honest thing that comes out", scores: { spontaneous: 2, analytical: 1 } },
        { text: "Make the call and adjust if I'm wrong", scores: { decisive: 2, deliberate: 1 } },
        { text: "Find the version of the plan everyone can stand behind", scores: { balanced: 2, collaborative: 1 } },
      ],
    },
    {
      text: "Two good options, no obvious winner. You...",
      options: [
        { text: "List what each one costs me long-term", scores: { analytical: 2, balanced: 1 } },
        { text: "Give it three days and see what my gut says", scores: { deliberate: 2, intuitive: 1 } },
        { text: "Notice which one I keep bringing up in conversation", scores: { intuitive: 2, decisive: 1 } },
        { text: "Flip a coin and go with the one I hope it lands on", scores: { spontaneous: 2, cautious: 1 } },
      ],
    },
    {
      text: "What matters most when you commit to something?",
      isValue: true,
      options: [
        { text: "That the facts actually hold up", scores: { analytical: 2, spontaneous: 1 } },
        { text: "That I've had time to think it through", scores: { deliberate: 2, balanced: 1 } },
        { text: "That the people involved are on board", scores: { collaborative: 2, decisive: 1 } },
        { text: "That I can live with the worst case", scores: { cautious: 2, intuitive: 1 } },
      ],
    },
    {
      text: "A friend asks you to drop everything and leave town tomorrow. You...",
      options: [
        { text: "Check who else is in, then make it work", scores: { collaborative: 2, analytical: 1 } },
        { text: "Need at least a night to think about it", scores: { cautious: 2, deliberate: 1 } },
        { text: "Say yes before I can talk myself out of it", scores: { decisive: 2, spontaneous: 1 } },
        { text: "Weigh the vibe against my week and decide", scores: { balanced: 2, intuitive: 1 } },
      ],
    },
    {
      text: "How do you know you've made the right call?",
      options: [
        { text: "The numbers still make sense a month later", scores: { analytical: 2, intuitive: 1 } },
        { text: "I don't regret it, even on a bad day", scores: { deliberate: 2, spontaneous: 1 } },
        { text: "The people around me are okay with it", scores: { collaborative: 2, balanced: 1 } },
        { text: "Nothing has blown up, and I've stopped checking", scores: { cautious: 2, decisive: 1 } },
      ],
    },
    {
      text: "What usually stops you from deciding?",
      options: [
        { text: "I'm waiting for a feeling that never quite arrives", scores: { intuitive: 2, analytical: 1 } },
        { text: "I'm scared I'll pick the wrong thing", scores: { spontaneous: 2, cautious: 1 } },
        { text: "Nothing — I'd rather decide and fix it later", scores: { decisive: 2, deliberate: 1 } },
        { text: "I want everyone to be happy with it", scores: { balanced: 2, collaborative: 1 } },
      ],
    },
    {
      text: "Be honest — what do you trust most when choosing?",
      isValue: true,
      options: [
        { text: "The feeling in my chest", scores: { intuitive: 2, analytical: 1 } },
        { text: "The version of me that says yes", scores: { spontaneous: 2, cautious: 1 } },
        { text: "The fact that not deciding is also a decision", scores: { decisive: 2, deliberate: 1 } },
        { text: "A mix of logic, gut and the people I trust", scores: { balanced: 2, collaborative: 1 } },
      ],
    },
  ],
  faq: [
    {
      question: "Is this decision-making style test accurate?",
      answer:
        "It is a fun, reflective quiz inspired by common decision-making styles, not a psychological assessment. Treat your result as a starting point for noticing how you choose — not a fixed label you have to live by.",
    },
    {
      question: "How many questions are there, and how long does it take?",
      answer:
        "Twelve quick multiple-choice questions, and most people finish in about two minutes. There are no right or wrong answers — go with the option that feels most like you.",
    },
    {
      question: "How is my result calculated?",
      answer:
        "Each answer gives 2 points to your strongest match and 1 point to a secondary style. A few value questions count toward tie-breaking, so your result reflects what matters most to you when a choice is on the line.",
    },
    {
      question: "What does it mean if I get The Analyst?",
      answer:
        "It means you tend to lean on evidence, structure and a good list before you commit. If your result doesn't fully fit, that is normal — most people are a blend of styles, and the closest match is still a useful mirror.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Yes — you can retake it any time, download your result card in four themes, copy your result text, or share it to X and Pinterest.",
    },
  ],
  related: ["work-style-test", "leadership-style-test", "learning-style-test"],
};
