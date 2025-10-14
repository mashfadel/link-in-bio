'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface ProfileLabelProps {
  labelText: string;
}

export function ProfileLabel({ labelText }: ProfileLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.5 }}
      className="flex items-center justify-center mb-3"
    >
      <span className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
        <Heart className="w-4 h-4 text-red-500 fill-red-500" />
        {labelText}
      </span>
    </motion.div>
  );
}
