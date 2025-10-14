'use client';

import { useState, useEffect } from 'react';
import { ProfileData } from '@/lib/config';

export function useProfileStatus(profileData: ProfileData) {
  const [currentStatus, setCurrentStatus] = useState(profileData.status);
  const [currentStatusMessage, setCurrentStatusMessage] = useState(profileData.statusMessage);
  const [userTimezone, setUserTimezone] = useState<string | null>(null);

  // Detect user's timezone
  useEffect(() => {
    const detectedTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setUserTimezone(detectedTimezone);
  }, []);

  // Auto-update status based on schedule
  useEffect(() => {
    if (!profileData.statusSchedule || !userTimezone) return;

    const updateStatus = () => {
      const now = new Date();
      const userTime = new Date(now.toLocaleString("en-US", { timeZone: userTimezone }));
      const currentHour = userTime.getHours();

      for (const schedule of profileData.statusSchedule!) {
        if (schedule.startHour <= schedule.endHour) {
          // Normal case: startHour < endHour (e.g., 9-17)
          if (currentHour >= schedule.startHour && currentHour < schedule.endHour) {
            setCurrentStatus(schedule.status);
            setCurrentStatusMessage(schedule.message);
            return;
          }
        } else {
          // Overnight case: startHour > endHour (e.g., 22-9)
          if (currentHour >= schedule.startHour || currentHour < schedule.endHour) {
            setCurrentStatus(schedule.status);
            setCurrentStatusMessage(schedule.message);
            return;
          }
        }
      }
    };

    updateStatus();
    const interval = setInterval(updateStatus, 60000); // Update every minute
    return () => clearInterval(interval);
  }, [profileData.statusSchedule, userTimezone]);

  return { currentStatus, currentStatusMessage };
}
