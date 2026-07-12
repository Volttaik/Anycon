'use client';

import { motion } from 'framer-motion';

export default function Header() {
  return (
    <header className="flex flex-col items-center pt-16 pb-4 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-5"
      >
        <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg ring-1 ring-border">
          <img
            src="https://images.fillout.com/710145/uscjmhjeqg/generated-images/uiRnHY3z8cqeTuyZVLTewv/img_5W_rcdnFZ8yT-ba4.jpg"
            alt="WebCon"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold tracking-tight">
          Web<span className="text-primary">Con</span>
        </h1>
        <p className="text-sm text-muted-foreground mt-1.5">
          Link your WhatsApp in seconds
        </p>
      </motion.div>
    </header>
  );
}
