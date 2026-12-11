import { MotionConfig } from 'motion/react';
import { ActionLinks } from './components/ActionLinks';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { ProfileHeader } from './components/ProfileHeader';
import { SkaleSignature } from './components/SkaleSignature';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-x-hidden px-4 py-8 sm:px-6 sm:py-12">
        <AmbientBackdrop />

        <main className="relative z-10 w-full max-w-[480px]">
          <ProfileHeader />
          <ActionLinks />
          <SkaleSignature />
        </main>
      </div>
    </MotionConfig>
  );
}
