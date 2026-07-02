"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function InstantCallback() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);

  // Portal ne body ma mount karva mate (SSR safe)
  useEffect(() => {
    setMounted(true);
    setIsAndroid(/Android/i.test(navigator.userAgent));
  }, []);

  const handleCall = () => {
    window.location.href = "tel:+917043412251";
  };

  const content = (
    <>
      {/* Floating Button */}
      <div
        className={`fixed bottom-6 right-6 z-50 ${
          isAndroid ? "android-fixed-stable" : ""
        }`}
      >
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center gap-2 size-14 sm:size-auto sm:px-5 sm:py-3 rounded-full gradient-orange text-white font-bold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-shadow"
        >
          <i className="bi bi-telephone-fill text-lg"></i>
          <span className="hidden sm:inline">Call Me in 5 Mins</span>
        </motion.button>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 25,
              }}
              className="fixed bottom-24 right-6 sm:bottom-auto sm:right-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 w-[calc(100vw-3rem)] sm:w-[420px] bg-white rounded-[var(--radius-lg)] shadow-2xl z-[70] overflow-hidden"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-orange-50 opacity-50 pointer-events-none" />

              <div className="relative p-6 sm:p-8">
                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <i className="bi bi-x-lg"></i>
                </button>

                {/* Header */}
                <div className="mb-6 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      delay: 0.1,
                      type: "spring",
                      stiffness: 250,
                    }}
                    className="w-16 h-16 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-4"
                  >
                    <i className="bi bi-telephone-fill text-3xl"></i>
                  </motion.div>

                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="text-2xl font-bold text-[#062b5b]"
                  >
                    Instant Callback
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-sm text-gray-600 mt-2"
                  >
                    Connect instantly with our admission counselor and get
                    guidance for admissions, counseling, fees and career
                    planning.
                  </motion.p>
                </div>

                {/* Phone Card */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="bg-white/80 backdrop-blur-sm border border-orange-100 rounded-2xl p-5 text-center shadow-sm"
                >
                  <p className="text-sm text-gray-500 mb-2">
                    Admission Helpline
                  </p>

                  <div className="text-3xl font-bold text-[#062b5b] mb-2">
                    +91 70434 12251
                  </div>

                  <div className="flex items-center justify-center gap-2 text-green-600 text-sm font-medium">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    Available Now
                  </div>
                </motion.div>

                {/* Call Button */}
                <motion.button
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0px 10px 30px rgba(249,115,22,0.35)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCall}
                  className="w-full mt-5 py-4 rounded-xl gradient-orange text-white font-bold text-lg flex items-center justify-center gap-3 transition-all"
                >
                  <motion.i
                    animate={{
                      rotate: [0, -15, 15, -15, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      repeatDelay: 2,
                    }}
                    className="bi bi-telephone-fill text-xl"
                  />

                  Call Now
                </motion.button>

                {/* Footer */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                  className="text-center text-xs text-gray-500 mt-4"
                >
                  Tapping the button will open your phone's dialer with the
                  number pre-filled.
                </motion.p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );

  // Server par ke pahela render pahela mount na thay tyare kai render nathi karvu
  if (!mounted) return null;

  // document.body ma directly portal thi render - koi pan parent na
  // transform/filter/perspective ni asar avti nathi, etle button
  // scroll karta viewport ma j fixed rahese
  return createPortal(content, document.body);
}
