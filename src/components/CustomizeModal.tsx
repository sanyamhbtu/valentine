'use client';

import { useState } from 'react';
import { X, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CustomizeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CustomizeModal({ isOpen, onClose }: CustomizeModalProps) {
  const [toName, setToName] = useState('');
  const [fromName, setFromName] = useState('');
  const [message, setMessage] = useState('');
  const [letter, setLetter] = useState('');
  const [images, setImages] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  const generateLink = () => {
    const params = new URLSearchParams();
    if (toName) params.append('to', toName);
    if (fromName) params.append('from', fromName);
    if (message) params.append('msg', message);
    if (letter) params.append('letter', letter);
    if (images) params.append('images', images);
    
    const url = `${window.location.origin}?${params.toString()}`;
    setGeneratedLink(url);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-lg relative max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              <X size={24} />
            </button>

            <h2 className="text-2xl font-bold text-love-red mb-6">Customize Your Valentine 💘</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Partner's Name</label>
                <input
                  type="text"
                  value={toName}
                  onChange={(e) => setToName(e.target.value)}
                  placeholder="e.g., Sarah"
                  className="w-full p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-love-red focus:border-transparent outline-none dark:bg-gray-700 dark:border-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Your Name</label>
                <input
                  type="text"
                  value={fromName}
                  onChange={(e) => setFromName(e.target.value)}
                  placeholder="e.g., Michael"
                  className="w-full p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-love-red focus:border-transparent outline-none dark:bg-gray-700 dark:border-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Custom Message (Main Page)</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Will you be my Valentine?"
                  className="w-full p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-love-red focus:border-transparent outline-none dark:bg-gray-700 dark:border-gray-600 h-16 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Love Letter Content</label>
                <textarea
                  value={letter}
                  onChange={(e) => setLetter(e.target.value)}
                  placeholder="Your heartfelt message here..."
                  className="w-full p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-love-red focus:border-transparent outline-none dark:bg-gray-700 dark:border-gray-600 h-24 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Photo URLs (comma separated)</label>
                <input
                  type="text"
                  value={images}
                  onChange={(e) => setImages(e.target.value)}
                  placeholder="https://example.com/photo1.jpg, https://example.com/photo2.jpg"
                  className="w-full p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-love-red focus:border-transparent outline-none dark:bg-gray-700 dark:border-gray-600"
                />
              </div>

              <button
                onClick={generateLink}
                className="w-full py-3 bg-love-red text-white rounded-xl font-bold shadow-md hover:bg-love-red/90 transition-colors"
              >
                Create Link 🔗
              </button>

              {generatedLink && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-gray-100 dark:bg-gray-700 rounded-xl"
                >
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Share this link:</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={generatedLink}
                      className="flex-1 p-2 text-sm bg-white dark:bg-gray-600 rounded-lg border border-gray-300 dark:border-gray-500 truncate"
                    />
                    <button
                      onClick={copyToClipboard}
                      className="p-2 bg-love-pink text-white rounded-lg hover:bg-love-pink/90 transition-colors"
                    >
                      {copied ? <Check size={20} /> : <Copy size={20} />}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
