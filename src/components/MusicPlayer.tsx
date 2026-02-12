'use client';

import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(error => console.log("Audio play failed:", error));
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    // Optional: Auto-play (often blocked by browsers without interaction)
    // if (audioRef.current) {
    //   audioRef.current.volume = 0.5;
    // }
  }, []);

  return (
    <div className="fixed top-4 left-4 z-50">
      <button
        onClick={togglePlay}
        className="p-3 bg-white/50 backdrop-blur-md rounded-full shadow-lg hover:bg-white/80 transition-all text-love-red"
        aria-label="Toggle Music"
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>
      <audio
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
        loop
      />
    </div>
  );
}
