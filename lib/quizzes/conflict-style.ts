import type { QuizConfig } from "../types";

export const conflictStyleQuiz: QuizConfig = {
  slug: "conflict-style-quiz",
  name: "Conflict Style Quiz",
  badge: "Relationships",
  category: "Relationships",
  h1: "How Do You Handle Conflict? Quiz",
  tagline: "12 questions to see how you fight, fix, and make peace.",
  cardHook: "Everyone argues. The interesting part is how.",
  symbol: "⚔️",
  gradient: ["#FB7185", "#7F1D1D"],
  metaTitle: "Conflict Style Quiz: How Do You Handle Conflict? (2-Min Test)",
  metaDescription:
    "Competitor, collaborator, avoider or harmonizer? Take this free 12-question conflict style quiz to see how you handle disagreement. Instant, shareable result.",
  characters: [
    {
      id: "competing",
      name: "The Competitor",
      title: "win the point, stay honest",
      keywords: ["driven", "direct", "bold"],
      description:
        "You don't pick fights, but you don't dodge them either. When something matters, you say your piece clearly and you'd rather resolve it than let it fester. People always know where they stand with you — even when it's not what they want to hear.",
      quote: "let's just settle it.",
      symbol: "🔥",
      gradient: ["#F87171", "#B91C1C"],
      buddy: "assertive",
    },
    {
      id: "collaborating",
      name: "The Collaborator",
      title: "everyone wins, or we keep talking",
      keywords: ["patient", "big-picture", "fair"],
      description:
        "You believe most arguments are just two people protecting something real. So you ask questions, slow things down, and look for the option nobody has said out loud yet. It takes longer, but people leave your conflicts feeling heard.",
      quote: "there's a third option.",
      symbol: "🤝",
      gradient: ["#34D399", "#065F46"],
      buddy: "harmonizer",
    },
    {
      id: "compromising",
      name: "The Compromiser",
      title: "meet in the middle, move on",
      keywords: ["practical", "flexible", "fair-minded"],
      description:
        "You're allergic to drama that drags, so you look for the quickest fair solution and take it. You'll give a little to get a little, and you genuinely don't need to win. Your superpower is knowing when 'good enough' is actually good.",
      quote: "half each, done.",
      symbol: "⚖️",
      gradient: ["#FBBF24", "#92400E"],
      buddy: "analytical",
    },
    {
      id: "avoiding",
      name: "The Avoider",
      title: "not now, maybe not ever",
      keywords: ["calm", "private", "conflict-shy"],
      description:
        "You'd rather keep the peace than win the point, so you go quiet, change the subject, or find somewhere else to be. It keeps things calm in the moment, even if the thing you didn't say keeps circling. You're not weak — you're just careful with your energy.",
      quote: "can we not?",
      symbol: "🌫️",
      gradient: ["#94A3B8", "#1E293B"],
      buddy: "accommodating",
    },
    {
      id: "accommodating",
      name: "The Accommodator",
      title: "your call, I'm easy",
      keywords: ["warm", "giving", "easygoing"],
      description:
        "You smooth things over before anyone else notices there was a bump. You say yes, you adapt, you make the other person comfortable — sometimes at your own expense. The people who love you wish you'd ask for something too.",
      quote: "whatever works for you.",
      symbol: "🫶",
      gradient: ["#F9A8D4", "#9D174D"],
      buddy: "avoiding",
    },
    {
      id: "assertive",
      name: "The Straight Shooter",
      title: "clear is kind",
      keywords: ["direct", "confident", "honest"],
      description:
        "You say the thing without making it a weapon. You can disagree, hold your ground, and still keep the door open. People trust you because they never have to decode you.",
      quote: "here's where I stand.",
      symbol: "🎯",
      gradient: ["#FB7185", "#7F1D1D"],
      buddy: "competing",
    },
    {
      id: "analytical",
      name: "The Analyst",
      title: "facts first, feelings second",
      keywords: ["logical", "measured", "precise"],
      description:
        "You want to understand what actually happened before you react to it. You gather the details, separate the story from the facts, and come back with a plan. It can look cold from the outside; really it's how you care.",
      quote: "let's look at the facts.",
      symbol: "📊",
      gradient: ["#60A5FA", "#1E3A8A"],
      buddy: "compromising",
    },
    {
      id: "harmonizer",
      name: "The Harmonizer",
      title: "peace is the point",
      keywords: ["empathetic", "calm", "diplomatic"],
      description:
        "You feel the temperature of a room before anyone says a word, and your instinct is to lower it. You validate both sides, soften the sharp edges, and look for the version where nobody loses face. Peace isn't avoidance to you — it's a skill.",
      quote: "let's keep this kind.",
      symbol: "🕊️",
      gradient: ["#A7F3D0", "#047857"],
      buddy: "collaborating",
    },
  ],
  questions: [
    {
      text: "Two friends are arguing and both want you on their side. You...",
      isValue: true,
      options: [
        {
          text: "Say what I actually think — I'll back the stronger argument",
          scores: { competing: 2, assertive: 1 },
        },
        {
          text: "Try to get them talking to each other instead of to me",
          scores: { collaborating: 2, harmonizer: 1 },
        },
        {
          text: "Suggest a middle ground so we can all move on",
          scores: { compromising: 2, analytical: 1 },
        },
        {
          text: "Change the subject and hope it blows over",
          scores: { avoiding: 2, accommodating: 1 },
        },
      ],
    },
    {
      text: "In a group project, someone misses a deadline. Your move?",
      options: [
        {
          text: "Call it out in the chat — the work matters",
          scores: { competing: 2, assertive: 1 },
        },
        {
          text: "Ask what's going on and rework the plan together",
          scores: { collaborating: 2, harmonizer: 1 },
        },
        {
          text: "Check the timeline and figure out where it slipped",
          scores: { analytical: 2, compromising: 1 },
        },
        {
          text: "Quietly pick up the slack so nobody feels bad",
          scores: { accommodating: 2, avoiding: 1 },
        },
      ],
    },
    {
      text: "You and your partner want different holidays. You...",
      options: [
        {
          text: "Make my case — I've thought about this more",
          scores: { competing: 2, assertive: 1 },
        },
        {
          text: "Ask what matters most to each of us first",
          scores: { harmonizer: 2, collaborating: 1 },
        },
        {
          text: "Split the time: their pick, then mine",
          scores: { compromising: 2, analytical: 1 },
        },
        {
          text: "Go with their plan — I'll be happy either way",
          scores: { accommodating: 2, avoiding: 1 },
        },
      ],
    },
    {
      text: "A coworker takes credit for your idea. You...",
      options: [
        {
          text: "Correct the record in the meeting, politely",
          scores: { competing: 2, assertive: 1 },
        },
        {
          text: "Talk to them privately before it becomes a thing",
          scores: { harmonizer: 2, collaborating: 1 },
        },
        {
          text: "Gather the receipts first, then decide",
          scores: { analytical: 2, compromising: 1 },
        },
        {
          text: "Let it go — not worth the drama",
          scores: { avoiding: 2, accommodating: 1 },
        },
      ],
    },
    {
      text: "What does a 'good' argument look like to you?",
      isValue: true,
      options: [
        {
          text: "Both people saying the hard thing clearly",
          scores: { assertive: 2, competing: 1 },
        },
        {
          text: "Ending with a plan we both actually believe in",
          scores: { collaborating: 2, harmonizer: 1 },
        },
        {
          text: "Quick, fair, and over before dinner",
          scores: { compromising: 2, analytical: 1 },
        },
        {
          text: "Honestly? One where nobody's upset with me",
          scores: { accommodating: 2, avoiding: 1 },
        },
      ],
    },
    {
      text: "Someone cuts in front of you in a queue. Your inside voice says...",
      options: [
        {
          text: "Excuse me — I was next",
          scores: { assertive: 2, competing: 1 },
        },
        {
          text: "Maybe they didn't see the line — I'll point it out kindly",
          scores: { collaborating: 2, harmonizer: 1 },
        },
        {
          text: "Not worth the energy; I'll note it and move on",
          scores: { analytical: 2, compromising: 1 },
        },
        {
          text: "Say nothing, then quietly fume",
          scores: { avoiding: 2, accommodating: 1 },
        },
      ],
    },
    {
      text: "A friend keeps making jokes at your expense. You...",
      options: [
        {
          text: "Tell them straight: that one crossed a line",
          scores: { assertive: 2, competing: 1 },
        },
        {
          text: "Bring it up gently and check how they're doing too",
          scores: { harmonizer: 2, collaborating: 1 },
        },
        {
          text: "Ask for fewer jokes and keep the friendship easy",
          scores: { compromising: 2, analytical: 1 },
        },
        {
          text: "Laugh along, then slowly distance myself",
          scores: { avoiding: 2, accommodating: 1 },
        },
      ],
    },
    {
      text: "What do you protect most in a conflict?",
      isValue: true,
      options: [
        {
          text: "The truth — even when it's uncomfortable",
          scores: { assertive: 2, competing: 1 },
        },
        {
          text: "The relationship — we can be right or be close",
          scores: { harmonizer: 2, collaborating: 1 },
        },
        {
          text: "The facts — feelings fade, evidence stays",
          scores: { analytical: 2, compromising: 1 },
        },
        {
          text: "The mood — I'd rather absorb it than escalate",
          scores: { accommodating: 2, avoiding: 1 },
        },
      ],
    },
    {
      text: "You're negotiating something small — a restaurant, a bill, a plan. You...",
      options: [
        {
          text: "Push for my pick and win people over",
          scores: { competing: 2, assertive: 1 },
        },
        {
          text: "Find the option everyone's actually excited about",
          scores: { collaborating: 2, harmonizer: 1 },
        },
        {
          text: "Offer a swap so it's fair and fast",
          scores: { compromising: 2, analytical: 1 },
        },
        {
          text: "Let them choose; I'm fine with anything",
          scores: { accommodating: 2, avoiding: 1 },
        },
      ],
    },
    {
      text: "Your roommate leaves dishes in the sink again. You...",
      options: [
        {
          text: "Leave a clear note — it's not my job to clean up",
          scores: { competing: 2, assertive: 1 },
        },
        {
          text: "Bring it up over coffee, no blame, just a chat",
          scores: { harmonizer: 2, collaborating: 1 },
        },
        {
          text: "Suggest a dish schedule we both agree to",
          scores: { compromising: 2, analytical: 1 },
        },
        {
          text: "Wash them myself and say nothing",
          scores: { avoiding: 2, accommodating: 1 },
        },
      ],
    },
    {
      text: "A decision is being made without you. You...",
      options: [
        {
          text: "Ask to be included — my input matters here",
          scores: { assertive: 2, competing: 1 },
        },
        {
          text: "Offer to help and get everyone on the same page",
          scores: { collaborating: 2, harmonizer: 1 },
        },
        {
          text: "Read the details first, then send a clear case",
          scores: { analytical: 2, compromising: 1 },
        },
        {
          text: "Trust the group and adapt to what's decided",
          scores: { accommodating: 2, avoiding: 1 },
        },
      ],
    },
    {
      text: "Finish the sentence: 'When things get tense, I...'",
      isValue: true,
      options: [
        {
          text: "Say the thing everyone's avoiding",
          scores: { assertive: 2, competing: 1 },
        },
        {
          text: "Lower the temperature before we talk",
          scores: { harmonizer: 2, collaborating: 1 },
        },
        {
          text: "Step back and map out what's really going on",
          scores: { analytical: 2, compromising: 1 },
        },
        {
          text: "Find somewhere else to be for a while",
          scores: { avoiding: 2, accommodating: 1 },
        },
      ],
    },
  ],
  faq: [
    {
      question: "Is this conflict style quiz scientific?",
      answer:
        "Not really — it's a fun, reflective take on how people handle disagreement, not a clinical or diagnostic tool. Use it to notice your default, not to label yourself for life.",
    },
    {
      question: "How many questions is the quiz and how long does it take?",
      answer:
        "Twelve multiple-choice questions, about two minutes in total. Answer for how you usually react, not for your best-case self.",
    },
    {
      question: "How is my conflict style calculated?",
      answer:
        "Every answer adds points to one main style and one secondary style. The style with the highest total wins, and four value questions help settle ties when two styles are close.",
    },
    {
      question: "What does 'The Avoider' actually mean?",
      answer:
        "It means your default is to keep the peace and sidestep the fight, not that you're afraid of people. Avoidance can be smart in small doses — the trick is not letting it become your only move.",
    },
    {
      question: "Can I retake the quiz or share my result?",
      answer:
        "Yes — retake it whenever you like, download your result card in four themes, copy the text, or share it to X and Pinterest.",
    },
  ],
  related: ["communication-style-test", "attachment-style-test", "friendship-style-quiz"],
};
