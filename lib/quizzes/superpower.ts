import type { QuizConfig } from "../types";

export const superpowerQuiz: QuizConfig = {
  slug: "superpower-test",
  name: "Superpower Test",
  badge: "Just for fun",
  category: "Personality & Vibes",
  h1: "What Superpower Would You Have?",
  tagline: "12 questions to reveal the power you'd actually get — side effects included.",
  cardHook: "Every power comes with a catch. Which one is yours?",
  symbol: "🦸",
  gradient: ["#8B5CF6", "#1E1B4B"],
  metaTitle: "Superpower Test: What Superpower Would You Have? (2-Min Quiz)",
  metaDescription:
    "Take this free superpower quiz to discover your hidden power and its built-in side effect. Twelve fun questions, one shareable result — find out who you'd really be.",
  characters: [
    {
      id: "telepathy",
      name: "The Mind Reader",
      title: "hears everything, says little",
      keywords: ["intuitive", "perceptive", "overthinking"],
      description:
        "You read a room before you enter it — the mood, the tension, the thing nobody is saying. It makes you the friend who finishes sentences and the one who notices when the group chat goes quiet. Side effect: you'd also hear every unfiltered opinion about you, including the ones people are kind enough to keep to themselves at 2am.",
      quote: "i know what you're thinking. sorry.",
      symbol: "🧠",
      gradient: ["#8B5CF6", "#4C1D95"],
      buddy: "precognition",
    },
    {
      id: "time-freeze",
      name: "The Time Freezer",
      title: "living in the pause",
      keywords: ["unhurried", "strategic", "calm"],
      description:
        "You want more hours in the day and a mute button for the noise. Your power would be the world's most peaceful pause — finish the coffee, fix the sentence, breathe before you answer. Side effect: everyone else keeps aging in real time, so you'd always be the one running to catch up.",
      quote: "hold that thought. literally.",
      symbol: "⏳",
      gradient: ["#60A5FA", "#1E3A8A"],
      buddy: "teleportation",
    },
    {
      id: "invisibility",
      name: "The Ghost",
      title: "present but unseen",
      keywords: ["private", "observant", "quiet"],
      description:
        "You have never needed an audience to feel real. Invisibility would be less a superpower and more a permission slip: observe everything, explain nothing, leave when you want. Side effect: you're so good at disappearing that some days you genuinely wonder whether anyone would notice.",
      quote: "i was here. you just missed it.",
      symbol: "👻",
      gradient: ["#94A3B8", "#1E293B"],
      buddy: "shapeshifting",
    },
    {
      id: "teleportation",
      name: "The Teleporter",
      title: "never quite settled",
      keywords: ["restless", "spontaneous", "independent"],
      description:
        "You're allergic to waiting — for the bus, for the plot, for people to make up their minds. Your fantasy is a door that opens anywhere: the rooftop, the beach, the friend who moved away. Side effect: you'd never learn patience, because why would you when you can just go?",
      quote: "brb, existing elsewhere.",
      symbol: "🌀",
      gradient: ["#22D3EE", "#0E7490"],
      buddy: "time-freeze",
    },
    {
      id: "healing",
      name: "The Healer",
      title: "fixes everyone but themselves",
      keywords: ["warm", "selfless", "tired"],
      description:
        "You're the one people call at their worst, and you always pick up. Your power would be quiet and unglamorous — mending the small hurts nobody else sees. Side effect: you'd spend all your energy mending others and leave exactly none for the person in the mirror.",
      quote: "i'll be okay after everyone else is.",
      symbol: "💚",
      gradient: ["#34D399", "#065F46"],
      buddy: "flight",
    },
    {
      id: "precognition",
      name: "The Oracle",
      title: "knows the ending first",
      keywords: ["intuitive", "thoughtful", "anxious"],
      description:
        "You've always had a feeling about how things turn out — and you're annoyingly right. Your power would be a preview reel of your own life, minus the spoiler warning. Side effect: the good moments arrive already described, so you'd have to relearn how to be surprised.",
      quote: "i saw this coming. i always do.",
      symbol: "🔮",
      gradient: ["#C084FC", "#6B21A8"],
      buddy: "telepathy",
    },
    {
      id: "flight",
      name: "The Flyer",
      title: "allergic to staying put",
      keywords: ["free", "dreamy", "escapist"],
      description:
        "Your most-used thought is 'I could be somewhere else right now.' Flight is less about the sky and more about never being trapped — no traffic, no ceilings, no closed doors. Side effect: once you can leave, everything on the ground starts to feel optional, including the things you actually love.",
      quote: "don't wait up. i'm up here.",
      symbol: "🕊️",
      gradient: ["#93C5FD", "#1D4ED8"],
      buddy: "healing",
    },
    {
      id: "shapeshifting",
      name: "The Shapeshifter",
      title: "every version at once",
      keywords: ["adaptable", "chameleon", "searching"],
      description:
        "You meet a new group and somehow become exactly what the moment needs. Your power would let the outside match the inside — a hundred faces, all genuinely you. Side effect: change enough times and you forget which version was the original, which is either freedom or a quiet crisis. Possibly both.",
      quote: "i contain a crowd.",
      symbol: "🦎",
      gradient: ["#F472B6", "#9D174D"],
      buddy: "invisibility",
    },
  ],
  questions: [
    {
      text: "If you could wake up with one power tomorrow, which one is calling you?",
      isValue: true,
      options: [
        { text: "Reading minds — I want to know what people really think", scores: { telepathy: 2, "time-freeze": 1 } },
        { text: "Freezing time — 25 hours in a 24-hour day", scores: { "time-freeze": 2, invisibility: 1 } },
        { text: "Invisibility — a full day off from being perceived", scores: { invisibility: 2, teleportation: 1 } },
        { text: "Teleporting — no more commutes, ever", scores: { teleportation: 2, healing: 1 } },
      ],
    },
    {
      text: "Be honest: what would you secretly use your power for first?",
      options: [
        { text: "Quietly fixing everyone I love", scores: { healing: 2, precognition: 1 } },
        { text: "Avoiding every awkward moment before it happens", scores: { precognition: 2, flight: 1 } },
        { text: "Leaving any room through the window", scores: { flight: 2, shapeshifting: 1 } },
        { text: "Trying on a hundred different versions of me", scores: { shapeshifting: 2, telepathy: 1 } },
      ],
    },
    {
      text: "Which downside sounds the least tolerable?",
      options: [
        { text: "Everyone's unfiltered inner monologue, all at once", scores: { telepathy: 2, "time-freeze": 1 } },
        { text: "Watching everyone move while I stand still", scores: { "time-freeze": 2, invisibility: 1 } },
        { text: "Nobody remembering I was ever there", scores: { invisibility: 2, teleportation: 1 } },
        { text: "Never being truly anywhere, just passing through", scores: { teleportation: 2, healing: 1 } },
      ],
    },
    {
      text: "Your power has a hidden cost. Which one would you still accept?",
      options: [
        { text: "I feel their pain as my own for a day", scores: { healing: 2, precognition: 1 } },
        { text: "I see the sad endings and can't stop them", scores: { precognition: 2, flight: 1 } },
        { text: "Gravity always feels a little disappointed in me", scores: { flight: 2, shapeshifting: 1 } },
        { text: "I forget which face is actually mine", scores: { shapeshifting: 2, telepathy: 1 } },
      ],
    },
    {
      text: "How do you want people to describe your power?",
      isValue: true,
      options: [
        { text: "They just get me without a single word", scores: { telepathy: 2, "time-freeze": 1 } },
        { text: "They never rush me again", scores: { "time-freeze": 2, invisibility: 1 } },
        { text: "They never see me coming", scores: { invisibility: 2, teleportation: 1 } },
        { text: "They never have to wait for me", scores: { teleportation: 2, healing: 1 } },
      ],
    },
    {
      text: "Pick the setting you'd save for your power.",
      options: [
        { text: "A quiet room after a very long year", scores: { healing: 2, precognition: 1 } },
        { text: "The ten minutes before a big decision", scores: { precognition: 2, flight: 1 } },
        { text: "A rooftop at 6am with no one awake", scores: { flight: 2, shapeshifting: 1 } },
        { text: "A party where nobody knows my name", scores: { shapeshifting: 2, telepathy: 1 } },
      ],
    },
    {
      text: "A friend is in trouble and your power kicks in. You...",
      options: [
        { text: "Sit with them until the thoughts calm down", scores: { telepathy: 2, "time-freeze": 1 } },
        { text: "Pause everything and buy them a little peace", scores: { "time-freeze": 2, invisibility: 1 } },
        { text: "Slip away and fix the problem unseen", scores: { invisibility: 2, teleportation: 1 } },
        { text: "Show up from across the world in seconds", scores: { teleportation: 2, healing: 1 } },
      ],
    },
    {
      text: "Which power already sounds a lot like your personality?",
      isValue: true,
      options: [
        { text: "I'm the friend who patches everyone up", scores: { healing: 2, precognition: 1 } },
        { text: "I always 'had a feeling' about how it ends", scores: { precognition: 2, flight: 1 } },
        { text: "I'm always mentally somewhere else", scores: { flight: 2, shapeshifting: 1 } },
        { text: "I adapt to whoever I'm around", scores: { shapeshifting: 2, telepathy: 1 } },
      ],
    },
    {
      text: "What's the first thing you'd tell no one about your power?",
      options: [
        { text: "That I've heard exactly what you said about me", scores: { telepathy: 2, "time-freeze": 1 } },
        { text: "That I've been late on purpose, once or twice", scores: { "time-freeze": 2, invisibility: 1 } },
        { text: "That I was in the room the whole time", scores: { invisibility: 2, teleportation: 1 } },
        { text: "That I've left mid-argument before", scores: { teleportation: 2, healing: 1 } },
      ],
    },
    {
      text: "Your power glitches for one hour a day. Worst possible timing?",
      options: [
        { text: "Right when someone needs me most", scores: { healing: 2, precognition: 1 } },
        { text: "Right before I act on the vision", scores: { precognition: 2, flight: 1 } },
        { text: "Mid-air, obviously", scores: { flight: 2, shapeshifting: 1 } },
        { text: "Stuck as the wrong version of me", scores: { shapeshifting: 2, telepathy: 1 } },
      ],
    },
    {
      text: "Choose the compliment you'd actually want to hear.",
      options: [
        { text: "You understood me without asking", scores: { telepathy: 2, "time-freeze": 1 } },
        { text: "You make time feel slower, in a good way", scores: { "time-freeze": 2, invisibility: 1 } },
        { text: "You notice things no one else does", scores: { invisibility: 2, teleportation: 1 } },
        { text: "You're always exactly where you're needed", scores: { teleportation: 2, healing: 1 } },
      ],
    },
    {
      text: "Last one: what's the real fantasy behind your power?",
      isValue: true,
      options: [
        { text: "That I could keep everyone safe", scores: { healing: 2, precognition: 1 } },
        { text: "That I'd never be surprised by pain again", scores: { precognition: 2, flight: 1 } },
        { text: "That nothing could ever hold me down", scores: { flight: 2, shapeshifting: 1 } },
        { text: "That I could be anyone I wanted to be", scores: { shapeshifting: 2, telepathy: 1 } },
      ],
    },
  ],
  faq: [
    {
      question: "Is this superpower test accurate?",
      answer:
        "It is a fun, for-entertainment quiz — not science and definitely not a personality assessment. Think of it as a playful way to notice your instincts, not a label you have to live by.",
    },
    {
      question: "How many questions is this test, and how long does it take?",
      answer:
        "Twelve multiple-choice questions, and it takes about two minutes. There are no right or wrong answers — pick whichever option feels most like you in the moment.",
    },
    {
      question: "How does the scoring work?",
      answer:
        "Every answer quietly adds points to one or two powers. The power with the highest total becomes your result, and a few value questions help settle close calls.",
    },
    {
      question: "What does my result mean?",
      answer:
        "Each power is paired with a built-in side effect, which is the playful part — it's a mirror for how you think and what you want, not a literal prediction.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Yes — you can retake it any time, download your result card in four themes, copy your result text, or share it to X and Pinterest.",
    },
  ],
  related: ["seven-sins-test", "emo-test", "animal-personality-test"],
};
