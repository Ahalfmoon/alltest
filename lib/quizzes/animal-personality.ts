import type { QuizConfig } from "../types";

export const animalPersonalityQuiz: QuizConfig = {
  slug: "animal-personality-test",
  name: "Animal Personality Test",
  badge: "Personality",
  category: "Personality & Vibes",
  h1: "What Animal Are You? Take the Test",
  tagline: "12 questions to find your inner animal — and what it says about you.",
  cardHook: "Cat, dog, wolf or fox? Your animal energy is about to show.",
  symbol: "🐾",
  gradient: ["#F59E0B", "#065F46"],
  metaTitle: "Animal Personality Test: What Animal Are You? (Free 2-Min Quiz)",
  metaDescription:
    "Take this free 12-question animal personality test to find out if you're a cat, dog, wolf, fox, owl, dolphin, bear or deer. Instant, shareable result.",
  characters: [
    {
      id: "cat",
      name: "The Cat",
      title: "affection on your terms",
      keywords: ["independent", "cozy", "particular"],
      description:
        "You are warm on your own schedule, and somehow that makes people want your attention more. You notice who respects your space and who doesn't, and you reward the first group generously. Your affection is never given away — it is chosen.",
      quote: "come here. no, closer. okay, leave.",
      symbol: "🐱",
      gradient: ["#A78BFA", "#4C1D95"],
      buddy: "dog",
    },
    {
      id: "dog",
      name: "The Dog",
      title: "everyone's favorite hello",
      keywords: ["loyal", "warm", "eager"],
      description:
        "You are the person who remembers names, brings snacks and genuinely lights up when someone walks in. Your loyalty is loud and uncomplicated, and you assume the best of people until they prove otherwise. Being around you feels like a warm welcome.",
      quote: "wait — you're here! i missed you!",
      symbol: "🐶",
      gradient: ["#FBBF24", "#B45309"],
      buddy: "cat",
    },
    {
      id: "wolf",
      name: "The Wolf",
      title: "loyal to the few",
      keywords: ["fierce", "private", "pack-minded"],
      description:
        "You have a small circle and an unshakable loyalty to it. You don't need to be liked by everyone; you need to know the people beside you are real. Your quiet intensity makes people feel safe when it actually counts.",
      quote: "few people, deep roots.",
      symbol: "🐺",
      gradient: ["#64748B", "#1E293B"],
      buddy: "fox",
    },
    {
      id: "fox",
      name: "The Fox",
      title: "clever, a little chaos",
      keywords: ["quick", "playful", "sly"],
      description:
        "You are quick, curious and just mischievous enough to keep things interesting. You read a room in seconds and adapt before anyone notices. Life is more fun when you're the one asking the unexpected question.",
      quote: "i have a plan. it's mostly improv.",
      symbol: "🦊",
      gradient: ["#FB923C", "#9A3412"],
      buddy: "wolf",
    },
    {
      id: "owl",
      name: "The Owl",
      title: "up late, thinking",
      keywords: ["observant", "calm", "curious"],
      description:
        "You are at your best when the world goes quiet and the thoughts get loud. You notice patterns, collect odd facts, and give advice that sounds suspiciously wise for the hour. People come to you when they want the real answer.",
      quote: "ask me again after midnight.",
      symbol: "🦉",
      gradient: ["#818CF8", "#312E81"],
      buddy: "dolphin",
    },
    {
      id: "dolphin",
      name: "The Dolphin",
      title: "social, smart, splashy",
      keywords: ["playful", "empathetic", "energetic"],
      description:
        "You are social in a way that feels effortless and genuinely kind. You like people, you like play, and you have a knack for making a boring afternoon feel like a story. Underneath the fun is a surprisingly sharp read on who needs what.",
      quote: "come on — it'll be fun, i promise.",
      symbol: "🐬",
      gradient: ["#22D3EE", "#0E7490"],
      buddy: "owl",
    },
    {
      id: "bear",
      name: "The Bear",
      title: "slow mornings, strong boundaries",
      keywords: ["grounded", "protective", "cozy"],
      description:
        "You move at your own pace and you protect your peace like it's a full-time job. You are slow to warm up but fiercely steady once you do. People learn quickly that your calm is not laziness — it is a boundary.",
      quote: "i'll be there. just not early.",
      symbol: "🐻",
      gradient: ["#D97706", "#78350F"],
      buddy: "deer",
    },
    {
      id: "deer",
      name: "The Deer",
      title: "gentle, alert, easily startled",
      keywords: ["soft", "sensitive", "graceful"],
      description:
        "You are gentle, alert and more aware than you let on. You pick up on moods before anyone speaks, and you care deeply about not causing harm. Your softness is not weakness — it is a very careful kind of strength.",
      quote: "quietly paying attention.",
      symbol: "🦌",
      gradient: ["#E7C6A5", "#8B5E3C"],
      buddy: "bear",
    },
  ],
  questions: [
    {
      text: "It's Saturday morning. Your ideal first hour looks like...",
      isValue: true,
      options: [
        { text: "Coffee, a blanket, and zero plans until noon", scores: { cat: 2, bear: 1 } },
        { text: "Up early, texting the group about brunch", scores: { dog: 2, dolphin: 1 } },
        { text: "A quiet walk before the world wakes up", scores: { wolf: 2, owl: 1 } },
        { text: "Already scheming something fun for later", scores: { fox: 2, deer: 1 } },
      ],
    },
    {
      text: "Pick the compliment that would mean the most to you.",
      options: [
        { text: "“You have such a calm, self-contained energy.”", scores: { cat: 2, owl: 1 } },
        { text: "“Talking to you feels like sunshine.”", scores: { dog: 2, dolphin: 1 } },
        { text: "“You're the person I'd want in a crisis.”", scores: { wolf: 2, bear: 1 } },
        { text: "“You notice things nobody else does.”", scores: { fox: 2, deer: 1 } },
      ],
    },
    {
      text: "A stranger starts talking to you at a café. You...",
      options: [
        { text: "Listen, answer politely, and return to my book", scores: { owl: 2, cat: 1 } },
        { text: "Ten minutes later we're swapping life stories", scores: { dolphin: 2, dog: 1 } },
        { text: "Friendly nod, short answers, back to my coffee", scores: { bear: 2, wolf: 1 } },
        { text: "Stay polite, but my eyes are already looking for the exit", scores: { deer: 2, fox: 1 } },
      ],
    },
    {
      text: "Your group chat would describe you as...",
      options: [
        { text: "The one who disappears and comes back with tea", scores: { cat: 2, wolf: 1 } },
        { text: "The one who remembers everyone's birthday", scores: { dog: 2, deer: 1 } },
        { text: "The one who sends articles at 1 a.m.", scores: { owl: 2, bear: 1 } },
        { text: "The one who turns a plan into an adventure", scores: { dolphin: 2, fox: 1 } },
      ],
    },
    {
      text: "Your dream home is...",
      isValue: true,
      options: [
        { text: "A quiet flat with books and a window seat", scores: { owl: 2, cat: 1 } },
        { text: "A bright place where friends always crash", scores: { dolphin: 2, dog: 1 } },
        { text: "A cabin with trees and absolutely no neighbors", scores: { bear: 2, wolf: 1 } },
        { text: "A cottage with a garden and lots of light", scores: { deer: 2, fox: 1 } },
      ],
    },
    {
      text: "Someone cuts in line in front of you. You...",
      options: [
        { text: "Say something, calmly and directly", scores: { wolf: 2, dog: 1 } },
        { text: "Make a joke loud enough for everyone to hear", scores: { fox: 2, cat: 1 } },
        { text: "Let it go, but I remember", scores: { bear: 2, owl: 1 } },
        { text: "Freeze, then quietly move to another line", scores: { deer: 2, dolphin: 1 } },
      ],
    },
    {
      text: "A new person joins your friend group. You...",
      options: [
        { text: "Watch them for a while before I warm up", scores: { cat: 2, bear: 1 } },
        { text: "Adopt them immediately and show them around", scores: { dog: 2, dolphin: 1 } },
        { text: "Ask one good question and actually listen", scores: { wolf: 2, owl: 1 } },
        { text: "Make a joke to see if they laugh", scores: { fox: 2, deer: 1 } },
      ],
    },
    {
      text: "When you're stressed, you...",
      isValue: true,
      options: [
        { text: "Go quiet and need a day alone", scores: { cat: 2, wolf: 1 } },
        { text: "Text the person who makes me feel safe", scores: { dog: 2, deer: 1 } },
        { text: "Stay up late researching the problem", scores: { owl: 2, bear: 1 } },
        { text: "Distract myself with people and plans", scores: { dolphin: 2, fox: 1 } },
      ],
    },
    {
      text: "How do you show someone you care?",
      options: [
        { text: "I remember the small thing you mentioned once", scores: { owl: 2, cat: 1 } },
        { text: "I plan something fun just for us", scores: { dolphin: 2, dog: 1 } },
        { text: "I show up and fix the practical stuff", scores: { bear: 2, wolf: 1 } },
        { text: "I check in gently, no pressure", scores: { deer: 2, fox: 1 } },
      ],
    },
    {
      text: "Your ideal Friday night is...",
      options: [
        { text: "Home, snacks, one show, asleep by ten", scores: { cat: 2, bear: 1 } },
        { text: "Out with my favorite people until late", scores: { dog: 2, wolf: 1 } },
        { text: "A deep conversation at a weird hour", scores: { owl: 2, fox: 1 } },
        { text: "Something new, somewhere I've never been", scores: { dolphin: 2, deer: 1 } },
      ],
    },
    {
      text: "Your hidden talent is...",
      options: [
        { text: "Staying calm when everyone else panics", scores: { wolf: 2, dog: 1 } },
        { text: "Reading a room in five seconds", scores: { fox: 2, dolphin: 1 } },
        { text: "Protecting my peace like a full-time job", scores: { bear: 2, cat: 1 } },
        { text: "Noticing the tiny shift in someone's mood", scores: { deer: 2, owl: 1 } },
      ],
    },
    {
      text: "What do people misunderstand about you?",
      isValue: true,
      options: [
        { text: "They think I'm cold — I'm just selective", scores: { wolf: 2, cat: 1 } },
        { text: "They think I'm all jokes — I'm paying attention", scores: { fox: 2, dog: 1 } },
        { text: "They think I'm lazy — I'm conserving energy", scores: { bear: 2, owl: 1 } },
        { text: "They think I'm fragile — I'm just careful", scores: { deer: 2, dolphin: 1 } },
      ],
    },
  ],
  faq: [
    {
      question: "Is this animal personality test accurate?",
      answer:
        "It is a fun, symbolic quiz — not real animal science and not a psychological assessment. The animals are playful archetypes, so enjoy your result as a mirror rather than a verdict.",
    },
    {
      question: "How many questions is this test?",
      answer:
        "Twelve multiple-choice questions, and it takes about two minutes. There are no right or wrong answers — pick whatever feels most like you on a normal day.",
    },
    {
      question: "How is my animal chosen?",
      answer:
        "Every answer adds 2 points to your strongest animal match and 1 point to a secondary one. A few value questions help break ties, and the animal with the highest total becomes your result.",
    },
    {
      question: "What does The Wolf mean?",
      answer:
        "The Wolf is the loyal, private type: a small circle, deep trust and a calm intensity when it matters. It doesn't mean you're aggressive — it means you take your people seriously.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Yes — you can retake it any time, download your result card in four themes, copy your result text, or share it to X and Pinterest.",
    },
  ],
  related: ["seven-sins-test", "mental-age-test", "introvert-vs-extrovert-test"],
};
