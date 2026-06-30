"use client";

type GiftProps = {
  onOpen: () => void;
};

export default function Gift({ onOpen }: GiftProps) {
  return (
    <main className="fade">
      <div className="card" style={{ textAlign: "center" }}>
        <h1 className="title">🎁</h1>

        <p className="subtitle">
          I prepared a little surprise just for you.
        </p>

        <button
          className="button float"
          onClick={onOpen}
        >
          Open the Gift
        </button>
      </div>
    </main>
  );
}