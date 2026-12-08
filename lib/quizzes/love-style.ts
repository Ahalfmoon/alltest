import type { QuizConfig } from "../types";

export const loveStyleQuiz: QuizConfig = {
  slug: "love-style-test",
  name: "Love Style Test",
  badge: "Relationships",
  category: "Relationships",
  h1: "What's Your Love Style? Take the Test",
  tagline: "12 questions to see how you love — and what you're secretly hoping for.",
  cardHook: "Everyone loves differently. What's your style?",
  symbol: "💘",
  gradient: ["#FB7185", "#BE123C"],
  metaTitle: "Love Style Test: What's Your Love Style? (2-Min Quiz)",
  metaDescription:
    "Romantic, flirt, slow burn or giver? Take this free 12-question love style test to see how you love and what you secretly want. Instant, shareable result.",
  characters: [
    {
      id: "eros",
      name: "The Romantic",
      title: "grand gestures, full heart",
      keywords: ["passionate", "intense", "affectionate"],
      description:
        "You love out loud — the playlist, the letter, the just-because flowers. For you, romance is a language and you're fluent. When it's real, you want it to feel a little cinematic.",
      quote: "love should be a little cinematic.",
      symbol: "🌹",
      gradient: ["#FB7185", "#BE123C"],
      buddy: "mania",
    },
    {
      id: "ludus",
      name: "The Flirt",
      title: "spark first, questions later",
      keywords: ["playful", "charming", "light"],
      description:
        "You love the beginning: the eye contact, the banter, the delicious uncertainty of not knowing yet. You're not afraid of feelings — you just don't see why they have to be heavy. Charm is your native tongue.",
      quote: "the chase is the fun part.",
      symbol: "😏",
      gradient: ["#F0ABFC", "#A21CAF"],
      buddy: "playful",
    },
    {
      id: "storge",
      name: "The Slow Burn",
      title: "friendship that catches fire",
      keywords: ["steady", "patient", "comfortable"],
      description:
        "You've never really fallen for a stranger — you fall for someone you already know. It builds quietly: shared jokes, small favours, the way they make ordinary days easier. When it finally hits, it's solid.",
      quote: "we were friends first, remember?",
      symbol: "🕯️",
      gradient: ["#FCD34D", "#B45309"],
      buddy: "philia",
    },
    {
      id: "pragma",
      name: "The Practical One",
      title: "love is a team project",
      keywords: ["realistic", "loyal", "sensible"],
      description:
        "You're not cynical, you're clear-eyed. You want to know whether you'd actually build a good life together — schedules, values, the boring stuff that lasts. You show love by making the future work.",
      quote: "does it work on a Tuesday?",
      symbol: "📋",
      gradient: ["#A7F3D0", "#047857"],
      buddy: "agape",
    },
    {
      id: "mania",
      name: "The All-In Lover",
      title: "all feelings, all at once",
      keywords: ["intense", "devoted", "anxious"],
      description:
        "When you're in, you're all the way in — every text matters, every pause is a signal. You feel love at full volume, which is thrilling and exhausting in equal measure. You don't do casual, and that's allowed to be beautiful.",
      quote: "I love like it's life or death.",
      symbol: "🔥",
      gradient: ["#FDA4AF", "#9F1239"],
      buddy: "eros",
    },
    {
      id: "agape",
      name: "The Giver",
      title: "loves with actions",
      keywords: ["selfless", "generous", "patient"],
      description:
        "You say 'I love you' by showing up: the lift home, the meal, the thing they mentioned once six months ago. You give without keeping score, and you'd do it all again. Just remember you're allowed to receive, too.",
      quote: "I'd do it again for you.",
      symbol: "🤲",
      gradient: ["#DDD6FE", "#5B21B6"],
      buddy: "pragma",
    },
    {
      id: "philia",
      name: "The Best Friend",
      title: "love is a long conversation",
      keywords: ["loyal", "warm", "funny"],
      description:
        "The best part of your relationships is the friendship: the late-night talks, the running jokes, the comfortable silence. You want someone who's your favourite person to do nothing with. Romance is a bonus, not the whole plot.",
      quote: "you're my favourite person to just… be with.",
      symbol: "🫶",
      gradient: ["#FDE68A", "#92400E"],
      buddy: "storge",
    },
    {
      id: "playful",
      name: "The Playful Heart",
      title: "keep it light, keep it fun",
      keywords: ["fun", "honest", "easygoing"],
      description:
        "You flirt, you tease, you turn a grocery run into a bit. Love feels best to you when it's a little unserious — not because you're shallow, but because joy is how you say 'I trust you'. You just don't want it to get heavy.",
      quote: "can we not make it weird?",
      symbol: "🎈",
      gradient: ["#FBCFE8", "#BE185D"],
      buddy: "ludus",
    },
  ],
  questions: [
    {
      text: "How do you usually fall for someone?",
      isValue: true,
      options: [
        {
          text: "Fast and cinematic — sparks, eye contact, all of it",
          scores: { eros: 2, mania: 1 },
        },
        {
          text: "Slow enough to keep it fun, fast enough to flirt",
          scores: { ludus: 2, playful: 1 },
        },
        {
          text: "As a friend first, then one day it's different",
          scores: { storge: 2, philia: 1 },
        },
        {
          text: "Once I see how we'd actually fit into each other's lives",
          scores: { pragma: 2, agape: 1 },
        },
      ],
    },
    {
      text: "Your ideal love story begins with...",
      options: [
        {
          text: "A chance meeting and instant chemistry",
          scores: { eros: 2, mania: 1 },
        },
        {
          text: "A little mystery and a lot of flirting",
          scores: { ludus: 2, playful: 1 },
        },
        {
          text: "Someone who already feels like home",
          scores: { philia: 2, storge: 1 },
        },
        {
          text: "Someone I can show up for, day after day",
          scores: { agape: 2, pragma: 1 },
        },
      ],
    },
    {
      text: "What's your love language, honestly?",
      options: [
        {
          text: "Words, touch, attention — all of it, loudly",
          scores: { eros: 2, mania: 1 },
        },
        {
          text: "Inside jokes and being a little ridiculous together",
          scores: { playful: 2, ludus: 1 },
        },
        {
          text: "Quiet routines: cooking, errands, nothing special",
          scores: { storge: 2, philia: 1 },
        },
        {
          text: "Doing the thing they didn't ask for but needed",
          scores: { agape: 2, pragma: 1 },
        },
      ],
    },
    {
      text: "A relationship feels 'boring but safe.' You...",
      options: [
        {
          text: "Miss the sparks — I need more heat",
          scores: { eros: 2, mania: 1 },
        },
        {
          text: "Make my own fun; boring is fixable",
          scores: { playful: 2, ludus: 1 },
        },
        {
          text: "Safe is underrated — I like easy company",
          scores: { philia: 2, storge: 1 },
        },
        {
          text: "Boring-and-working beats exciting-and-messy",
          scores: { pragma: 2, agape: 1 },
        },
      ],
    },
    {
      text: "What does love actually require?",
      isValue: true,
      options: [
        {
          text: "Everything — I'm all in or not in",
          scores: { mania: 2, eros: 1 },
        },
        {
          text: "A spark you keep choosing to protect",
          scores: { ludus: 2, playful: 1 },
        },
        {
          text: "Time, patience, and genuinely liking each other",
          scores: { storge: 2, philia: 1 },
        },
        {
          text: "Putting them first when it counts",
          scores: { agape: 2, pragma: 1 },
        },
      ],
    },
    {
      text: "Your partner is unusually quiet. You...",
      options: [
        {
          text: "Instant panic — are we okay?",
          scores: { mania: 2, eros: 1 },
        },
        {
          text: "Tease them out of it and keep it light",
          scores: { ludus: 2, playful: 1 },
        },
        {
          text: "Sit with them; they'll talk when they're ready",
          scores: { philia: 2, storge: 1 },
        },
        {
          text: "Ask what's wrong and what they need from me",
          scores: { pragma: 2, agape: 1 },
        },
      ],
    },
    {
      text: "How do you say 'I love you' without saying it?",
      options: [
        {
          text: "Texts all day and a playlist made for them",
          scores: { mania: 2, eros: 1 },
        },
        {
          text: "Sending them something stupid that only we get",
          scores: { playful: 2, ludus: 1 },
        },
        {
          text: "Making their coffee the way they like it",
          scores: { storge: 2, philia: 1 },
        },
        {
          text: "Handling the annoying admin so they don't have to",
          scores: { pragma: 2, agape: 1 },
        },
      ],
    },
    {
      text: "What scares you most about love?",
      isValue: true,
      options: [
        {
          text: "That I'll feel more than they do",
          scores: { mania: 2, eros: 1 },
        },
        {
          text: "That it'll get heavy and stop being fun",
          scores: { playful: 2, ludus: 1 },
        },
        {
          text: "Losing the friendship underneath it",
          scores: { philia: 2, storge: 1 },
        },
        {
          text: "Giving everything and getting quietly empty",
          scores: { agape: 2, pragma: 1 },
        },
      ],
    },
    {
      text: "First anniversary. You're planning...",
      options: [
        {
          text: "A big gesture — candles, a letter, the works",
          scores: { eros: 2, mania: 1 },
        },
        {
          text: "Something spontaneous and a little chaotic",
          scores: { ludus: 2, playful: 1 },
        },
        {
          text: "The same cozy place we always go",
          scores: { storge: 2, philia: 1 },
        },
        {
          text: "A day built entirely around what they'd love",
          scores: { agape: 2, pragma: 1 },
        },
      ],
    },
    {
      text: "You're arguing. What actually helps?",
      options: [
        {
          text: "A big honest talk, then a dramatic make-up",
          scores: { eros: 2, mania: 1 },
        },
        {
          text: "Someone making a joke so we can both breathe",
          scores: { playful: 2, ludus: 1 },
        },
        {
          text: "A hug, a snack, and time to cool off",
          scores: { storge: 2, philia: 1 },
        },
        {
          text: "A clear plan for what changes next time",
          scores: { pragma: 2, agape: 1 },
        },
      ],
    },
    {
      text: "A friend asks why you're with your person. You say...",
      options: [
        {
          text: "Because I can't imagine feeling this way about anyone else",
          scores: { mania: 2, eros: 1 },
        },
        {
          text: "Because they're fun and they keep me curious",
          scores: { ludus: 2, playful: 1 },
        },
        {
          text: "Because they're my best friend, honestly",
          scores: { philia: 2, storge: 1 },
        },
        {
          text: "Because loving them makes me a better person",
          scores: { agape: 2, pragma: 1 },
        },
      ],
    },
    {
      text: "Finish the sentence: 'In love, I'm secretly hoping for...'",
      isValue: true,
      options: [
        {
          text: "Someone who feels it as hard as I do",
          scores: { mania: 2, eros: 1 },
        },
        {
          text: "Someone who keeps it fun for the long haul",
          scores: { playful: 2, ludus: 1 },
        },
        {
          text: "Someone who's also my favourite company",
          scores: { philia: 2, storge: 1 },
        },
        {
          text: "Someone who chooses me on the ordinary days",
          scores: { pragma: 2, agape: 1 },
        },
      ],
    },
  ],
  faq: [
    {
      question: "Is this love style test accurate?",
      answer:
        "It's a fun, lightweight take inspired by classic ideas about love — not a clinical assessment or a diagnosis. Treat your result as a starting point for conversation, not a final answer.",
    },
    {
      question: "How many questions is the test and how long does it take?",
      answer:
        "Twelve multiple-choice questions, about two minutes. There are no wrong answers — pick what sounds most like you on an ordinary day.",
    },
    {
      question: "How is my love style calculated?",
      answer:
        "Every answer adds points to one main style and one secondary style. The style with the highest total is your result, and four value questions help decide when two styles tie.",
    },
    {
      question: "What does 'The Slow Burn' mean?",
      answer:
        "It's a love style that grows out of friendship and familiarity rather than instant sparks. It tends to feel steady and safe, and the feelings arrive later but land deeper.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Yes — retake it any time, download your result card in four themes, copy the result text, or share it to X and Pinterest.",
    },
  ],
  related: ["attachment-style-test", "friendship-style-quiz", "communication-style-test"],
};
