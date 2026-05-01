"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { Heart, ChevronRight, ChevronLeft, Music, Pause } from "lucide-react";

const FAN_NAME = "กนิญฐาคนจ๋วย";
const PHOTO_PAGES = [
  { id: 1, text: " ิ ิ", img: "/1.jpg" },
  { id: 2, text: "รอยยิ้มของหนูคือความสุขของพี่นะ", img: "/2.jpg" },
  { id: 3, text: "ขอให้น่ารักๆแบบนี้ไปตลอดเลยยย", img: "/3.jpg" },
  { id: 4, text: "ขอบคุณที่เกิดมาน่ารักแบบนี้นะ", img: "/4.jpg" },
  { id: 5, text: "ยิ้มบ่อยๆน้า รอยยิ้มของหนูมันสวยมากๆเลย", img: "/5.jpg" },
  { id: 6, text: "อยากเห็นหน้าหนูทุกวันเลย", img: "/6.jpg" },
];

const HEART_COORDS = [
  { x: 50, y: 30 },
  { x: 30, y: 15 },
  { x: 10, y: 25 },
  { x: 5, y: 50 },
  { x: 20, y: 75 },
  { x: 50, y: 90 },
  { x: 80, y: 75 },
  { x: 95, y: 50 },
  { x: 90, y: 25 },
  { x: 70, y: 15 },
];

