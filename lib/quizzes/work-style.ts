import type { QuizConfig } from "../types";

export const workStyleQuiz: QuizConfig = {
  slug: "work-style-test",
  name: "Work Style Test",
  badge: "Work & Learning",
  category: "Work & Learning",
  h1: "What's Your Work Style?",
  tagline: "12 questions to see how you work best — and what quietly slows you down.",
  cardHook: "Open tabs or one clean desk? Let's find your work mode.",
  symbol: "💼",
  gradient: ["#818CF8", "#3730A3"],
  metaTitle: "Work Style Test: What's Your Work Style?",
  metaDescription:
    "Take this free 12-question work style test to find out if you're a deep focuser, a planner or a people person. Quick, fun and very shareable.",
  characters: [
    {
      id: "deep-focuser",
      name: "The Deep Focuser",
      title: "one task, total silence",
      keywords: ["focused", "intense", "productive"],
      description:
        "You do your best work in long, uninterrupted stretches — the kind where the world disappears and the task gets smaller. Small talk, status updates and surprise calls are the enemy of your best ideas. Give you a clear goal and a quiet block of time and you'll come back with something real.",
      quote: "give me two hours and no pings.",
      symbol: "🧘",
      gradient: ["#818CF8", "#4338CA"],
      buddy: "independent",
    },
    {
      id: "collaborator",
      name: "The Collaborator",
      title: "better together",
      keywords: ["team-driven", "warm", "generous"],
      description:
        "You think out loud, build on other people's half-ideas and genuinely believe the best work happens in a room with good energy. You're the one who pulls the quiet person in and makes the plan feel shared. Solo work is fine — it's just never quite as fun.",
      quote: "let's jam on it.",
      symbol: "🫂",
      gradient: ["#2DD4BF", "#115E59"],
      buddy: "people-person",
    },
    {
      id: "planner",
      name: "The Planner",
      title: "list first, panic never",
      keywords: ["organised", "prepared", "reliable"],
      description:
        "You feel calmer with a plan, a deadline and a colour-coded calendar. Chaos doesn't scare you as long as you can map it, and you're the person who quietly knows what happens next. People rely on you more than they admit, because you make complicated things look easy.",
      quote: "it's in the spreadsheet.",
      symbol: "🗂️",
      gradient: ["#38BDF8", "#1E40AF"],
      buddy: "perfectionist",
    },
    {
      id: "improviser",
      name: "The Improviser",
      title: "deadline is my love language",
      keywords: ["spontaneous", "adaptable", "quick"],
      description:
        "You do your best work when the clock is loud and the plan is loose. Too much preparation makes you restless, but give you a real problem and no time to overthink and you're brilliant. You'd rather start ugly than wait for perfect.",
      quote: "i'll figure it out when i get there.",
      symbol: "🎲",
      gradient: ["#FB923C", "#9A3412"],
      buddy: "multitasker",
    },
    {
      id: "perfectionist",
      name: "The Perfectionist",
      title: "almost done, forever",
      keywords: ["precise", "thorough", "high-standard"],
      description:
        "You care about the details other people skip, and it shows in the work. 'Good enough' has never really been in your vocabulary, which is both your superpower and your slowest habit. When you finally ship, it's genuinely excellent.",
      quote: "one more pass.",
      symbol: "💎",
      gradient: ["#F472B6", "#9D174D"],
      buddy: "planner",
    },
    {
      id: "multitasker",
      name: "The Multitasker",
      title: "five tabs, all open",
      keywords: ["energetic", "flexible", "fast"],
      description:
        "You thrive with a lot in the air — messages, tabs, ideas, three conversations at once. Boredom is worse for you than pressure, and you can switch lanes without losing the plot. You get a surprising amount done, just never in a straight line.",
      quote: "i can do both. watch me.",
      symbol: "🌀",
      gradient: ["#FACC15", "#A16207"],
      buddy: "improviser",
    },
    {
      id: "independent",
      name: "The Independent",
      title: "trust me with the whole thing",
      keywords: ["self-sufficient", "decisive", "private"],
      description:
        "You'd rather own a project end to end than explain every step along the way. You trust your own judgement and you don't need a meeting to feel confident about a call. Give you the brief and some space, and you'll surprise everyone — including yourself.",
      quote: "send me the brief and leave me be.",
      symbol: "🧱",
      gradient: ["#94A3B8", "#1E293B"],
      buddy: "deep-focuser",
    },
    {
      id: "people-person",
      name: "The People Person",
      title: "work is a social sport",
      keywords: ["social", "persuasive", "connected"],
      description:
        "You get energy from the room, the chat, the quick coffee that turns into the best idea of the week. You're good at reading people and even better at getting them on board. Work without people would be efficient, probably — and deeply boring.",
      quote: "who's up for a coffee chat?",
      symbol: "☕",
      gradient: ["#FCA5A5", "#9F1239"],
      buddy: "collaborator",
    },
  ],
  questions: [
    {
      text: "It's Monday morning. How do you start the week?",
      isValue: true,
      options: [
        { text: "Close the tabs, block the calendar, one task only", scores: { "deep-focuser": 2, independent: 1 } },
        { text: "Check in with the team and sync up first", scores: { collaborator: 2, "people-person": 1 } },
        { text: "Open the plan, set priorities, colour the calendar", scores: { planner: 2, perfectionist: 1 } },
        { text: "See what's on fire and roll with it", scores: { improviser: 2, multitasker: 1 } },
      ],
    },
    {
      text: "A deadline moves up by two days. Your reaction?",
      options: [
        { text: "Rework the timeline and cut what can wait", scores: { planner: 2, perfectionist: 1 } },
        { text: "Honestly? I work better now", scores: { improviser: 2, multitasker: 1 } },
        { text: "Panic about what won't be polished in time", scores: { perfectionist: 2, planner: 1 } },
        { text: "Split it into pieces and run them all in parallel", scores: { multitasker: 2, improviser: 1 } },
      ],
    },
    {
      text: "Your ideal workday contains...",
      options: [
        { text: "Enough time to do it properly, once", scores: { perfectionist: 2, planner: 1 } },
        { text: "Twelve things and a bit of chaos", scores: { multitasker: 2, improviser: 1 } },
        { text: "One long stretch where nobody needs me", scores: { independent: 2, "deep-focuser": 1 } },
        { text: "Meetings, coffee, talking, momentum", scores: { "people-person": 2, collaborator: 1 } },
      ],
    },
    {
      text: "How do you like to be managed?",
      options: [
        { text: "Give me the goal and then leave me alone", scores: { independent: 2, "deep-focuser": 1 } },
        { text: "Check in with me, talk it through, be human", scores: { "people-person": 2, collaborator: 1 } },
        { text: "Protect my focus and don't ping me mid-flow", scores: { "deep-focuser": 2, independent: 1 } },
        { text: "Include me early and let me build with people", scores: { collaborator: 2, "people-person": 1 } },
      ],
    },
    {
      text: "What makes you feel most productive?",
      isValue: true,
      options: [
        { text: "A clear desk and four hours with no interruptions", scores: { "deep-focuser": 2, independent: 1 } },
        { text: "A room full of good ideas bouncing around", scores: { collaborator: 2, "people-person": 1 } },
        { text: "A tidy plan and things going to schedule", scores: { planner: 2, perfectionist: 1 } },
        { text: "A tight deadline and no time to overthink", scores: { improviser: 2, multitasker: 1 } },
      ],
    },
    {
      text: "A project is vague and half-defined. You...",
      options: [
        { text: "Write the brief myself and fill the gaps", scores: { planner: 2, perfectionist: 1 } },
        { text: "Start somewhere and refine as I go", scores: { improviser: 2, multitasker: 1 } },
        { text: "Ask every question until it's airtight", scores: { perfectionist: 2, planner: 1 } },
        { text: "Start three angles and see what lands", scores: { multitasker: 2, improviser: 1 } },
      ],
    },
    {
      text: "In a meeting, you're the one who...",
      options: [
        { text: "Catches the detail everyone else missed", scores: { perfectionist: 2, planner: 1 } },
        { text: "Takes notes, answers Slack and still has opinions", scores: { multitasker: 2, improviser: 1 } },
        { text: "Says the thing nobody wanted to say", scores: { independent: 2, "deep-focuser": 1 } },
        { text: "Reads the room and keeps everyone talking", scores: { "people-person": 2, collaborator: 1 } },
      ],
    },
    {
      text: "What drains you the fastest at work?",
      isValue: true,
      options: [
        { text: "Constant check-ins and shared ownership", scores: { independent: 2, "deep-focuser": 1 } },
        { text: "Working alone for too long", scores: { "people-person": 2, collaborator: 1 } },
        { text: "A day of meetings with no deep work", scores: { "deep-focuser": 2, independent: 1 } },
        { text: "Being stuck on something with no one to think with", scores: { collaborator: 2, "people-person": 1 } },
      ],
    },
    {
      text: "How do you handle a task you've never done before?",
      options: [
        { text: "Block time, go deep, figure it out quietly", scores: { "deep-focuser": 2, independent: 1 } },
        { text: "Find someone who's done it and ask", scores: { collaborator: 2, "people-person": 1 } },
        { text: "Research it, map it out, then start", scores: { planner: 2, perfectionist: 1 } },
        { text: "Just start and learn on the way", scores: { improviser: 2, multitasker: 1 } },
      ],
    },
    {
      text: "Which work setup sounds best?",
      options: [
        { text: "A tidy desk, a visible plan, everything labelled", scores: { planner: 2, perfectionist: 1 } },
        { text: "A chaotic desk, five ideas, moving fast", scores: { improviser: 2, multitasker: 1 } },
        { text: "A quiet corner and no deadline pressure", scores: { perfectionist: 2, planner: 1 } },
        { text: "Two screens, three chats, good music", scores: { multitasker: 2, improviser: 1 } },
      ],
    },
    {
      text: "A teammate's work isn't up to standard. You...",
      options: [
        { text: "Redo the part that's off, quietly, myself", scores: { perfectionist: 2, planner: 1 } },
        { text: "Jump in, fix what I can, keep moving", scores: { multitasker: 2, improviser: 1 } },
        { text: "Give honest feedback and let them own it", scores: { independent: 2, "deep-focuser": 1 } },
        { text: "Talk to them kindly and find out why", scores: { "people-person": 2, collaborator: 1 } },
      ],
    },
    {
      text: "What does a good workday feel like?",
      isValue: true,
      options: [
        { text: "I owned it, start to finish", scores: { independent: 2, "deep-focuser": 1 } },
        { text: "I connected with people and moved things forward", scores: { "people-person": 2, collaborator: 1 } },
        { text: "I went deep and made something real", scores: { "deep-focuser": 2, independent: 1 } },
        { text: "We built something better than any of us could alone", scores: { collaborator: 2, "people-person": 1 } },
      ],
    },
  ],
  faq: [
    {
      question: "Is this work style test scientifically accurate?",
      answer:
        "It's a light-hearted reflection tool, not a scientific assessment or an HR evaluation. There's no right or wrong way to work — think of your result as a useful mirror, not a verdict on your career.",
    },
    {
      question: "How many questions is it, and how long does it take?",
      answer:
        "Twelve multiple-choice questions, about two minutes. Answer for how you actually work on a normal week, not your most organised fantasy self.",
    },
    {
      question: "How is my work style scored?",
      answer:
        "Each option adds points to one or two styles, with your strongest match worth double. The style with the most points wins, and a few value questions break any ties before your match percentage is shown.",
    },
    {
      question: "What does 'The Deep Focuser' actually mean?",
      answer:
        "Each result is a working vibe, not a job title. The Deep Focuser thrives in long, quiet blocks of concentration; other results lean on people, plans, speed or precision. Most people recognise a bit of themselves in two or three.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Yes — retake it any time, download your result card in four themes, copy your result text, or share it to X and Pinterest. It's a fun one to send around the team chat.",
    },
  ],
  related: ["leadership-style-test", "learning-style-test", "decision-making-style-test"],
};
