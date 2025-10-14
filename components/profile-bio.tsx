'use client';

import { motion } from 'framer-motion';

interface ProfileBioProps {
  bio: string;
}

export function ProfileBio({ bio }: ProfileBioProps) {
  if (!bio) return null;

  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="text-gray-600 text-center max-w-md leading-relaxed mb-1"
    >
      {bio}
    </motion.p>
  );
}
