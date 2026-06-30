"use client";

import Confetti from "react-confetti";
import { useEffect, useState } from "react";

type EndingProps = {
  onRestart?: () => void;
};

export default function Ending({ onRestart }: EndingProps) {
  const [showConfetti, setShowConfetti] = useState(true);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const confettiTimer = setTimeout(() => {
      setShowConfetti(false);
    }, 5000);

    const buttonTimer = setTimeout(() => {
      setShowButton(true);
    }, 2000);

    return () => {
      clearTimeout(confettiTimer);
      clearTimeout(buttonTimer);
    };
  }, []);

  return (
    <>
      {showConfetti && (
        <Confetti
          recycle={false}
          numberOfPieces={250}
        />
      )}

      <main className="fade ending-page">
        <div className="ending-card">

          <h1>🎉 Happy Birthday 🎉</h1>

          <h2>My Future Husband 🤍</h2>

          <p>
            Terima kasih sudah membuka hadiah kecil ini.
          </p>

          <p>
            Semoga hadiah sederhana ini bisa menjadi salah satu
            kenangan yang selalu kamu ingat.
          </p>

          <p>
            Terima kasih karena sudah hadir di hidupku,
            mencintaiku, dan memilihku menjadi teman hidupmu.
          </p>

          <p>
            Semoga semua doa baikmu segera dikabulkan,
            selalu diberikan kesehatan,
            kebahagiaan,
            dan kelancaran dalam setiap langkahmu.
          </p>

          <h3
            style={{
              marginTop: "35px",
              lineHeight: "1.8",
            }}
          >
            Love you to the moon and back. 🌙🤍
          </h3>

          <p
            style={{
              marginTop: "40px",
              fontStyle: "italic",
            }}
          >
            Dengan penuh cinta,
            <br />
            <strong>Calon Istrimu ❤️</strong>
          </p>

          {showButton && onRestart && (
            <button
              className="button"
              style={{
                marginTop: "40px",
                animation: "fadeIn .8s ease",
              }}
              onClick={onRestart}
            >
              🤍 Lihat Lagi
            </button>
          )}

        </div>
      </main>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}