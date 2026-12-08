import type { QuizConfig } from "../types";

export const communicationStyleQuiz: QuizConfig = {
  slug: "communication-style-test",
  name: "Communication Style Test",
  badge: "Relationships",
  category: "Relationships",
  h1: "What's Your Communication Style?",
  tagline: "12 questions to see how you say what you mean.",
  cardHook: "How you say it matters as much as what you say.",
  symbol: "💬",
  gradient: ["#38BDF8", "#0C4A6E"],
  metaTitle: "Communication Style Test: What's Your Communication Style? (2-Min Quiz)",
  metaDescription:
    "Direct, diplomatic, expressive or a listener? Take this free 12-question communication style test to see how you talk, listen and connect. Instant, shareable result.",
  characters: [
    {
      id: "direct",
      name: "The Straight Talker",
      title: "clear is kind",
      keywords: ["honest", "efficient", "bold"],
      description:
        "You say what you mean and you mean what you say — no riddles, no hints, no three-day guessing games. Small talk bores you and vague answers genuinely itch. People always know where they stand, which is exactly the point.",
      quote: "let's just say it.",
      symbol: "📢",
      gradient: ["#38BDF8", "#075985"],
      buddy: "analytical",
    },
    {
      id: "diplomatic",
      name: "The Diplomat",
      title: "says it without the sting",
      keywords: ["tactful", "calm", "perceptive"],
      description:
        "You can deliver almost anything without making the other person defensive. You read the room, choose the softest true words, and leave people feeling respected even when you disagree. It's not sugar-coating — it's precision with kindness.",
      quote: "there's a kinder way.",
      symbol: "🕊️",
      gradient: ["#A5F3FC", "#0E7490"],
      buddy: "supportive",
    },
    {
      id: "expressive",
      name: "The Expressive",
      title: "feelings, front and centre",
      keywords: ["animated", "warm", "honest"],
      description:
        "When you're happy, the whole room knows; when you're upset, it's written all over your face. You communicate with hands, voices and eyebrows, and you'd rather be a little too much than flat. People never wonder what you're feeling.",
      quote: "you'll know how I feel.",
      symbol: "🎨",
      gradient: ["#F0ABFC", "#86198F"],
      buddy: "storyteller",
    },
    {
      id: "analytical",
      name: "The Analyst",
      title: "facts first, feelings after",
      keywords: ["precise", "logical", "measured"],
      description:
        "You like a conversation with structure: the point, the evidence, the plan. You choose your words carefully and you'd rather be clear than charming. It can read as serious, but when someone needs the truth, they come to you.",
      quote: "let me check the details.",
      symbol: "📈",
      gradient: ["#93C5FD", "#1E3A8A"],
      buddy: "direct",
    },
    {
      id: "supportive",
      name: "The Supporter",
      title: "your safe place to land",
      keywords: ["empathetic", "steady", "kind"],
      description:
        "You lead with warmth and you make it safe to say the messy thing out loud. You ask how someone's really doing, and you actually wait for the answer. Half the time, people don't need advice — they need you.",
      quote: "I'm listening, take your time.",
      symbol: "🫂",
      gradient: ["#FBCFE8", "#BE185D"],
      buddy: "diplomatic",
    },
    {
      id: "storyteller",
      name: "The Storyteller",
      title: "everything becomes a scene",
      keywords: ["vivid", "funny", "engaging"],
      description:
        "You can't just tell someone about your day — you perform it. Voices, pauses, a dramatic re-enactment: you make ordinary moments feel like episodes. It's how you connect, and honestly, it works.",
      quote: "okay so picture this…",
      symbol: "📖",
      gradient: ["#FDE68A", "#B45309"],
      buddy: "expressive",
    },
    {
      id: "listener",
      name: "The Listener",
      title: "here for the pause",
      keywords: ["patient", "curious", "quiet"],
      description:
        "You ask the follow-up question everyone else skips. You're comfortable with silence, and you let people finish their thought instead of racing to fill it. People tell you things they didn't plan to — that's not an accident.",
      quote: "tell me more.",
      symbol: "🎧",
      gradient: ["#99F6E4", "#0F766E"],
      buddy: "adaptive",
    },
    {
      id: "adaptive",
      name: "The Chameleon",
      title: "reads the room, meets it there",
      keywords: ["flexible", "observant", "easygoing"],
      description:
        "You can be the loud one, the quiet one, or the one cracking jokes, depending on who's in front of you. You adjust tone, pace and vocabulary without thinking about it. It makes you easy to talk to — just make sure you don't lose your own voice in the mix.",
      quote: "I speak your language.",
      symbol: "🦎",
      gradient: ["#86EFAC", "#166534"],
      buddy: "listener",
    },
  ],
  questions: [
    {
      text: "Someone tells a long story with no point. You...",
      isValue: true,
      options: [
        {
          text: "Gently ask where it's going",
          scores: { direct: 2, analytical: 1 },
        },
        {
          text: "Let them finish, then steer the chat",
          scores: { diplomatic: 2, supportive: 1 },
        },
        {
          text: "Jump in with a story of my own",
          scores: { expressive: 2, storyteller: 1 },
        },
        {
          text: "Stay with them — maybe the point is coming",
          scores: { listener: 2, adaptive: 1 },
        },
      ],
    },
    {
      text: "You have to give someone bad feedback. Your style?",
      options: [
        {
          text: "Straight to the point, then a clear next step",
          scores: { direct: 2, analytical: 1 },
        },
        {
          text: "Frame it around growth so it lands softly",
          scores: { diplomatic: 2, supportive: 1 },
        },
        {
          text: "Wrap it in a story so it's easier to hear",
          scores: { storyteller: 2, expressive: 1 },
        },
        {
          text: "Read how they're taking it and adjust as I go",
          scores: { adaptive: 2, listener: 1 },
        },
      ],
    },
    {
      text: "A friend is crying and wants to talk. You...",
      options: [
        {
          text: "Ask what they need — solutions or just company",
          scores: { direct: 2, analytical: 1 },
        },
        {
          text: "Sit close, listen, and say 'that sounds really hard'",
          scores: { supportive: 2, diplomatic: 1 },
        },
        {
          text: "Get emotional with them — I feel it too",
          scores: { expressive: 2, storyteller: 1 },
        },
        {
          text: "Match their energy and follow their lead",
          scores: { adaptive: 2, listener: 1 },
        },
      ],
    },
    {
      text: "New group, nobody's talking. You...",
      options: [
        {
          text: "Ask a blunt icebreaker and get it going",
          scores: { direct: 2, analytical: 1 },
        },
        {
          text: "Find the quiet one and ask how they know people",
          scores: { supportive: 2, diplomatic: 1 },
        },
        {
          text: "Open with a ridiculous story from my week",
          scores: { storyteller: 2, expressive: 1 },
        },
        {
          text: "Wait, smile, and let someone else start",
          scores: { listener: 2, adaptive: 1 },
        },
      ],
    },
    {
      text: "What makes someone easy to talk to?",
      isValue: true,
      options: [
        {
          text: "They're clear and don't waste words",
          scores: { analytical: 2, direct: 1 },
        },
        {
          text: "They never make you feel judged",
          scores: { diplomatic: 2, supportive: 1 },
        },
        {
          text: "They react — you can tell they're really there",
          scores: { expressive: 2, storyteller: 1 },
        },
        {
          text: "They meet you where you are that day",
          scores: { adaptive: 2, listener: 1 },
        },
      ],
    },
    {
      text: "You're explaining something complicated. You...",
      options: [
        {
          text: "Break it into steps, in order",
          scores: { analytical: 2, direct: 1 },
        },
        {
          text: "Check in often: 'does that make sense?'",
          scores: { diplomatic: 2, supportive: 1 },
        },
        {
          text: "Use a weird analogy that somehow works",
          scores: { storyteller: 2, expressive: 1 },
        },
        {
          text: "Ask what they already know, then build from there",
          scores: { listener: 2, adaptive: 1 },
        },
      ],
    },
    {
      text: "Someone shares news you're not sure how to react to. You...",
      options: [
        {
          text: "Ask two careful questions before responding",
          scores: { analytical: 2, direct: 1 },
        },
        {
          text: "Lead with 'thank you for telling me'",
          scores: { supportive: 2, diplomatic: 1 },
        },
        {
          text: "React big — my face does the talking",
          scores: { expressive: 2, storyteller: 1 },
        },
        {
          text: "Stay quiet and let them say the rest",
          scores: { listener: 2, adaptive: 1 },
        },
      ],
    },
    {
      text: "What do you want people to feel after talking to you?",
      isValue: true,
      options: [
        {
          text: "Like they finally understand the situation",
          scores: { analytical: 2, direct: 1 },
        },
        {
          text: "Like they were heard, not fixed",
          scores: { supportive: 2, diplomatic: 1 },
        },
        {
          text: "Like that chat was the fun part of their day",
          scores: { storyteller: 2, expressive: 1 },
        },
        {
          text: "Like they can talk to me about anything",
          scores: { adaptive: 2, listener: 1 },
        },
      ],
    },
    {
      text: "In a meeting, you have a better idea than the one on the table. You...",
      options: [
        {
          text: "Say it — better ideas should win",
          scores: { direct: 2, analytical: 1 },
        },
        {
          text: "Offer it as a question: 'what if we tried…?'",
          scores: { diplomatic: 2, supportive: 1 },
        },
        {
          text: "Pitch it with full energy and visuals",
          scores: { expressive: 2, storyteller: 1 },
        },
        {
          text: "See who's open, then shape it for the room",
          scores: { adaptive: 2, listener: 1 },
        },
      ],
    },
    {
      text: "A friend keeps venting about the same problem. You...",
      options: [
        {
          text: "Ask what they're going to do about it",
          scores: { direct: 2, analytical: 1 },
        },
        {
          text: "Let them vent — sometimes that's the help",
          scores: { supportive: 2, diplomatic: 1 },
        },
        {
          text: "Relate hard with my own version of the story",
          scores: { expressive: 2, storyteller: 1 },
        },
        {
          text: "Keep listening; they'll get there",
          scores: { listener: 2, adaptive: 1 },
        },
      ],
    },
    {
      text: "You're meeting your partner's family for the first time. Your strategy?",
      options: [
        {
          text: "Prepare questions and remember the details",
          scores: { analytical: 2, direct: 1 },
        },
        {
          text: "Be warm, curious, and steer clear of politics",
          scores: { diplomatic: 2, supportive: 1 },
        },
        {
          text: "Have one good story ready for the table",
          scores: { storyteller: 2, expressive: 1 },
        },
        {
          text: "Read the room and match their style",
          scores: { adaptive: 2, listener: 1 },
        },
      ],
    },
    {
      text: "Finish the sentence: 'The way I connect best is...'",
      isValue: true,
      options: [
        {
          text: "Explaining how I think, clearly",
          scores: { analytical: 2, direct: 1 },
        },
        {
          text: "Showing up quietly, again and again",
          scores: { supportive: 2, diplomatic: 1 },
        },
        {
          text: "Telling you the whole ridiculous story",
          scores: { storyteller: 2, expressive: 1 },
        },
        {
          text: "Letting you talk until you feel lighter",
          scores: { listener: 2, adaptive: 1 },
        },
      ],
    },
  ],
  faq: [
    {
      question: "Is this communication style test accurate?",
      answer:
        "It's a playful, reflective quiz, not a clinical assessment or a diagnosis. Think of it as a mirror for your habits — useful for noticing patterns, not for defining who you are.",
    },
    {
      question: "How many questions is the test and how long does it take?",
      answer:
        "Twelve multiple-choice questions, about two minutes. Go with your first instinct — it's usually closer to how you actually communicate.",
    },
    {
      question: "How is my communication style calculated?",
      answer:
        "Each answer adds points to one main style and one secondary style. The highest total becomes your result, and four value questions break ties when two styles are nearly even.",
    },
    {
      question: "What does 'The Chameleon' mean?",
      answer:
        "It means you adapt your tone and energy to fit the room — a real social skill. The watch-out is making sure you still say what you think, not just what fits the moment.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Yes — retake it any time, download your result card in four themes, copy the result text, or share it to X and Pinterest.",
    },
  ],
  related: ["conflict-style-quiz", "love-style-test", "leadership-style-test"],
};
