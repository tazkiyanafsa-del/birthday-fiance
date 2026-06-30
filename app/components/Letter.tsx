"use client";

import { useState } from "react";

type LetterProps = {
  onNext: () => void;
};

const pages = [
  {
    title: "💌 Untukmu",
    text: `Hai Byybuu sayang. 🤍

Selamat ulang tahun yaa.

Terima kasih karena sudah hadir di hidupku dan menjadi rumah yang selalu membuatku merasa tenang.

Terima kasih sudah menjadi laki-laki yang selalu berusaha, selalu sabar, dan selalu membuatku merasa dicintai.`,
  },

  {
    title: "🤍",
    text: `Kalau dipikir-pikir...

Perjalanan kita sampai di titik ini tidak selalu mudah.

Ada banyak cerita, tawa, tangis, jarak, dan proses yang kita lewati bersama.

Tapi justru dari semua itu, aku semakin yakin kalau aku memilih orang yang tepat untuk menghabiskan sisa hidupku.`,
  },

  {
    title: "🌸",
    text: `Terima kasih karena sudah memilihku menjadi teman hidupmu.

Terima kasih sudah melamarku.

Terima kasih sudah memperjuangkanku.

Dan terima kasih karena tetap menggenggam tanganku sampai hari ini.`,
  },

  {
    title: "🌙",
    text: `Semoga di usia yang baru ini...

Semua doa dan harapanmu satu per satu bisa terwujud.

Semoga kamu selalu diberi kesehatan.

Selalu bahagia.

Dan selalu dipermudah dalam setiap langkahmu.`,
  },

  {
    title: "❤️",
    text: `Aku juga berdoa semoga nanti saat kita menjadi suami istri...

Kita selalu bisa saling mendengarkan.

Saling menguatkan.

Saling memaafkan.

Dan saling memilih setiap hari.`,
  },

  {
    title: "🤍",
    text: `Maaf kalau selama ini aku masih sering merepotkan.

Masih keras kepala.

Masih sering membuatmu kesal.

Terima kasih karena selalu sabar menghadapi semua versi diriku.

Aku berharap hadiah kecil ini bisa menjadi salah satu kenangan yang selalu kamu ingat.`,
  },

  {
    title: "🌙",
    text: `Love you
to the moon
and back.

🤍

Dengan penuh cinta,

Calon Istrimu ❤️`,
  },
];

export default function Letter({ onNext }: LetterProps) {
  const [page, setPage] = useState(0);
  const [flip, setFlip] = useState(false);

  const nextPage = () => {
    if (page === pages.length - 1) {
      onNext();
      return;
    }

    setFlip(true);

    setTimeout(() => {
      setPage((prev) => prev + 1);
      setFlip(false);
    }, 500);
  };

  const prevPage = () => {
    if (page === 0) return;

    setFlip(true);

    setTimeout(() => {
      setPage((prev) => prev - 1);
      setFlip(false);
    }, 500);
  };

  const current = pages[page];
    return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#d8c3a5 0%, #c9b29b 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "700px",
          maxWidth: "95%",
          perspective: "2000px",
        }}
      >
        {/* Shadow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "20px",
            background: "rgba(0,0,0,.08)",
            transform: "translate(10px,10px)",
          }}
        />

        {/* Diary */}
        <div
          style={{
            position: "relative",
            background: "#fffdf6",
            borderRadius: "20px",
            minHeight: "760px",
            padding: "70px 60px",
            overflow: "hidden",
            boxShadow: "0 25px 60px rgba(0,0,0,.18)",
            transformStyle: "preserve-3d",
            transform: flip
              ? "rotateY(-90deg)"
              : "rotateY(0deg)",
            transition: "transform .5s ease",
          }}
        >
          {/* Binder */}
          <div
            style={{
              position: "absolute",
              left: "18px",
              top: 0,
              bottom: 0,
              width: "26px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-evenly",
              alignItems: "center",
            }}
          >
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "#b7b7b7",
                  boxShadow: "inset 0 2px 3px rgba(0,0,0,.3)",
                }}
              />
            ))}
          </div>

          {/* Paper clip */}
          <div
            style={{
              position: "absolute",
              right: "30px",
              top: "-10px",
              fontSize: "42px",
              transform: "rotate(15deg)",
            }}
          >
            📎
          </div>

          {/* Washi tape */}
          <div
            style={{
              position: "absolute",
              top: "28px",
              left: "70px",
              width: "90px",
              height: "18px",
              background: "#f7d9df",
              opacity: .8,
              transform: "rotate(-6deg)",
              borderRadius: "3px",
            }}
          />

          {/* Notebook lines */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "repeating-linear-gradient(to bottom, transparent 0px, transparent 33px, rgba(120,120,120,.08) 34px)",
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "relative",
              zIndex: 2,
            }}
          >
            <h1
              style={{
                textAlign: "center",
                color: "#6d4c41",
                fontSize: "38px",
                marginBottom: "45px",
              }}
            >
              {current.title}
            </h1>

            <div
              style={{
                whiteSpace: "pre-line",
                lineHeight: "2.2",
                fontSize: "20px",
                color: "#4e4e4e",
                minHeight: "420px",
              }}
            >
              {current.text}
            </div>

            <div
              style={{
                textAlign: "right",
                marginTop: "30px",
                color: "#999",
              }}
            >
              {page + 1} / {pages.length}
            </div>
          </div>
                    <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "45px",
            }}
          >
            <button
              onClick={prevPage}
              disabled={page === 0}
              style={{
                padding: "12px 24px",
                border: "none",
                borderRadius: "12px",
                background: page === 0 ? "#d8d8d8" : "#8d6e63",
                color: "#fff",
                cursor: page === 0 ? "not-allowed" : "pointer",
                transition: ".3s",
                fontSize: "15px",
              }}
            >
              ← Sebelumnya
            </button>

            {page === pages.length - 1 ? (
              <button
                onClick={onNext}
                style={{
                  padding: "12px 28px",
                  border: "none",
                  borderRadius: "12px",
                  background: "#d48ca4",
                  color: "#fff",
                  cursor: "pointer",
                  transition: ".3s",
                  fontSize: "15px",
                }}
              >
                Tutup Diary 🤍
              </button>
            ) : (
              <button
                onClick={nextPage}
                style={{
                  padding: "12px 28px",
                  border: "none",
                  borderRadius: "12px",
                  background: "#8d6e63",
                  color: "#fff",
                  cursor: "pointer",
                  transition: ".3s",
                  fontSize: "15px",
                }}
              >
                Selanjutnya →
              </button>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div
          style={{
            position: "absolute",
            right: "-12px",
            top: "120px",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              width: "18px",
              height: "55px",
              borderRadius: "0 8px 8px 0",
              background: "#f6b7c5",
            }}
          />
          <div
            style={{
              width: "18px",
              height: "55px",
              borderRadius: "0 8px 8px 0",
              background: "#d8c9f1",
            }}
          />
          <div
            style={{
              width: "18px",
              height: "55px",
              borderRadius: "0 8px 8px 0",
              background: "#bfe3cf",
            }}
          />
        </div>
      </div>
    </main>
  );
}