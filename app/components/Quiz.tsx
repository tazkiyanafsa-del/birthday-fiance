"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

type QuizProps = {
  onNext: () => void;
};

type Question = {
  question: string;
  options?: string[];
  answer?: number[];
  multiple?: boolean;
  essay?: boolean;
  correctMessage?: string;
  wrongMessage?: string;
};

const questions: Question[] = [
  {
    question: "Apa warna favoritku?",
    options: ["Merah", "Cream", "Abu", "Ungu"],
    answer: [3],
    correctMessage:
      "🥳 Nah gitu dong! Berarti masih merhatiin calon istri. 🤍",
    wrongMessage:
      "🤣 Yahh salah. Padahal aku sering pakai warna ungu loh.",
  },
  {
    question: "Apa brand susu favoritku?",
    options: [
      "Frisian Flag",
      "Ultra Milk",
      "Greenfields",
      "Cimory",
    ],
    answer: [1],
    correctMessage:
      "🥛 Betul! Masih hafal juga ternyata.",
    wrongMessage:
      "😂 Salah. Ultra Milk itu yang paling sering aku beli.",
  },
  {
    question: "Wisata mana yang aku lebih suka?",
    options: [
      "Pantai",
      "Gunung",
      "Mall",
      "Umbul",
    ],
    answer: [1, 3],
    multiple: true,
    correctMessage:
      "🏔️ Yeayy! Gunung sama Umbul memang favoritku.",
    wrongMessage:
      "😝 Belum tepat. Jawabannya Gunung dan Umbul yaa.",
  },
  {
    question: "Dimana first date kita?",
    options: [
      "Bebek Pak Ndut",
      "Soto Mbok Yus",
      "Es Buah Blenger",
      "Sate Mas Di",
    ],
    answer: [2],
    correctMessage:
      "🥹 Iyaaa... kamu masih inget first date kita.",
    wrongMessage:
      "🤣 Masa first date aja lupa. Jawabannya Es Buah Blenger.",
  },
  {
    question: "Kapan kita lamaran?",
    options: [
      "26 September",
      "26 Oktober",
      "26 November",
      "26 Desember",
    ],
    answer: [1],
    correctMessage: "💍 Betul sekali.",
    wrongMessage:
      "😆 Salah. Lamaran kita tanggal 26 Oktober.",
  },
  {
    question: "Kapan kita nikah?",
    options: [
      "2 Agustus 2026",
      "2 September 2026",
      "2 Agustus 2027",
      "20 Agustus 2026",
    ],
    answer: [0],
    correctMessage:
      "🤍 Sip! Jangan sampai lupa ya.",
    wrongMessage:
      "🚨 Bahaya! Masa tanggal nikah kita aja lupa? 🤣",
  },
  {
    question:
      "Apa yang membuatmu yakin menikah denganku?",
    essay: true,
  },
  {
    question:
      "Apa harapanmu untuk hubungan kita setelah menikah?",
    essay: true,
  },
  {
    question:
      "Kalau ada masalah keluarga, kamu akan menyelesaikannya sendiri atau mengajak istri berdiskusi?",
    essay: true,
  },
  {
    question:
      "Apa yang akan kamu lakukan ketika aku melakukan kesalahan?",
    essay: true,
  },
];

