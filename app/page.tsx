'use client';

import { ProfilePicture } from '@/components/profile-picture';
import { ProfileName } from '@/components/profile-name';
import { ProfileLabel } from '@/components/profile-label';
import { ProfileBio } from '@/components/profile-bio';
import { HeaderShareButton } from '@/components/header-share-button';
import { SocialLinks } from '@/components/social-links';
import { CTACards } from '@/components/cta-cards';
import { QRCodeSection } from '@/components/qr-code-section';
import { profileData } from '@/lib/config';
import { useProfileStatus } from '@/hooks/use-profile-status';

export default function Home() {
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://mashfadel.com';
  const { currentStatus, currentStatusMessage } = useProfileStatus(profileData);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white md:py-8">
      <div className="max-w-md mx-auto bg-white shadow-xl min-h-screen md:min-h-0 md:rounded-2xl md:overflow-hidden">
        {/* Share button - positioned at top */}
        <HeaderShareButton
          url={currentUrl}
          title={`${profileData.name} - ${profileData.siteName || 'How can I help?'}`}
          description={profileData.bio || 'I help people become more. A coach, creator, and an optimist.'}
          profileImage={profileData.profileImage}
        />
        
        {/* Profile components - you can reorder these as needed */}
        <div className="flex flex-col items-center pt-20 pb-4 px-4">
          <ProfilePicture 
            profileData={profileData} 
            currentStatus={currentStatus}
            currentStatusMessage={currentStatusMessage || ''}
          />
          
          <ProfileName name={profileData.name} />

          <ProfileLabel labelText={profileData.profileLabel || 'How can I help?'} />

          <ProfileBio bio={profileData.bio || ''} />

          <SocialLinks socialLinks={profileData.socialLinks} />
                    
        </div>
        
        
        <div className="px-4 pb-4">
          <CTACards ctaCards={profileData.ctaCards} />
        </div>
      </div>
      
      <QRCodeSection url={currentUrl} />
    </div>
  );
}
