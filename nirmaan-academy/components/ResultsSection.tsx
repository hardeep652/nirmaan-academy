"use client";

import { motion } from "framer-motion";
import SectionBadge from "./ui/SectionBadge";
import PremiumCard from "./ui/PremiumCard";
import { useCallback, useEffect, useRef, useState } from "react";

interface TopRanker {
  imageUrl: string;
  studentName: string;
  course: string;
  percentage: number;
  rank: number;
}

export default function ResultsSection() {
  const [rankers, setRankers] = useState<TopRanker[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const touchStartX = useRef(0);

  useEffect(() => {
    const fetchRankers = async (retries = 3, delay = 1000): Promise<void> => {
      try {
        const res = await fetch("/api/students/featured");

        if (!res.ok) {
          throw new Error("Failed to fetch rankers");
        }

        const data = await res.json();
        setRankers(data);
        setLoading(false);
      } catch (error) {
        if (retries > 0) {
          await new Promise((resolve) => setTimeout(resolve, delay));
          return fetchRankers(retries - 1, delay);
        }
        console.error("Failed to fetch rankers after retries:", error);
        setLoading(false);
      }
    };

    fetchRankers();
  }, []);

  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollTo = useCallback((idx: number, smooth: boolean) => {
    const container = scrollRef.current;
    const el = container?.children[idx] as HTMLElement | undefined;
    if (!container || !el) return;
    const targetScroll = el.offsetLeft - container.offsetLeft;
    container.scrollTo({ left: targetScroll, behavior: smooth ? "smooth" : "instant" });
  }, []);

  const next = useCallback(() => {
    if (rankers.length === 0) return;
    setCurrentIndex((prev) => {
      const nextIdx = prev + 1;
      if (nextIdx >= rankers.length) return prev;
      scrollTo(nextIdx, true);
      return nextIdx;
    });
  }, [rankers.length, scrollTo]);

  const prev = useCallback(() => {
    if (rankers.length === 0) return;
    setCurrentIndex((prev) => {
      if (prev === 0) return prev;
      const prevIdx = prev - 1;
      scrollTo(prevIdx, true);
      return prevIdx;
    });
  }, [rankers.length, scrollTo]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
  };

  return (
    <section id="results" className="section-space bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <SectionBadge text="Success Stories" />
          <h2
            className="text-4xl sm:text-5xl font-bold mt-6"
            style={{ color: "var(--dark-blue)" }}
          >
            Our Top Rankers
          </h2>
          <p
            className="text-lg mt-4 max-w-2xl mx-auto"
            style={{ color: "var(--text-soft)" }}
          >
            Meet the outstanding students who achieved exceptional results
            through{" "}
            <span className="text-[#0a4d9d] font-semibold">Nirmaan</span>{" "}
            <span className="text-[#ff7a00] font-semibold">Academy</span>.
          </p>
        </motion.div>

        {loading ? (
          <div className="text-center py-10 text-gray-500">
            Loading top rankers...
          </div>
        ) : rankers.length > 0 ? (
          <>
            <div className="relative">
              <div
                ref={scrollRef}
                className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hidden py-4 -mx-4 sm:-mx-0 px-4 sm:px-0"
                style={{ touchAction: "pan-y", overflowY: "clip" }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {rankers.map((ranker, idx) => (
                  <div key={idx} className="flex-shrink-0 w-48 sm:w-56 snap-start">
                    <PremiumCard className="relative text-center h-full">

                      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-orange-400 flex items-center justify-center text-white font-semibold mx-auto mb-4 mt-2">
                        {ranker.imageUrl ? (
                          <img
                            src={ranker.imageUrl}
                            alt={ranker.studentName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-xs sm:text-sm">Photo</span>
                        )}
                      </div>

                      <h3
                        className="text-base sm:text-lg font-bold text-center"
                        style={{ color: "var(--text-dark)" }}
                      >
                        {ranker.studentName}
                      </h3>

                      <p className="text-orange-600 font-bold text-center mt-1 text-xs sm:text-sm leading-tight">
                        Rank: {ranker.rank} | Marks: {ranker.percentage}
                      </p>

                      <div className="mt-3 sm:mt-4 text-center">
                        <span className="inline-block px-2 sm:px-3 py-0.5 sm:py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                          {ranker.course}
                        </span>
                      </div>
                    </PremiumCard>
                  </div>
                ))}
              </div>

              {/* Desktop Nav Arrows */}
              <button
                onClick={prev}
                className="hidden lg:flex absolute left-0 top-1/2 -translate-x-12 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md items-center justify-center text-gray-600 hover:text-orange-500 hover:shadow-lg transition-all"
                aria-label="Previous ranker"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={next}
                className="hidden lg:flex absolute right-0 top-1/2 translate-x-12 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md items-center justify-center text-gray-600 hover:text-orange-500 hover:shadow-lg transition-all"
                aria-label="Next ranker"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>


          </>
        ) : null}
      </div>
    </section>
  );
}