// Component สำหรับโชว์ Hap.. Birth.. Day.. ทีละคำแล้วหายไป
const TextSequencer = ({ items, onComplete }) => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (index < items.length) {
      const timer = setTimeout(() => setIndex(index + 1), 1200);
      return () => clearTimeout(timer);
    } else {
      onComplete();
    }
  }, [index, items, onComplete]);

  return (
    <AnimatePresence mode="wait">
      {index < items.length && (
        <motion.h1
          key={items[index]}
          initial={{ scale: 0.5, opacity: 0, filter: "blur(10px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          exit={{ scale: 1.5, opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.5 }}
          className="text-7xl md:text-9xl font-black text-rose-500 drop-shadow-[0_0_20px_rgba(244,63,94,0.5)]"
        >
          {items[index]}
        </motion.h1>
      )}
    </AnimatePresence>
  );
};

export default function BirthdaySurprise() {
  const [stage, setStage] = useState("countdown");
  const [counter, setCounter] = useState(3);
  const [currentPage, setCurrentPage] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio("/bg-music.mp3");
    audioRef.current.loop = true;
    return () => {
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  useEffect(() => {
    if (stage === "countdown" && counter > 0) {
      const timer = setTimeout(() => setCounter(counter - 1), 1000);
      return () => clearTimeout(timer);
    } else if (counter === 0 && stage === "countdown") {
      setStage("reveal");
    }
  }, [counter, stage]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 flex items-center justify-center font-sans">
      <motion.div
        animate={{
          backgroundColor: stage === "countdown" ? "#020617" : "#fff1f2",
        }}
        className="absolute inset-0 transition-colors duration-1000"
      />

      <AnimatePresence mode="wait">
        {/* --- 1. COUNTDOWN --- */}
        {stage === "countdown" && (
          <motion.div
            key="cd"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ scale: 5, opacity: 0 }}
            className="text-[15rem] font-black text-white z-10"
          >
            {counter}
          </motion.div>
        )}

        {/* --- 2. REVEAL (กลับมาเด้งทีละคำแล้ว!) --- */}
        {stage === "reveal" && (
          <motion.div key="rv" className="z-10 text-center">
            <TextSequencer
              items={["HAPPY", "BIRTH", "DAY", FAN_NAME]}
              onComplete={() => setStage("cake")}
            />
          </motion.div>
        )}

        {/* --- 3. CAKE --- */}
        {stage === "cake" && (
          <motion.div
            key="ck"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center text-center p-6 z-10"
          >
            <div className="bg-white/50 backdrop-blur-md px-6 py-2 rounded-full mb-10 border border-rose-200 text-rose-600 font-bold">
              ✨ อธิษฐานเสร็จแล้วจิ้มที่เค้กได้เลยนะ ✨
            </div>
            <motion.div
              whileTap={{ scale: 0.8 }}
              onClick={() => setStage("book")}
              className="cursor-pointer text-[150px] leading-none drop-shadow-2xl"
            >
              🎂
            </motion.div>
          </motion.div>
        )}

        {/* --- 4. BOOK --- */}
        {stage === "book" && (
          <motion.div
            key="bk"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-lg px-6 z-10 text-center"
          >
            <p className="text-xl text-rose-600 font-bold mb-8 h-10 italic">
              "{PHOTO_PAGES[currentPage].text}"
            </p>
            <div className="relative aspect-[3/4] bg-white rounded-3xl shadow-2xl overflow-hidden border-[10px] border-white">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentPage}
                  src={PHOTO_PAGES[currentPage].img}
                  initial={{ x: 300, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -300, opacity: 0 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
            <div className="flex justify-between mt-10">
              <button
                onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-rose-400 shadow-lg disabled:opacity-20"
                disabled={currentPage === 0}
              >
                <ChevronLeft size={32} />
              </button>
              {currentPage === PHOTO_PAGES.length - 1 ? (
                <button
                  onClick={() => {
                    if (audioRef.current) audioRef.current.play();
                    setStage("letter");
                  }}
                  className="px-10 py-3 bg-rose-500 text-white rounded-full font-bold shadow-xl animate-pulse"
                >
                  อ่านจดหมายพร้อมเพลงพิเศษ ❤️
                </button>
              ) : (
                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-rose-400 shadow-lg"
                >
                  <ChevronRight size={32} />
                </button>
              )}
            </div>
          </motion.div>
        )}

        {/* --- 5. LETTER --- */}
        {stage === "letter" && (
          <motion.div
            key="lt"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="z-10 w-full max-w-md bg-white p-10 rounded-[3rem] shadow-2xl border-2 border-rose-100 text-center mx-4 relative"
          >
            <button
              onClick={() => {
                if (audioRef.current) audioRef.current.muted = !isMuted;
                setIsMuted(!isMuted);
              }}
              className="absolute top-6 right-6 p-2 bg-rose-50 rounded-full text-rose-400"
            >
              {isMuted ? (
                <Pause size={20} />
              ) : (
                <Music size={20} className="animate-spin-slow" />
              )}
            </button>
            <h2 className="text-3xl font-black text-rose-500 mb-6 italic">
              ิิิ ิ
            </h2>
            <div className="bg-rose-50 p-6 rounded-2xl mb-8 border border-rose-100 shadow-inner text-slate-700 leading-relaxed text-lg">
              "น้องกนิญฐา ขอให้หนูมีความสุขมากกๆน้าา <br />
              พี่ตั้งใจทำเว็บนี้ให้เป็นของขวัญวันหนูเลย
              ไม่ว่าวันข้างหน้าจะเป็นยังไง
              ถ้าหนูหันหลังมาเมื่อไหร่หนูจะเห็นพี่อยู่ตรงนั้นเสมอน้าา
              <br />
              ขอให้หนูมีความสุขและยิ้มได้กว้างๆ
              ในทุกวันเลยน้าาขอให้เป็นเด็กทีดีของปะป๊ามะม๊ะน้าแล้วก็รอยยิ้มหนูนั้นวิเศษมากกๆเลยนะยิ้มเยอะๆเลย
              กินเยอะๆเลยด้วย"
            </div>
            <button
              onClick={() => setStage("finale")}
              className="text-rose-400 font-bold flex items-center justify-center gap-2 mx-auto"
            >
              ไปดูหน้าสุดท้ายกันสิ <ChevronRight size={18} />
            </button>
          </motion.div>
        )}

        {/* --- 6. FINALE --- */}
        {stage === "finale" && (
          <motion.div
            key="fn"
            className="relative w-full h-screen flex items-center justify-center z-10"
          >
            <Confetti recycle={true} numberOfPieces={200} gravity={0.05} />
            <div className="relative w-full max-w-[500px] aspect-square">
              {HEART_COORDS.map((coord, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, x: "50%", y: "50%" }}
                  animate={{
                    scale: 1,
                    left: `${coord.x}%`,
                    top: `${coord.y}%`,
                    x: "-50%",
                    y: "-50%",
                  }}
                  transition={{ delay: i * 0.3 }}
                  className="absolute w-24 h-24 bg-white p-1 rounded-xl shadow-2xl border-4 border-rose-50 rotate-[var(--rotate)] overflow-hidden"
                  style={{ "--rotate": `${i % 2 === 0 ? 5 : -5}deg` }}
                >
                  <img
                    src={`/heart-${i + 1}.png`}
                    className="w-full h-full object-cover rounded-lg"
                    alt="Memory"
                  />
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 4 }}
                className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none text-center"
              >
                <div className="bg-white/90 backdrop-blur-md p-10 rounded-[3rem] shadow-2xl border-2 border-rose-100">
                  <Heart className="w-16 h-16 text-rose-500 mx-auto mb-4 fill-rose-500 animate-bounce" />
                  <h1 className="text-4xl font-black text-rose-600 mb-2">
                    HBD {FAN_NAME}!
                  </h1>
                  <p className="text-rose-400 font-medium italic text-lg">
                    "ขอให้สวยๆน่ารักๆแบบนี้ไปตลอดเลยน้าา"
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </main>
  );
}
