"use client";

import { useRef, useState } from "react";

import Cover from "./components/Cover";
import Gift from "./components/Gift";
import Scrapbook from "./components/Scrapbook";
import Quiz from "./components/Quiz";
import Letter from "./components/Letter";
import Ending from "./components/Ending";

export default function Home() {
  const [page, setPage] = useState(0);

  const audioRef = useRef<HTMLAudioElement>(null);

  const playMusic = async () => {
    try {
      await audioRef.current?.play();
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <>
      <audio ref={audioRef} loop preload="auto">
        <source src="/music/birthday.mp3" type="audio/mpeg" />
      </audio>

      {(() => {
        switch (page) {
          case 0:
            return (
              <Cover
                onOpen={async () => {
                  await playMusic();
                  setPage(1);
                }}
              />
            );

          case 1:
            return (
              <Gift
                onOpen={() => setPage(2)}
              />
            );

          case 2:
            return (
              <Scrapbook
                onNext={() => setPage(3)}
              />
            );

          case 3:
            return (
              <Quiz
                onNext={() => setPage(4)}
              />
            );

          case 4:
            return (
              <Letter
                onNext={() => setPage(5)}
              />
            );

          case 5:
            return (
              <Ending
                onRestart={() => {
                  if (audioRef.current) {
                    audioRef.current.pause();
                    audioRef.current.currentTime = 0;
                  }

                  setPage(0);
                }}
              />
            );

          default:
            return (
              <Cover
                onOpen={async () => {
                  await playMusic();
                  setPage(1);
                }}
              />
            );
        }
      })()}
    </>
  );
}