import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const TOTAL = 82;
const videos = Array.from({ length: TOTAL }, (_, i) => `/videos/v${i + 1}.mp4`);

export default function VideoGallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [lb, setLb] = useState(null); // lightbox index

  const nav = (dir) => setLb(prev => ((prev + dir + TOTAL) % TOTAL));

  return (
    <div ref={ref} className="px-12 py-7">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        className="text-xl font-bold text-gray-200 mb-4"
      >
        🎥 Video Vault <span className="text-[#f5c518]">— All Our Moments</span>
      </motion.div>

      {/* Horizontal scrollable row */}
      <div className="flex gap-3 overflow-x-auto pb-3" style={{ scrollbarWidth: 'none' }}>
        {videos.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: (i % 20) * 0.03, duration: 0.4 }} // Cap delay so it doesn't take 5 mins
            whileHover={{ scale: 1.07, zIndex: 10 }}
            onClick={() => setLb(i)}
            className="relative flex-shrink-0 w-40 h-72 rounded-xl overflow-hidden cursor-pointer group shadow-lg bg-black"
            onMouseEnter={(e) => {
              const vid = e.currentTarget.querySelector('video');
              if (vid) vid.play().catch(()=>{});
            }}
            onMouseLeave={(e) => {
              const vid = e.currentTarget.querySelector('video');
              if (vid) {
                vid.pause();
                vid.currentTime = 0;
              }
            }}
          >
            <video 
              src={src} 
              preload="none"
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover transition-opacity duration-300"
            />
            {/* Play button overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
              style={{ background: 'rgba(0,0,0,0.4)' }}
            >
              <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-black text-xl font-bold shadow-lg">
                ▶
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lb !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLb(null)}
            className="fixed inset-0 z-[99999] flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(12px)' }}
          >
            <video
              key={lb}
              src={videos[lb]}
              autoPlay
              controls
              playsInline
              onClick={e => e.stopPropagation()}
              className="max-w-[88vw] max-h-[88vh] rounded-2xl shadow-2xl object-contain bg-black"
            />
            <button onClick={() => setLb(null)}
              className="absolute top-6 right-8 bg-white/10 hover:bg-white/25 text-white rounded-full p-2 transition-colors">
              <X size={22} />
            </button>
            <button onClick={e => { e.stopPropagation(); nav(-1); }}
              className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 text-white rounded-full p-3 transition-colors">
              <ChevronLeft size={26} />
            </button>
            <button onClick={e => { e.stopPropagation(); nav(1); }}
              className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 text-white rounded-full p-3 transition-colors">
              <ChevronRight size={26} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