export default function Quiz({
  onNext,
}: QuizProps) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [essay, setEssay] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [sending, setSending] = useState(false);
  const [answers, setAnswers] = useState<string[]>(
  Array(questions.length).fill("")
);

  const question = questions[current];
  const saveAnswer = (value: string) => {
  const copy = [...answers];
  copy[current] = value;
  setAnswers(copy);
};

  const progress =
    ((current + 1) / questions.length) * 100;
  function submitAnswer() {
    if (question.essay) {
  if (essay.trim() === "") {
    alert("Jawab dulu yaa 🤍");
    return;
  }

  saveAnswer(essay);

  if (current === questions.length - 1) {
    setShowResult(true);
  } else {
    setEssay("");
    setCurrent(current + 1);
  }

  return;
    }
    saveAnswer(
  selected
    .map((i) => question.options?.[i] || "")
    .join(", ")
);
    const correct =
      JSON.stringify([...selected].sort()) ===
      JSON.stringify([...(question.answer || [])].sort());

    if (correct) {
      setScore((prev) => prev + 1);
      alert(question.correctMessage);
    } else {
      alert(question.wrongMessage);
    }

    setSelected([]);

    if (current === questions.length - 1) {
      setTimeout(() => {
        setShowResult(true);
      }, 300);
    } else {
      setCurrent(current + 1);
    }
  }

  if (showResult) {
    return (
      <main className="fade">
        <div className="card">

          <h1>🎉 Quiz Selesai</h1>

          <h2 style={{ marginTop: 20 }}>
            Skor Kamu
          </h2>

          <h1
            style={{
              fontSize: 70,
              margin: "25px 0",
            }}
          >
            {score} / 6
          </h1>

          {score === 6 && (
            <p className="subtitle">
              🎉 PERFECT!!
              <br /><br />
              Ternyata kamu masih hafal semua
              tentang calon istrimu.
              <br /><br />
              Berarti selama ini aku
              masih diperhatikan. 🥹🤍
            </p>
          )}

          {score === 5 && (
            <p className="subtitle">
              Yeayy!!
              <br /><br />
              Dikit lagi sempurna.
              <br />
              Tapi masih boleh lah. ❤️
            </p>
          )}

          {score >= 3 && score <= 4 && (
            <p className="subtitle">
              Lumayan yaa...
              <br /><br />
              Masih ada PR buat
              lebih kenal calon istri. 🤍
            </p>
          )}

          {score <= 2 && (
            <p className="subtitle">
              🤣🤣🤣
              <br /><br />
              Calon istri sendiri
              kok banyak lupanya sih.
              <br /><br />
              Tapi gapapa...
              aku tetap sayang kok. ❤️
            </p>
          )}

          <button
  className="button"
  style={{ marginTop: 35 }}
  disabled={sending}
  onClick={async () => {
    setSending(true);

    try {

      await emailjs.send(
        "service_t8b4w02",
        "template_0lu7r18",
        {
  name: "Calon Suami ❤️",
  score: `${score}/6`,
  q1: answers[0],
  q2: answers[1],
  q3: answers[2],
  q4: answers[3],
  q5: answers[4],
  q6: answers[5],
  q7: answers[6],
  q8: answers[7],
  q9: answers[8],
  q10: answers[9],
},
        "Axv9wtZjdyhZR-YvF"
      );

      onNext();
    } catch (err) {
      console.error(err);
      alert("Email gagal dikirim 😢");
    } finally {
      setSending(false);
    }
  }}
>
  {sending ? "📧 Mengirim..." : "💌 Baca Surat →"}
</button>

        </div>
      </main>
    );
  }

  return (
    <main className="fade">
      <div className="card">

        <h2>
          Pertanyaan {current + 1} / {questions.length}
        </h2>

        <div
          style={{
            width: "100%",
            height: 10,
            background: "#ddd",
            borderRadius: 20,
            overflow: "hidden",
            margin: "20px 0",
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              background: "#6c63ff",
            }}
          />
        </div>

        <h2
          style={{
            marginBottom: 30,
          }}
        >
          {question.question}
        </h2>
            {question.essay ? (
          <textarea
            value={essay}
            onChange={(e) => setEssay(e.target.value)}
            placeholder="Tulis jawabanmu di sini..."
            rows={6}
            style={{
              width: "100%",
              padding: "15px",
              borderRadius: "15px",
              border: "1px solid #ddd",
              fontSize: "16px",
              resize: "none",
              outline: "none",
              marginBottom: "25px",
            }}
          />
        ) : (
          <div
            style={{
              display: "grid",
              gap: "15px",
            }}
          >
            {question.options?.map((option, index) => {
              const active = selected.includes(index);

              return (
                <button
                  key={index}
                  onClick={() => {
                    if (question.multiple) {
                      if (active) {
                        setSelected(
                          selected.filter((i) => i !== index)
                        );
                      } else {
                        setSelected([...selected, index]);
                      }
                    } else {
                      setSelected([index]);
                    }
                  }}
                  style={{
                    padding: "15px",
                    borderRadius: "15px",
                    border: active
                      ? "2px solid #6c63ff"
                      : "1px solid #ddd",
                    background: active
                      ? "#f3f2ff"
                      : "#fff",
                    cursor: "pointer",
                    fontSize: "16px",
                    transition: ".3s",
                  }}
                >
                  {String.fromCharCode(65 + index)}. {option}
                </button>
              );
            })}
          </div>
        )}

        <button
          className="button"
          style={{
            marginTop: "35px",
          }}
          onClick={submitAnswer}
        >
          {current === questions.length - 1
            ? "Selesai ❤️"
            : "Lanjut ➜"}
        </button>

      </div>
    </main>
  );
}