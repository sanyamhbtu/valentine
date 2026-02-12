'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Ghost } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useSearchParams } from 'next/navigation';
import FloatingHearts from './FloatingHearts';
import PhotoGallery from './PhotoGallery';
import LoveLetter from './LoveLetter';
import MusicPlayer from './MusicPlayer';
import CustomizeModal from './CustomizeModal';

export default function HomeClient() {
  const searchParams = useSearchParams();
  const toName = searchParams.get('to') || 'My Love';
  const fromName = searchParams.get('from') || 'Your Secret Admirer';
  const customMsg = searchParams.get('msg') || "Will you be my Valentine?";
  const customLetter = searchParams.get('letter') || undefined;
  const customImages = searchParams.get('images')?.split(',') || undefined;

  const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
  const [yesPressed, setYesPressed] = useState(false);
  const [hoverCount, setHoverCount] = useState(0);

  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);

  const handleNoHover = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    setNoBtnPosition({ x, y });
    setHoverCount(prev => prev + 1);
  };

  const handleYesClick = () => {
    setYesPressed(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff3366', '#ff99cc', '#ffffff']
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-white via-pink-100 to-love-pink/20 text-center">
      <MusicPlayer />
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setIsCustomizeOpen(true)}
          className="bg-white/50 backdrop-blur-md p-3 rounded-full text-love-red hover:bg-white/80 transition-all font-semibold text-sm shadow-lg"
        >
          ✨ Customize
        </button>
      </div>

      <CustomizeModal isOpen={isCustomizeOpen} onClose={() => setIsCustomizeOpen(false)} />
      
      <FloatingHearts />
      
      <AnimatePresence>
        {!yesPressed ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="z-10 bg-white/30 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/50 max-w-lg w-full"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-6xl mb-6 text-love-red flex justify-center"
            >
              <Heart fill="#ff3366" />
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-love-red to-love-pink">
              Hi, {toName}!
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-200 mb-8 font-serif italic">
              {customMsg}
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center items-center h-32">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="px-8 py-4 bg-love-red text-white text-xl rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
                onClick={handleYesClick}
              >
                Yes, I will! 💖
              </motion.button>
              
              <motion.button
                animate={{ x: noBtnPosition.x, y: noBtnPosition.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onMouseEnter={handleNoHover}
                onClick={handleNoHover} // For mobile tap
                className="px-8 py-4 bg-gray-300 text-gray-600 text-xl rounded-full font-bold relative"
              >
                {hoverCount > 5 ? <Ghost className="inline mr-2" /> : null}
                {hoverCount > 0 ? "No (Try again)" : "No"}
              </motion.button>
            </div>
            
            {hoverCount > 2 && (
              <p className="mt-4 text-sm text-gray-500 animate-pulse">
                (The "No" button is playing hard to get!)
              </p>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="z-10 bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border-2 border-love-pink max-w-2xl w-full"
          >
            <h1 className="text-5xl font-bold text-love-red mb-6">Yay! 🎉</h1>
            <p className="text-2xl text-gray-800 mb-8 leading-relaxed">
              I'm so happy you said yes, {toName}! <br/>
              It means the world to me.
            </p>
            <div className="text-8xl mb-8 animate-bounce">
              🥰
            </div>
            <p className="text-lg text-gray-600 font-serif mb-12">
              With all my love,<br/>
              <span className="font-bold text-xl text-love-red"> - {fromName}</span>
            </p>

            <LoveLetter toName={toName} fromName={fromName} customMessage={customLetter} />
            <PhotoGallery images={customImages} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
