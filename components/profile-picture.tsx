'use client';

import { motion } from 'framer-motion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { ProfileData } from '@/lib/config';

interface ProfilePictureProps {
  profileData: ProfileData;
  currentStatus: string;
  currentStatusMessage: string;
}

export function ProfilePicture({ profileData, currentStatus, currentStatusMessage }: ProfilePictureProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'away':
        return 'bg-yellow-500';
      case 'offline':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex justify-center mb-4"
    >
      <div className="relative mb-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
          className="relative w-32 h-32 inline-block"
        >
          <Avatar className="w-32 h-32 border-4 border-white shadow-xl">
            <AvatarImage 
              src={profileData.profileImage} 
              alt={`${profileData.name} profile`}
              className="object-cover"
            />
            <AvatarFallback className="text-2xl font-bold">
              {profileData.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          
          {/* Status indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.3 }}
            className="absolute bottom-3 right-4"
          >
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div 
                    className={`w-3 h-3 rounded-full cursor-help ${getStatusColor(currentStatus)} animate-pulse`}
                  />
                </TooltipTrigger>
                <TooltipContent>
                  <p>{currentStatusMessage}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
