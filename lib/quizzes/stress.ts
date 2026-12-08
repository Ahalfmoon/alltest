import type { QuizConfig } from "../types";

export const stressQuiz: QuizConfig = {
  slug: "stress-test",
  name: "Stress Test",
  badge: "Just for fun",
  category: "Personality & Vibes",
  h1: "How Stressed Are You Right Now?",
  tagline: "12 questions to check in with how you're actually doing this week.",
  cardHook: "Not a diagnosis — just a gentle vibe check. How's the tank?",
  symbol: "🫧",
  gradient: ["#2DD4BF", "#134E4A"],
  metaTitle: "Stress Test: How Stressed Are You Right Now? (Fun Quiz)",
  metaDescription:
    "Take this light-hearted stress test to check in with how you're doing this week. Twelve quick questions, one shareable result — for fun only, not a diagnosis.",
  characters: [
    {
      id: "calm",
      name: "The Calm One",
      title: "genuinely, actually okay",
      keywords: ["steady", "rested", "grounded"],
      description:
        "Right now your baseline is... fine. Your shoulders are down, your inbox isn't haunting you, and you can think a whole thought without checking your phone. This week, protect whatever is working — keep one slow evening on the calendar and don't apologise for it.",
      quote: "unbothered, moisturised, in my lane.",
      symbol: "🌿",
      gradient: ["#2DD4BF", "#134E4A"],
      buddy: "wired",
    },
    {
      id: "mild",
      name: "The Mildly Stretched",
      title: "busy, but holding",
      keywords: ["managing", "busy", "balanced"],
      description:
        "You've got a lot on, but it still fits: a packed week, a few loose ends, nothing that keeps you up at night. This week, pick one thing on the list and move it to next week — future you will be genuinely grateful.",
      quote: "a lot, but not too much.",
      symbol: "🍃",
      gradient: ["#4ADE80", "#166534"],
      buddy: "high",
    },
    {
      id: "moderate",
      name: "The Moderately Tired",
      title: "running on momentum",
      keywords: ["tired", "stretched", "coping"],
      description:
        "You're getting through the days, but the tank light is on more often than you'd admit. The to-do list grows faster than you clear it and rest feels like a reward you haven't earned. This week, schedule a real twenty-minute break and actually take it — no laptop, no scrolling.",
      quote: "fine, just tired of being fine.",
      symbol: "🫠",
      gradient: ["#FBBF24", "#B45309"],
      buddy: "elevated",
    },
    {
      id: "elevated",
      name: "The Elevated",
      title: "a bit closer to the edge",
      keywords: ["tense", "overloaded", "fraying"],
      description:
        "The little things are landing harder than they should: a full inbox, a short reply, a plan that moved. You're still functioning, but the volume is up. This week, write down the three things that are actually due, then cross out the ones that aren't — you'll feel lighter in minutes.",
      quote: "one thing at a time, or else.",
      symbol: "⚡",
      gradient: ["#FB923C", "#C2410C"],
      buddy: "moderate",
    },
    {
      id: "high",
      name: "The High-Load",
      title: "carrying a lot at once",
      keywords: ["overworked", "scattered", "tired"],
      description:
        "Everything is important, everything is now, and there's no margin left in the week. You're getting by on autopilot and a suspicious amount of caffeine. This week, block one hour that belongs to no one else — put it in the calendar before something else claims it.",
      quote: "i'll rest when the list is done. the list is never done.",
      symbol: "🌀",
      gradient: ["#F87171", "#991B1B"],
      buddy: "mild",
    },
    {
      id: "wired",
      name: "The Wired",
      title: "switched on and can't switch off",
      keywords: ["restless", "snappy", "on edge"],
      description:
        "Your body is tired but your brain is wide awake, running meetings at 2am and drafting replies you'll never send. You're reactive, and you know it. Tonight, put your phone in another room for the last thirty minutes before bed — boring, but it genuinely helps.",
      quote: "i'm calm. i'm calm. i'm calm.",
      symbol: "🔌",
      gradient: ["#FACC15", "#A16207"],
      buddy: "calm",
    },
    {
      id: "burned-out",
      name: "The Burned-Out",
      title: "running on empty, quietly",
      keywords: ["drained", "flat", "exhausted"],
      description:
        "It's not intensity anymore — it's flatness. You sleep and wake up tired, and even the things you like feel like tasks. This week, lower the bar on purpose: one small, kind thing for yourself counts as a full day's win.",
      quote: "i don't have the energy to explain.",
      symbol: "🕳️",
      gradient: ["#64748B", "#0F172A"],
      buddy: "recovering",
    },
    {
      id: "recovering",
      name: "The Recovering",
      title: "slowly, in the right direction",
      keywords: ["healing", "hopeful", "careful"],
      description:
        "You've been through a stretch and you're coming out the other side — not all at once, but the trend is good. You're protecting your evenings and saying no a little more. This week, keep the small habits that are working, and don't rush the recovery just because it's boring.",
      quote: "slow progress is still progress.",
      symbol: "🌱",
      gradient: ["#86EFAC", "#15803D"],
      buddy: "burned-out",
    },
  ],
  questions: [
    {
      text: "How's your body feeling right now, honestly?",
      isValue: true,
      options: [
        { text: "Loose, rested, and genuinely okay", scores: { calm: 2, mild: 1 } },
        { text: "A little tight in the shoulders, nothing major", scores: { mild: 2, moderate: 1 } },
        { text: "Tired eyes and a jaw I keep clenching", scores: { moderate: 2, elevated: 1 } },
        { text: "My shoulders live somewhere near my ears now", scores: { elevated: 2, high: 1 } },
      ],
    },
    {
      text: "Last night, how did sleep actually go?",
      options: [
        { text: "Lots of staring at the ceiling", scores: { high: 2, wired: 1 } },
        { text: "My brain ran a full meeting at 2am", scores: { wired: 2, "burned-out": 1 } },
        { text: "I slept, but woke up more tired than before", scores: { "burned-out": 2, recovering: 1 } },
        { text: "Getting better, one early night at a time", scores: { recovering: 2, calm: 1 } },
      ],
    },
    {
      text: "Your to-do list right now is...",
      options: [
        { text: "Short, realistic, and I'm on top of it", scores: { calm: 2, mild: 1 } },
        { text: "Doable, just a little crowded", scores: { mild: 2, moderate: 1 } },
        { text: "Growing faster than I can clear it", scores: { moderate: 2, elevated: 1 } },
        { text: "A wall of things I keep avoiding", scores: { elevated: 2, high: 1 } },
      ],
    },
    {
      text: "How's your appetite been lately?",
      options: [
        { text: "I forget to eat, then remember at 4pm", scores: { high: 2, wired: 1 } },
        { text: "Coffee is basically a food group at this point", scores: { wired: 2, "burned-out": 1 } },
        { text: "I eat, but it doesn't feel like much", scores: { "burned-out": 2, recovering: 1 } },
        { text: "Getting back to actual meals, slowly", scores: { recovering: 2, calm: 1 } },
      ],
    },
    {
      text: "Someone asks if you're free this weekend. You...",
      isValue: true,
      options: [
        { text: "Say yes without even checking a calendar", scores: { calm: 2, mild: 1 } },
        { text: "Check my plans, find some space, feel fine", scores: { mild: 2, moderate: 1 } },
        { text: "Feel a little tired just reading the message", scores: { moderate: 2, elevated: 1 } },
        { text: "Want to say no before I finish reading it", scores: { elevated: 2, high: 1 } },
      ],
    },
    {
      text: "What's your brain doing at 1am?",
      options: [
        { text: "Replaying every email I sent today", scores: { high: 2, wired: 1 } },
        { text: "Making new plans I'll regret tomorrow", scores: { wired: 2, "burned-out": 1 } },
        { text: "Static. I'm too tired to even think", scores: { "burned-out": 2, recovering: 1 } },
        { text: "Getting quieter — I've been winding down earlier", scores: { recovering: 2, calm: 1 } },
      ],
    },
    {
      text: "Pick the sentence that fits today.",
      options: [
        { text: "Honestly? Today was fine", scores: { calm: 2, mild: 1 } },
        { text: "Busy, but I'm managing", scores: { mild: 2, moderate: 1 } },
        { text: "I'm getting through it, barely", scores: { moderate: 2, elevated: 1 } },
        { text: "One small thing away from a very loud sigh", scores: { elevated: 2, high: 1 } },
      ],
    },
    {
      text: "How's your patience level these days?",
      isValue: true,
      options: [
        { text: "Thin. Very, very thin", scores: { high: 2, wired: 1 } },
        { text: "I'm a little snappy and I know it", scores: { wired: 2, "burned-out": 1 } },
        { text: "I don't have the energy to be annoyed", scores: { "burned-out": 2, recovering: 1 } },
        { text: "Rebuilding, a little more room each day", scores: { recovering: 2, calm: 1 } },
      ],
    },
    {
      text: "Your ideal evening this week looks like...",
      options: [
        { text: "A slow dinner and an early night", scores: { calm: 2, mild: 1 } },
        { text: "Something fun, but not too much", scores: { mild: 2, moderate: 1 } },
        { text: "Doing nothing, and feeling a bit guilty about it", scores: { moderate: 2, elevated: 1 } },
        { text: "Cancelling plans and hiding under a blanket", scores: { elevated: 2, high: 1 } },
      ],
    },
    {
      text: "How often did you check your phone today?",
      options: [
        { text: "Constantly, and not for good reasons", scores: { high: 2, wired: 1 } },
        { text: "Every notification felt weirdly urgent", scores: { wired: 2, "burned-out": 1 } },
        { text: "I left it face down and forgot it existed", scores: { "burned-out": 2, recovering: 1 } },
        { text: "Less than before, and it felt nice", scores: { recovering: 2, calm: 1 } },
      ],
    },
    {
      text: "Choose the compliment that would actually land right now.",
      options: [
        { text: "You seem really at peace", scores: { calm: 2, mild: 1 } },
        { text: "You're handling a lot, and handling it well", scores: { mild: 2, moderate: 1 } },
        { text: "You're doing better than you think", scores: { moderate: 2, elevated: 1 } },
        { text: "You don't have to do everything today", scores: { elevated: 2, high: 1 } },
      ],
    },
    {
      text: "Last one: what's one small thing that would help this week?",
      isValue: true,
      options: [
        { text: "A day where nothing at all is due", scores: { high: 2, wired: 1 } },
        { text: "A real break from screens", scores: { wired: 2, "burned-out": 1 } },
        { text: "Permission to rest without the guilt", scores: { "burned-out": 2, recovering: 1 } },
        { text: "Keeping the small habits that are working", scores: { recovering: 2, calm: 1 } },
      ],
    },
  ],
  faq: [
    {
      question: "Is this stress test a real assessment?",
      answer:
        "No — it's for fun only, not a mental health assessment. It's a light way to check in with yourself, and nothing here is medical advice. If you're genuinely struggling, talking to someone you trust or a professional is always a good idea.",
    },
    {
      question: "How many questions is this test, and how long does it take?",
      answer:
        "Twelve multiple-choice questions, and it takes about two minutes. Answer for this week, not your whole life — there are no wrong answers.",
    },
    {
      question: "How does the scoring work?",
      answer:
        "Each answer quietly adds points to one or two levels. The level with the highest total becomes your result, and a few value questions help settle close calls.",
    },
    {
      question: "What does my result mean?",
      answer:
        "It's a playful snapshot of where your week is sitting, plus one light suggestion to try. It's not a label and it's not a diagnosis — just a friendly nudge.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Yes — you can retake it any time, download your result card in four themes, copy your result text, or share it to X and Pinterest.",
    },
  ],
  related: ["emo-test", "introvert-vs-extrovert-test", "work-style-test"],
};
