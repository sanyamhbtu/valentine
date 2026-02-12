'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface PhotoGalleryProps {
  images?: string[];
}

const defaultImages = [
  'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=500&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=500&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=500&auto=format&fit=crop&q=60',
];

export default function PhotoGallery({ images = defaultImages }: PhotoGalleryProps) {
  return (
    <div className="mt-12 w-full max-w-4xl px-4">
      <h2 className="text-3xl font-bold text-center text-love-red mb-8">Our Memories 📸</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
            className="relative h-64 rounded-2xl overflow-hidden shadow-lg border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-300"
          >
            <Image
              src={src}
              alt={`Memory ${index + 1}`}
              fill
              className="object-cover"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
