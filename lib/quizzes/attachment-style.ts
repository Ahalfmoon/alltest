import type { QuizConfig } from "../types";

export const attachmentStyleQuiz: QuizConfig = {
  slug: "attachment-style-test",
  name: "Attachment Style Test",
  badge: "Relationships",
  category: "Relationships",
  h1: "What's Your Attachment Style? Take the Test",
  tagline: "12 questions to see how you love, attach, and protect yourself.",
  cardHook: "The way you attach says a lot. Let's decode it.",
  symbol: "🧸",
  gradient: ["#F472B6", "#9D174D"],
  metaTitle: "Attachment Style Test: What's Your Attachment Style? (2-Min Quiz)",
  metaDescription:
    "Secure, anxious, avoidant or fearful-avoidant? Take this free 12-question attachment style test to see how you connect in relationships. Instant, shareable result.",
  characters: [
    {
      id: "secure",
      name: "The Secure One",
      title: "steady, warm, unbothered",
      keywords: ["grounded", "trusting", "calm"],
      description:
        "You assume good intentions until someone proves otherwise, and it shows in how lightly you hold a relationship. You can be close without losing yourself, and ask for space without it feeling like a threat. People feel calmer just being around you.",
      quote: "you can relax now.",
      symbol: "🕊️",
      gradient: ["#60A5FA", "#1D4ED8"],
      buddy: "earned-secure",
    },
    {
      id: "anxious",
      name: "The Anxious Heart",
      title: "loves big, worries bigger",
      keywords: ["devoted", "sensitive", "reassuring"],
      description:
        "You love with your whole chest and then check, twice, whether it's being received. A slow reply can turn into a whole story in your head, and you'd rather talk it out than sit in the unknown. The right person makes you feel steady — you just need to believe you're allowed to ask.",
      quote: "are we okay?",
      symbol: "💌",
      gradient: ["#F9A8D4", "#BE185D"],
      buddy: "guarded-romantic",
    },
    {
      id: "avoidant",
      name: "The Lone Wolf",
      title: "close, but on your terms",
      keywords: ["independent", "private", "cool-headed"],
      description:
        "You like people and you like your space, and you've stopped apologising for needing both. When things get intense, your instinct is to step back and breathe, not to chase. You open up slowly, but the people who stay find someone surprisingly steady.",
      quote: "i need space, not distance.",
      symbol: "🐺",
      gradient: ["#94A3B8", "#334155"],
      buddy: "self-sufficient",
    },
    {
      id: "fearful-avoidant",
      name: "The Push-Pull",
      title: "come here, go away",
      keywords: ["conflicted", "guarded", "intense"],
      description:
        "Part of you wants to be completely known and part of you wants to disappear the moment it happens. You can feel deeply attached and still flinch when someone gets too close. It's a push-pull, not a flaw — and it gets easier to name the more you notice it.",
      quote: "stay, but not too close.",
      symbol: "🌊",
      gradient: ["#A78BFA", "#5B21B6"],
      buddy: "overthinker",
    },
    {
      id: "earned-secure",
      name: "The Earned Secure",
      title: "did the work, found calm",
      keywords: ["reflective", "honest", "warm"],
      description:
        "You weren't always this steady, which is exactly why you value it now. You've learned to say what you need before it turns into resentment, and to let calm be enough. Your relationships feel less like a test and more like a choice you keep making.",
      quote: "i chose this calm.",
      symbol: "🌱",
      gradient: ["#86EFAC", "#15803D"],
      buddy: "secure",
    },
    {
      id: "guarded-romantic",
      name: "The Guarded Romantic",
      title: "soft heart, locked door",
      keywords: ["romantic", "careful", "loyal"],
      description:
        "You believe in love, you just want proof before you hand over the keys. You notice everything, feel a lot, and reveal it in careful doses. Once someone earns your trust, they get the full, unguarded version — and it's worth the wait.",
      quote: "slowly, but for real.",
      symbol: "🔐",
      gradient: ["#FCD34D", "#B45309"],
      buddy: "anxious",
    },
    {
      id: "self-sufficient",
      name: "The Self-Sufficient",
      title: "fully booked, emotionally",
      keywords: ["self-reliant", "focused", "steady"],
      description:
        "You have a life you actually like, and you're not looking for someone to complete it. Needing people can feel risky, so you'd rather be the one who's fine. What you might miss is how good it feels to let someone take care of you for once.",
      quote: "i'm not lonely, i'm set.",
      symbol: "🪴",
      gradient: ["#5EEAD4", "#0F766E"],
      buddy: "avoidant",
    },
    {
      id: "overthinker",
      name: "The Overthinker",
      title: "loves from the analysis room",
      keywords: ["thoughtful", "careful", "expressive"],
      description:
        "You feel things fully, then spend an hour deciding what they meant. You notice tones, pauses and typos, and you'd rather understand a feeling than be surprised by it. The right people find your careful mind charming — especially when you let them reassure you.",
      quote: "what did that text mean?",
      symbol: "🌀",
      gradient: ["#C4B5FD", "#6D28D9"],
      buddy: "fearful-avoidant",
    },
  ],
  questions: [
    {
      text: "You've been seeing someone for a month. They go quiet for a day. Your first move?",
      isValue: true,
      options: [
        {
          text: "Assume they're busy, send one light text, and get on with my day",
          scores: { secure: 2, "earned-secure": 1 },
        },
        {
          text: "Re-read the last messages and quietly wonder what I did",
          scores: { anxious: 2, "guarded-romantic": 1 },
        },
        {
          text: "Enjoy the silence — I have a full life to get back to",
          scores: { avoidant: 2, "self-sufficient": 1 },
        },
        {
          text: "Type a message, delete it, then wait to see if they come back",
          scores: { "fearful-avoidant": 2, overthinker: 1 },
        },
      ],
    },
    {
      text: "How do you handle needing reassurance?",
      options: [
        {
          text: "Ask for a quick check-in — direct beats guessing",
          scores: { secure: 2, "earned-secure": 1 },
        },
        {
          text: "I need it often, and I hate how much I need it",
          scores: { anxious: 2, "guarded-romantic": 1 },
        },
        {
          text: "I'd rather soothe myself than feel like a burden",
          scores: { "self-sufficient": 2, avoidant: 1 },
        },
        {
          text: "I replay the conversation until I'm sure I'm fine",
          scores: { overthinker: 2, "fearful-avoidant": 1 },
        },
      ],
    },
    {
      text: "Someone new says, 'I could really fall for you.' You feel...",
      options: [
        {
          text: "Warm and steady — I can say it back if I mean it",
          scores: { secure: 2, "earned-secure": 1 },
        },
        {
          text: "Hopeful, but I keep one foot near the door for a while",
          scores: { "guarded-romantic": 2, anxious: 1 },
        },
        {
          text: "A little cornered, honestly — I need more time",
          scores: { avoidant: 2, "self-sufficient": 1 },
        },
        {
          text: "Excited, then immediately analysing what they meant",
          scores: { overthinker: 2, "fearful-avoidant": 1 },
        },
      ],
    },
    {
      text: "Your partner is going through a hard week. You...",
      options: [
        {
          text: "Show up, ask what they need, and stay steady",
          scores: { secure: 2, "earned-secure": 1 },
        },
        {
          text: "Offer practical help and keep the feelings light",
          scores: { "guarded-romantic": 2, anxious: 1 },
        },
        {
          text: "Give them space — they'll ask if they want me",
          scores: { "self-sufficient": 2, avoidant: 1 },
        },
        {
          text: "Want to fix it, but worry I'll say the wrong thing",
          scores: { "fearful-avoidant": 2, overthinker: 1 },
        },
      ],
    },
    {
      text: "Looking back, what's the biggest shift in how you do relationships?",
      isValue: true,
      options: [
        {
          text: "I learned to name my needs before they turn into resentment",
          scores: { "earned-secure": 2, secure: 1 },
        },
        {
          text: "I've gotten better at not spiralling, but it's still work",
          scores: { anxious: 2, "guarded-romantic": 1 },
        },
        {
          text: "I've stopped letting people too close, too fast",
          scores: { avoidant: 2, "self-sufficient": 1 },
        },
        {
          text: "I understand myself better — the loop is still there",
          scores: { overthinker: 2, "fearful-avoidant": 1 },
        },
      ],
    },
    {
      text: "A relationship starts feeling serious. What's your instinct?",
      options: [
        {
          text: "Talk about what we both want — clarity feels kind",
          scores: { "earned-secure": 2, secure: 1 },
        },
        {
          text: "Lean in hard — I want to know we're okay",
          scores: { anxious: 2, "guarded-romantic": 1 },
        },
        {
          text: "Keep my independence; I refuse to lose myself",
          scores: { "self-sufficient": 2, avoidant: 1 },
        },
        {
          text: "Want it badly, then find a reason to pull back",
          scores: { "fearful-avoidant": 2, overthinker: 1 },
        },
      ],
    },
    {
      text: "Someone cancels plans last minute. You...",
      options: [
        {
          text: "Check in once, then make other plans without drama",
          scores: { "earned-secure": 2, secure: 1 },
        },
        {
          text: "Act unbothered, but add it to the mental file",
          scores: { "guarded-romantic": 2, anxious: 1 },
        },
        {
          text: "Feel relieved, honestly — now my evening is mine",
          scores: { avoidant: 2, "self-sufficient": 1 },
        },
        {
          text: "Assume I did something, then decide not to care",
          scores: { "fearful-avoidant": 2, overthinker: 1 },
        },
      ],
    },
    {
      text: "What does trust actually feel like to you?",
      isValue: true,
      options: [
        {
          text: "Something built slowly and said out loud",
          scores: { "earned-secure": 2, secure: 1 },
        },
        {
          text: "A door I open one inch at a time",
          scores: { "guarded-romantic": 2, anxious: 1 },
        },
        {
          text: "A bonus, not a requirement — I'm okay alone",
          scores: { "self-sufficient": 2, avoidant: 1 },
        },
        {
          text: "Something I have to talk myself into believing",
          scores: { overthinker: 2, "fearful-avoidant": 1 },
        },
      ],
    },
    {
      text: "After a fight, you usually need...",
      options: [
        {
          text: "A calm conversation once we've both cooled down",
          scores: { secure: 2, "earned-secure": 1 },
        },
        {
          text: "Reassurance that we're still okay, right now",
          scores: { anxious: 2, "guarded-romantic": 1 },
        },
        {
          text: "A long walk alone before I can talk",
          scores: { avoidant: 2, "self-sufficient": 1 },
        },
        {
          text: "To relive it in my head until I find my mistake",
          scores: { overthinker: 2, "fearful-avoidant": 1 },
        },
      ],
    },
    {
      text: "Your ideal first date is...",
      options: [
        {
          text: "Something easy where we can actually talk",
          scores: { secure: 2, "earned-secure": 1 },
        },
        {
          text: "Low pressure, public, with a clear end time",
          scores: { "guarded-romantic": 2, anxious: 1 },
        },
        {
          text: "Something active — less staring, more doing",
          scores: { avoidant: 2, "self-sufficient": 1 },
        },
        {
          text: "A plan I can escape from if it feels off",
          scores: { "fearful-avoidant": 2, overthinker: 1 },
        },
      ],
    },
    {
      text: "You catch yourself being distant. What's usually behind it?",
      options: [
        {
          text: "Old habits — I notice, name it, and come back",
          scores: { "earned-secure": 2, secure: 1 },
        },
        {
          text: "Fear that I care more than they do",
          scores: { anxious: 2, "guarded-romantic": 1 },
        },
        {
          text: "Genuinely needing room; it's not a punishment",
          scores: { "self-sufficient": 2, avoidant: 1 },
        },
        {
          text: "Wanting closeness and being scared of it at once",
          scores: { "fearful-avoidant": 2, overthinker: 1 },
        },
      ],
    },
    {
      text: "Finish the sentence: 'In love, I'm learning to...'",
      isValue: true,
      options: [
        {
          text: "Trust the calm instead of waiting for the crash",
          scores: { "earned-secure": 2, secure: 1 },
        },
        {
          text: "Let someone in before I'm sure they'll stay",
          scores: { "guarded-romantic": 2, anxious: 1 },
        },
        {
          text: "Keep my life full and still make room for someone",
          scores: { "self-sufficient": 2, avoidant: 1 },
        },
        {
          text: "Stay when every instinct says run",
          scores: { "fearful-avoidant": 2, overthinker: 1 },
        },
      ],
    },
  ],
  faq: [
    {
      question: "Is this attachment style test accurate?",
      answer:
        "It's a fun, reflective take inspired by attachment styles — not a clinical or diagnostic tool. Treat it as a starting point for self-awareness, not a label you have to live by.",
    },
    {
      question: "How long does the test take?",
      answer:
        "Twelve multiple-choice questions, roughly two minutes. There are no right or wrong answers — pick the one that feels most true on a normal day.",
    },
    {
      question: "How is my result calculated?",
      answer:
        "Each answer adds points to one main style and one secondary style. The style with the highest total at the end is your result, and a few value questions help settle close calls.",
    },
    {
      question: "What does 'The Push-Pull' mean?",
      answer:
        "It describes someone who craves closeness and fears it at the same time — warm and guarded in the same breath. It's a pattern you can notice and work with, not a permanent sentence.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Yes — retake it any time, download your result card in four themes, copy your result text, or share it to X and Pinterest.",
    },
  ],
  related: ["love-style-test", "communication-style-test", "conflict-style-quiz"],
};
