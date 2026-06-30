"use client";

type CoverProps = {
  onOpen: () => void;
};

export default function Cover({ onOpen }: CoverProps) {
  return (
    <main className="fade">
      <div className="card">
        <div style={{ textAlign: "center" }}>
          <p
            className="hand"
            style={{
              color: "#d6d6d6",
              marginBottom: "10px",
            }}
          >
            Happy Birthday
          </p>

          <h1 className="title">
            My Future Husband. 🤍
          </h1>

          <p
            className="subtitle"
            style={{
              maxWidth: "600px",
              margin: "30px auto",
            }}
          >
            Thank you for being
            <br />
            my safe place,
            <br />
            my favorite person,
            <br />
            and my greatest blessing.
            <br />
            <br />
            This little gift
            <br />
            was made with love,
            <br />
            just for you.
          </p>

          <button
            className="button float"
            onClick={onOpen}
          >
            🎁 Open My Gift
          </button>
        </div>
      </div>
    </main>
  );
}