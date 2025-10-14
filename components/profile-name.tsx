'use client';

import { motion } from 'framer-motion';

interface ProfileNameProps {
  name: string;
}

export function ProfileName({ name }: ProfileNameProps) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="text-3xl font-bold text-center mb-3"
    >
      {name}
    </motion.h1>
  );
}
