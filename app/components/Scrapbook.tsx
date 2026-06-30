"use client";

import { useState } from "react";

type ScrapbookProps = {
  onNext: () => void;
};

const memories = [
  {
    image: "/images/wisuda.jpeg",
    title: "Graduation Day 🎓",
    caption: "The beginning of one of our beautiful chapters.",
  },
  {
    image: "/images/beach.jpeg",
    title: "Our First Beach Trip 🌊",
    caption: "Our first beach trip together. One of my happiest memories.",
  },
  {
    image: "/images/vc.jpeg",
    title: "Late Night Calls 📱",
    caption: "Even distance couldn't stop us from smiling together.",
  },
  {
    image: "/images/trip.jpeg",
    title: "Our Adventure ✈️",
    caption: "Every adventure feels better when I'm with you.",
  },
  {
    image: "/images/lamaran.jpeg",
    title: "The Proposal 💍",
    caption: "The day you asked me to spend forever with you.",
  },
  {
    image: "/images/prewed.jpeg",
    title: "Our Forever 🤍",
    caption: "Just the beginning of our forever.",
  },
];

export default function Scrapbook({ onNext }: ScrapbookProps) {
  const [current, setCurrent] = useState(0);

  const memory = memories[current];

  return (
    <main className="scrapbook">
      <div className="book">

        <h1
          style={{
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          📖 Our Memories
        </h1>

        <div className="photo">
          <img
            src={memory.image}
            alt={memory.title}
            style={{
              width: "100%",
              borderRadius: "15px",
            }}
          />
        </div>

        <h2
          style={{
            textAlign: "center",
            marginTop: "20px",
          }}
        >
          {memory.title}
        </h2>

        <p
          className="caption"
          style={{
            textAlign: "center",
            marginTop: "10px",
          }}
        >
          {memory.caption}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "30px",
          }}
        >
          <button
            className="scrap-btn"
            disabled={current === 0}
            onClick={() => setCurrent(current - 1)}
          >
            ⬅ Previous
          </button>

          <span>
            {current + 1} / {memories.length}
          </span>

          <button
            className="scrap-btn"
            onClick={() => {
              if (current === memories.length - 1) {
                onNext();
              } else {
                setCurrent(current + 1);
              }
            }}
          >
            {current === memories.length - 1
              ? "Lanjut ke Quiz ❤️"
              : "Next ➜"}
          </button>
        </div>

      </div>
    </main>
  );
}