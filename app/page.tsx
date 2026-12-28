"use client";

import Link from "next/link";
import { useState } from "react";

const lessons = [
  {
    subject: "maths",
    color: "#ffda6e",
    name: "AI Helper",
    topic: "Derivatives and integrals",
    you: "Why is a derivative a slope?",
    tutor: "Zoom in on a curve until it looks straight. The derivative is how steep that line is.",
  },
  {
    subject: "economics",
    color: "#c8ffdf",
    name: "Stocks Assistant",
    topic: "Understand the stock market",
    you: "What do I own if I buy a share?",
    tutor: "A small slice of the company, including a claim on what it may earn later.",
  },
  {
    subject: "coding",
    color: "#e5d0ff",
    name: "Code Coach",
    topic: "How loops work",
    you: "When would I use a while loop?",
    tutor: "When you don’t know how many rounds you need, only when to stop.",
  },
];

const steps = [
  ["Build a companion", "Pick a name, subject, voice and personality."],
  ["Talk it through", "Ask out loud, interrupt, and ask again until it clicks."],
  ["Come back to it", "Bookmark companions and see your recent sessions in My Journey."],
];

export default function LandingPage() {
  const [active, setActive] = useState(0);
  const lesson = lessons[active];

  return (
    <main className="w-full">
      <section className="grid gap-10 py-10 lg:grid-cols-2 lg:items-center">
        <div>
          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            Learn it by talking it through.
          </h1>
          <p className="mt-5 max-w-md text-lg">
            Converso gives you a voice tutor for the topic you’re stuck on. Ask your
            question out loud and get an answer back.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link href="/companions/new" className="rounded-xl bg-black px-6 py-3 font-semibold text-white">
              Build a companion
            </Link>
            <Link href="/companions" className="underline underline-offset-4">
              Browse companions
            </Link>
          </div>
        </div>

        <div
          className="rounded-3xl border border-black p-6 transition-colors motion-reduce:transition-none"
          style={{ backgroundColor: lesson.color }}
        >
          <div className="flex flex-wrap gap-2">
            {lessons.map((l, i) => (
              <button
                key={l.subject}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={`cursor-pointer rounded-full border border-black px-4 py-1 capitalize ${
                  i === active ? "bg-black text-white" : "bg-white text-black"
                }`}
              >
                {l.subject}
              </button>
            ))}
          </div>
          <h2 className="mt-6 text-2xl font-bold text-black">{lesson.name}</h2>
          <p className="text-black">{lesson.topic}</p>
          <div className="mt-6 flex min-h-52 flex-col gap-3 text-black" aria-live="polite">
            <p className="max-w-[80%] self-end rounded-2xl rounded-br-none bg-black px-4 py-3 text-white">
              {lesson.you}
            </p>
            <p className="max-w-[85%] self-start rounded-2xl rounded-bl-none bg-white px-4 py-3">
              {lesson.tutor}
            </p>
          </div>
          <p className="mt-4 text-sm text-black">Example conversation</p>
        </div>
      </section>

      <section className="grid gap-8 border-t-2 border-black py-10 md:grid-cols-3">
        {steps.map(([title, body]) => (
          <div key={title}>
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-2">{body}</p>
          </div>
        ))}
      </section>

      <section className="mb-10 flex flex-col items-start gap-5 rounded-3xl bg-black p-8 text-white sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold">What do you want to understand today?</h2>
        <Link href="/sign-in" className="shrink-0 rounded-xl bg-white px-6 py-3 font-semibold text-black">
          Sign in to start
        </Link>
      </section>
    </main>
  );
}