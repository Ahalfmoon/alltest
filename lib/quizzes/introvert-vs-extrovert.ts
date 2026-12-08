import type { QuizConfig } from "../types";

export const introvertVsExtrovertQuiz: QuizConfig = {
  slug: "introvert-vs-extrovert-test",
  name: "Introvert vs Extrovert Test",
  badge: "Personality",
  category: "Personality & Vibes",
  h1: "Introvert or Extrovert? Take the Test",
  tagline: "12 questions to find where your energy actually comes from.",
  cardHook: "Recharged by people, or by quiet? Let's find out.",
  symbol: "🔋",
  gradient: ["#4C5FD5", "#8B5CF6"],
  metaTitle: "Introvert vs Extrovert Test: Am I an Introvert? (2-Min Quiz)",
  metaDescription:
    "Are you an introvert, extrovert or ambivert? Take this free 12-question test to see where your social energy really comes from. Instant, shareable result.",
  characters: [
    {
      id: "classic-introvert",
      name: "The Classic Introvert",
      title: "quiet battery, loud mind",
      keywords: ["reflective", "low-key", "deep"],
      description:
        "You do your best thinking alone and you are completely at peace with that. People mistake your quiet for shyness, but you just have a very clear idea of what is worth your energy. A good night is a closed door and zero notifications.",
      quote: "alone, but never lonely.",
      symbol: "🕯️",
      gradient: ["#4C5FD5", "#2B2E7A"],
      buddy: "classic-extrovert",
    },
    {
      id: "social-introvert",
      name: "The Social Introvert",
      title: "selective, not shy",
      keywords: ["loyal", "private", "warm"],
      description:
        "You genuinely love people — in small, curated doses. Two friends and a long conversation will always beat a crowded room. You open up slowly, but the people who make it in get the full, unedited version of you.",
      quote: "small circle, big heart.",
      symbol: "🌙",
      gradient: ["#6C8AE4", "#3A4A9C"],
      buddy: "quiet-extrovert",
    },
    {
      id: "ambivert",
      name: "The Ambivert",
      title: "best of both worlds",
      keywords: ["balanced", "adaptable", "easygoing"],
      description:
        "You are the person who can lead the meeting and then disappear for a quiet afternoon without missing a beat. Your social battery has a dial, not a switch, and you read the room to decide which way to turn it.",
      quote: "i contain multitudes.",
      symbol: "⚖️",
      gradient: ["#A78BFA", "#6D28D9"],
      buddy: "omnivert",
    },
    {
      id: "quiet-extrovert",
      name: "The Quiet Extrovert",
      title: "low volume, high energy",
      keywords: ["social", "calm", "present"],
      description:
        "You like people more than you like attention. You are the steady one in the group, the listener who somehow knows everyone, and you leave a gathering feeling energised rather than drained. Loud is optional; connected is not.",
      quote: "soft voice, full cup.",
      symbol: "🎧",
      gradient: ["#F0A56B", "#B45309"],
      buddy: "social-introvert",
    },
    {
      id: "omnivert",
      name: "The Omnivert",
      title: "depends on the day",
      keywords: ["fluid", "moody", "unpredictable"],
      description:
        "Some weeks you are the group's social director; other weeks your phone stays face down for days. You are not being inconsistent — you are just genuinely responsive to your energy, your people and your mood.",
      quote: "i'm not indecisive, i'm flexible.",
      symbol: "🌗",
      gradient: ["#F472B6", "#7C3AED"],
      buddy: "ambivert",
    },
    {
      id: "highly-sensitive",
      name: "The Highly Sensitive Person",
      title: "feels everything, deeply",
      keywords: ["empathetic", "observant", "tender"],
      description:
        "You notice the thing everyone else missed: the shift in someone's tone, the mood of a room, the song that fits the moment. It makes you a deeply caring friend — and it means crowded, chaotic spaces cost you more than they cost other people.",
      quote: "everything, everywhere, all at once.",
      symbol: "🌸",
      gradient: ["#FBCFE8", "#BE185D"],
      buddy: "selective-extrovert",
    },
    {
      id: "selective-extrovert",
      name: "The Selective Extrovert",
      title: "three people, max",
      keywords: ["charismatic", "choosy", "vibrant"],
      description:
        "With the right people you are the loudest, funniest version of yourself. With everyone else you are perfectly polite and completely shut. You are not anti-social — you are just very serious about who gets your energy.",
      quote: "loud with the right people.",
      symbol: "🎭",
      gradient: ["#34D399", "#047857"],
      buddy: "highly-sensitive",
    },
    {
      id: "classic-extrovert",
      name: "The Classic Extrovert",
      title: "social battery: infinite",
      keywords: ["outgoing", "energetic", "warm"],
      description:
        "You recharge around people, and it shows. You start conversations in queues, you know the group's plans before the group does, and silence makes you genuinely restless. The room is better when you're in it.",
      quote: "strangers are just friends i haven't met.",
      symbol: "☀️",
      gradient: ["#FBBF24", "#D97706"],
      buddy: "classic-introvert",
    },
  ],
  questions: [
    {
      text: "It's Friday night and your battery is at 20%. What actually recharges you?",
      isValue: true,
      options: [
        { text: "Alone by design — no notifications, no plans", scores: { "classic-introvert": 2, "highly-sensitive": 1 } },
        { text: "One social day, one completely silent day", scores: { ambivert: 2, "classic-introvert": 1 } },
        { text: "A long call with the one person who gets it", scores: { "highly-sensitive": 2, "social-introvert": 1 } },
        { text: "A tiny plan I fully control, ending by 9", scores: { "selective-extrovert": 2, "quiet-extrovert": 1 } },
      ],
    },
    {
      text: "What does a perfect weekend look like?",
      options: [
        { text: "Out all day — brunch, plans, more plans", scores: { "classic-extrovert": 2, "quiet-extrovert": 1 } },
        { text: "Two friends, one deep conversation", scores: { "social-introvert": 2, ambivert: 1 } },
        { text: "A small hangout I organised myself", scores: { "quiet-extrovert": 2, "selective-extrovert": 1 } },
        { text: "Depends on my mood, honestly", scores: { omnivert: 2, "classic-extrovert": 1 } },
      ],
    },
    {
      text: "You walk into a party where you know one person. First move?",
      options: [
        { text: "Find them, stay close, talk to no one else", scores: { "classic-introvert": 2, "social-introvert": 1 } },
        { text: "Say hi to them, then find one good conversation", scores: { "social-introvert": 2, ambivert: 1 } },
        { text: "Read the room, then work it my way", scores: { ambivert: 2, "quiet-extrovert": 1 } },
        { text: "Say hi to my friend, then work the room", scores: { "quiet-extrovert": 2, "classic-extrovert": 1 } },
      ],
    },
    {
      text: "How do you handle being the centre of attention?",
      options: [
        { text: "Avoid it — let someone else talk", scores: { "highly-sensitive": 2, "classic-introvert": 1 } },
        { text: "Hand me the mic, I thrive here", scores: { "classic-extrovert": 2, "quiet-extrovert": 1 } },
        { text: "Only if it's about something I care about", scores: { "selective-extrovert": 2, ambivert: 1 } },
        { text: "I can turn it on and off", scores: { omnivert: 2, "classic-extrovert": 1 } },
      ],
    },
    {
      text: "Which social setting feels most like home?",
      isValue: true,
      options: [
        { text: "Silence, snacks and a show nobody knows I watch", scores: { "classic-introvert": 2, "highly-sensitive": 1 } },
        { text: "A small plan with a hard end time", scores: { "quiet-extrovert": 2, "selective-extrovert": 1 } },
        { text: "Three people max, good food, no chaos", scores: { "selective-extrovert": 2, ambivert: 1 } },
        { text: "Start quiet, end up out late", scores: { ambivert: 2, omnivert: 1 } },
      ],
    },
    {
      text: "In a group project, you're the one who...",
      options: [
        { text: "Keeps the peace and reads the room", scores: { "highly-sensitive": 2, "social-introvert": 1 } },
        { text: "Presents it and rallies everyone", scores: { "classic-extrovert": 2, "selective-extrovert": 1 } },
        { text: "Works quietly and delivers on time", scores: { "social-introvert": 2, "classic-introvert": 1 } },
        { text: "Adapts to whatever the group needs", scores: { omnivert: 2, ambivert: 1 } },
      ],
    },
    {
      text: "Your ideal text conversation length is...",
      options: [
        { text: "Three messages. Business done.", scores: { "classic-introvert": 2, "quiet-extrovert": 1 } },
        { text: "Long, real messages about life", scores: { "highly-sensitive": 2, "social-introvert": 1 } },
        { text: "Depends who it is, honestly", scores: { ambivert: 2, omnivert: 1 } },
        { text: "A voice note, but only to my person", scores: { "social-introvert": 2, "selective-extrovert": 1 } },
      ],
    },
    {
      text: "What drains you fastest?",
      isValue: true,
      options: [
        { text: "Being alone for too long", scores: { "classic-extrovert": 2, "quiet-extrovert": 1 } },
        { text: "Being perceived for too long", scores: { "quiet-extrovert": 2, "highly-sensitive": 1 } },
        { text: "Not knowing what the plan is", scores: { "selective-extrovert": 2, ambivert: 1 } },
        { text: "Small talk with no substance", scores: { omnivert: 2, "social-introvert": 1 } },
      ],
    },
    {
      text: "New city, one free afternoon. You...",
      options: [
        { text: "Find a café corner and people-watch alone", scores: { "classic-introvert": 2, "highly-sensitive": 1 } },
        { text: "Text the one friend who lives there", scores: { "selective-extrovert": 2, "social-introvert": 1 } },
        { text: "Ask a local where the good coffee is", scores: { "quiet-extrovert": 2, "classic-extrovert": 1 } },
        { text: "Wander and see what happens", scores: { ambivert: 2, omnivert: 1 } },
      ],
    },
    {
      text: "A friend asks you to come out tonight. Your inside voice says...",
      options: [
        { text: "Yes. Obviously. Let's go.", scores: { "classic-extrovert": 2, "selective-extrovert": 1 } },
        { text: "I'd rather see you one-on-one", scores: { "social-introvert": 2, ambivert: 1 } },
        { text: "I'd honestly rather not be seen", scores: { "highly-sensitive": 2, "classic-introvert": 1 } },
        { text: "I can switch it on when needed", scores: { omnivert: 2, "quiet-extrovert": 1 } },
      ],
    },
    {
      text: "Your social battery lasts...",
      options: [
        { text: "About 45 minutes, then I vanish", scores: { "classic-introvert": 2, "highly-sensitive": 1 } },
        { text: "Depends on the crowd", scores: { ambivert: 2, "social-introvert": 1 } },
        { text: "All night, and the afterparty", scores: { omnivert: 2, "classic-extrovert": 1 } },
        { text: "Long enough to be polite, then I'm out", scores: { "selective-extrovert": 2, "quiet-extrovert": 1 } },
      ],
    },
    {
      text: "What do people get wrong about you?",
      isValue: true,
      options: [
        { text: "They think I'm shy — I just don't want to talk", scores: { "social-introvert": 2, "classic-introvert": 1 } },
        { text: "They think I'm fake — I actually love people", scores: { "classic-extrovert": 2, "quiet-extrovert": 1 } },
        { text: "They think I'm quiet — I'm just selective", scores: { "highly-sensitive": 2, "selective-extrovert": 1 } },
        { text: "They think I'm loud — I'm actually careful", scores: { "quiet-extrovert": 2, ambivert: 1 } },
      ],
    },
  ],
  faq: [
    {
      question: "Is this introvert vs extrovert test accurate?",
      answer:
        "It is a fun, loosely inspired take on introversion and extroversion — not a clinical assessment. It is a quick way to reflect on how you recharge, not a label you have to live by.",
    },
    {
      question: "What is an ambivert?",
      answer:
        "An ambivert sits between introvert and extrovert: they enjoy people but also need quiet, and their energy depends on the situation and the crowd.",
    },
    {
      question: "How many questions is this test?",
      answer:
        "Twelve multiple-choice questions, and it takes about two minutes. There are no right or wrong answers — pick the option that feels most true.",
    },
    {
      question: "Can introverts become extroverts?",
      answer:
        "Introversion and extroversion are about where you get energy, not confidence. Most people can be sociable when they want to; the difference is what leaves them recharged.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Yes — you can retake it any time, download your result card in four themes, copy your result text, or share it to X and Pinterest.",
    },
  ],
  related: ["attachment-style-test", "love-style-test", "communication-style-test"],
};
