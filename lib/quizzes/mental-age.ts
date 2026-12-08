import type { QuizConfig } from "../types";

export const mentalAgeQuiz: QuizConfig = {
  slug: "mental-age-test",
  name: "Mental Age Test",
  badge: "Personality",
  category: "Personality & Vibes",
  h1: "What's Your Mental Age?",
  tagline: "12 questions to guess the age your brain actually acts.",
  cardHook: "Your knees say one thing. Your soul says another.",
  symbol: "🎂",
  gradient: ["#FDA4AF", "#9F1239"],
  metaTitle: "Mental Age Test: What's Your Mental Age? (Free 2-Min Quiz)",
  metaDescription:
    "Take this free 12-question mental age test to see whether you're an eternal kid, a grounded grown-up or a timeless old soul. Instant, shareable result.",
  characters: [
    {
      id: "eternal-kid",
      name: "Under 18 · The Eternal Kid",
      title: "still asks mom for advice",
      keywords: ["playful", "curious", "carefree"],
      description:
        "You still get genuinely excited about tiny things, and you refuse to let being an adult ruin the fun. Your energy is contagious, your snack drawer is legendary, and your comfort zone has a blanket fort. Growing up sounds like a later problem.",
      quote: "i'll be an adult tomorrow. pinky promise.",
      symbol: "🧸",
      gradient: ["#FDE68A", "#D97706"],
      buddy: "old-soul",
    },
    {
      id: "fresh-start",
      name: "18–24 · The Fresh Start",
      title: "just moved cities for a vibe",
      keywords: ["hopeful", "adaptable", "in-motion"],
      description:
        "You are in the part of the story where everything is new and slightly terrifying in a good way. You are figuring out your routines, your people and your coffee order, one day at a time. There is a lot of momentum in you right now.",
      quote: "new chapter, same me, better coffee.",
      symbol: "✨",
      gradient: ["#A7F3D0", "#047857"],
      buddy: "timeless-sage",
    },
    {
      id: "figuring-it-out",
      name: "25–31 · The Figuring-It-Out Era",
      title: "has a five-year plan in the notes app",
      keywords: ["ambitious", "honest", "trying"],
      description:
        "You have a plan, a backup plan and a notes app full of things you'll definitely get to. Some days feel like progress; some days feel like a group project with yourself. Either way, you are closer than you think.",
      quote: "i'm not lost, i'm exploring.",
      symbol: "🧭",
      gradient: ["#BFDBFE", "#1D4ED8"],
      buddy: "grounded-one",
    },
    {
      id: "grown-up",
      name: "32–39 · The Grown-Up",
      title: "owns a real toolbox and everything",
      keywords: ["reliable", "capable", "steady"],
      description:
        "You handle your stuff, you keep your promises, and you own an unreasonable number of cables just in case. You still have fun — you just also know where the important documents are. It is a quieter kind of confidence.",
      quote: "adulting isn't a phase. apparently.",
      symbol: "🏡",
      gradient: ["#C4B5FD", "#5B21B6"],
      buddy: "unbothered",
    },
    {
      id: "grounded-one",
      name: "40–49 · The Grounded One",
      title: "sends calendar invites for dinner",
      keywords: ["settled", "warm", "practical"],
      description:
        "You are the calm in the group chat, the one who actually books the table and remembers the birthday. You have stopped chasing every option and started choosing what fits your life. Your peace is earned, not accidental.",
      quote: "i've made peace with my calendar.",
      symbol: "🌿",
      gradient: ["#6EE7B7", "#065F46"],
      buddy: "figuring-it-out",
    },
    {
      id: "unbothered",
      name: "50–59 · The Unbothered",
      title: "has muted the group chat",
      keywords: ["chill", "boundaried", "content"],
      description:
        "You have reached a level of calm that other people find mildly suspicious. You know what you like, you know what you don't, and you have stopped explaining either. Your notifications are off and your peace is non-negotiable.",
      quote: "i'll reply when i feel like it.",
      symbol: "😌",
      gradient: ["#E5E7EB", "#4B5563"],
      buddy: "grown-up",
    },
    {
      id: "old-soul",
      name: "60–69 · The Old Soul",
      title: "brings a book to parties",
      keywords: ["reflective", "classic", "wise"],
      description:
        "You have always been a little out of step with your generation, in the best way. You like slow mornings, real conversations and things that last longer than a trend. People come to you when they need perspective.",
      quote: "they don't make them like this anymore.",
      symbol: "📻",
      gradient: ["#FDBA74", "#9A3412"],
      buddy: "eternal-kid",
    },
    {
      id: "timeless-sage",
      name: "70+ · The Timeless Sage",
      title: "has strong opinions about sourdough",
      keywords: ["wise", "patient", "clear-eyed"],
      description:
        "You have seen enough to know what actually matters, and you have stopped wasting energy on the rest. Your advice is calm, specific and occasionally devastating. You are less interested in being right than in being at peace.",
      quote: "this too shall pass. probably by tuesday.",
      symbol: "🕰️",
      gradient: ["#FBCFE8", "#9D174D"],
      buddy: "fresh-start",
    },
  ],
  questions: [
    {
      text: "Your fridge on a normal Tuesday contains...",
      isValue: true,
      options: [
        { text: "Takeout boxes and a hopeful jar of pickles", scores: { "eternal-kid": 2, "grounded-one": 1 } },
        { text: "Meal prep containers I will definitely eat", scores: { "fresh-start": 2, unbothered: 1 } },
        { text: "Three condiments and a very old lemon", scores: { "figuring-it-out": 2, "old-soul": 1 } },
        { text: "Labeled leftovers and a crisper drawer that works", scores: { "grown-up": 2, "timeless-sage": 1 } },
      ],
    },
    {
      text: "Your idea of a great night in is...",
      options: [
        { text: "A movie marathon and too many snacks", scores: { "eternal-kid": 2, "old-soul": 1 } },
        { text: "Trying a new recipe with a friend", scores: { "fresh-start": 2, "timeless-sage": 1 } },
        { text: "A long walk and a good podcast", scores: { "figuring-it-out": 2, "grounded-one": 1 } },
        { text: "Early dinner, early bed, no apologies", scores: { "grown-up": 2, unbothered: 1 } },
      ],
    },
    {
      text: "A friend cancels plans last minute. You...",
      options: [
        { text: "Already assumed it might happen — no stress", scores: { "grounded-one": 2, "figuring-it-out": 1 } },
        { text: "Great, pajamas and zero guilt", scores: { unbothered: 2, "eternal-kid": 1 } },
        { text: "I was looking forward to it, but I'll read instead", scores: { "old-soul": 2, "fresh-start": 1 } },
        { text: "Check in, reschedule, and let it go", scores: { "timeless-sage": 2, "grown-up": 1 } },
      ],
    },
    {
      text: "Your phone home screen is...",
      options: [
        { text: "Chaos, but I know where everything is", scores: { "eternal-kid": 2, "figuring-it-out": 1 } },
        { text: "A fresh start and 14 new productivity apps", scores: { "fresh-start": 2, "grown-up": 1 } },
        { text: "Three apps, a calendar widget and a plant photo", scores: { "grounded-one": 2, "old-soul": 1 } },
        { text: "No notifications, no badge counts, no problem", scores: { unbothered: 2, "timeless-sage": 1 } },
      ],
    },
    {
      text: "Someone asks where you see yourself in five years. You...",
      isValue: true,
      options: [
        { text: "Have a rough plan and I'm okay with it changing", scores: { "grounded-one": 2, "grown-up": 1 } },
        { text: "Here, hopefully, with good snacks", scores: { unbothered: 2, "fresh-start": 1 } },
        { text: "Stopped making five-year plans a while ago", scores: { "old-soul": 2, "figuring-it-out": 1 } },
        { text: "Wherever the plot takes me", scores: { "timeless-sage": 2, "eternal-kid": 1 } },
      ],
    },
    {
      text: "How do you handle a bad day?",
      options: [
        { text: "I talk it out with a friend and feel better", scores: { "figuring-it-out": 2, "eternal-kid": 1 } },
        { text: "I fix what I can and schedule the rest", scores: { "grown-up": 2, "fresh-start": 1 } },
        { text: "I make tea and sit with it for a while", scores: { "old-soul": 2, "grounded-one": 1 } },
        { text: "I name the feeling, then let it pass", scores: { "timeless-sage": 2, unbothered: 1 } },
      ],
    },
    {
      text: "You're at a party. You're most likely...",
      options: [
        { text: "In the kitchen, making friends with the dog", scores: { "eternal-kid": 2, "timeless-sage": 1 } },
        { text: "Meeting one new person and getting their whole story", scores: { "fresh-start": 2, "grounded-one": 1 } },
        { text: "Having a deep chat in the corner", scores: { "figuring-it-out": 2, "old-soul": 1 } },
        { text: "Saying hi, then leaving at a reasonable hour", scores: { "grown-up": 2, unbothered: 1 } },
      ],
    },
    {
      text: "Your group chat energy is...",
      isValue: true,
      options: [
        { text: "Memes at 2 a.m. and zero context", scores: { "eternal-kid": 2, "grown-up": 1 } },
        { text: "New city updates and a lot of photos", scores: { "fresh-start": 2, "old-soul": 1 } },
        { text: "The one who plans the actual meetup", scores: { "grounded-one": 2, "figuring-it-out": 1 } },
        { text: "Muted, checked once a day, replies in a week", scores: { unbothered: 2, "timeless-sage": 1 } },
      ],
    },
    {
      text: "Your relationship with sleep is...",
      options: [
        { text: "Consistent-ish, and I feel it when I'm not", scores: { "grounded-one": 2, "fresh-start": 1 } },
        { text: "Eight hours or five — I survive either way", scores: { unbothered: 2, "figuring-it-out": 1 } },
        { text: "Early to bed, early to rise, obviously", scores: { "old-soul": 2, "eternal-kid": 1 } },
        { text: "I protect it like a meeting I can't move", scores: { "timeless-sage": 2, "grown-up": 1 } },
      ],
    },
    {
      text: "How do you make big life choices?",
      options: [
        { text: "Go with the exciting option and see", scores: { "eternal-kid": 2, "timeless-sage": 1 } },
        { text: "Try the new thing, keep what works", scores: { "fresh-start": 2, unbothered: 1 } },
        { text: "List what matters, then choose", scores: { "grounded-one": 2, "old-soul": 1 } },
        { text: "Ask three people, then do my own thing", scores: { "figuring-it-out": 2, "grown-up": 1 } },
      ],
    },
    {
      text: "What does 'being an adult' mean to you?",
      options: [
        { text: "Asking for help when I need it", scores: { "figuring-it-out": 2, "eternal-kid": 1 } },
        { text: "Handling my stuff without being asked", scores: { "grown-up": 2, "fresh-start": 1 } },
        { text: "Knowing what I like and protecting it", scores: { "old-soul": 2, unbothered: 1 } },
        { text: "Keeping promises to myself, mostly", scores: { "timeless-sage": 2, "grounded-one": 1 } },
      ],
    },
    {
      text: "What do you want more of in your life?",
      isValue: true,
      options: [
        { text: "Clarity, but also more fun", scores: { "figuring-it-out": 2, "eternal-kid": 1 } },
        { text: "Stability, with room for surprises", scores: { "grown-up": 2, "fresh-start": 1 } },
        { text: "Slow mornings and good company", scores: { "old-soul": 2, "grounded-one": 1 } },
        { text: "Peace, and the wisdom to keep it", scores: { "timeless-sage": 2, unbothered: 1 } },
      ],
    },
  ],
  faq: [
    {
      question: "Is this mental age test accurate?",
      answer:
        "It is a fun, fictional quiz — not a real measure of age, maturity or anything clinical. The age ranges are playful labels, so treat your result as a vibe check rather than a fact.",
    },
    {
      question: "How many questions is this test?",
      answer:
        "Twelve multiple-choice questions, and it takes about two minutes. There are no right or wrong answers — choose what feels true on an average day.",
    },
    {
      question: "How is my result calculated?",
      answer:
        "Each answer gives 2 points to your strongest age match and 1 point to a secondary one. A few value questions help break ties, and the highest total becomes your result.",
    },
    {
      question: "What does getting The Old Soul mean?",
      answer:
        "It means your answers lean toward the calm, reflective end of the spectrum — the person who likes slow mornings and real conversations. It is a playful label, not a judgment about how you should live.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Yes — you can retake it any time, download your result card in four themes, copy your result text, or share it to X and Pinterest.",
    },
  ],
  related: ["animal-personality-test", "seven-sins-test", "introvert-vs-extrovert-test"],
};
