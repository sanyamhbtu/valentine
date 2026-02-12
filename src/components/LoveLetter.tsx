'use client';

import { motion } from 'framer-motion';

interface LoveLetterProps {
  toName?: string;
  fromName?: string;
  customMessage?: string;
}

export default function LoveLetter({ toName = 'My Dearest', fromName = 'Your Valentine', customMessage }: LoveLetterProps) {
  const defaultMessage = `Every moment with you is like a beautiful dream come true. You make my world brighter and my heart lighter. I cherish every laugh, every smile, and every memory we create together.\n\nThank you for being you.`;

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="max-w-xl mx-auto p-10 mt-12 bg-white rounded-lg shadow-2xl overflow-hidden relative"
      style={{
        backgroundImage: "linear-gradient(#f0f0f0 1.1rem, #ccc 1.2rem)",
        backgroundSize: "100% 1.2rem",
        lineHeight: "1.2rem",
      }}
    >
      <div className="absolute top-0 right-0 p-4 transform rotate-12">
        <span className="text-4xl">💌</span>
      </div>
      <p className="font-serif text-lg text-gray-800 leading-[1.2rem] whitespace-pre-wrap">
        Dear {toName},
        <br/><br/>
        {customMessage || defaultMessage}
        <br/><br/>
        Forever yours,
        <br/>
        {fromName}
      </p>
    </motion.div>
  );
}
