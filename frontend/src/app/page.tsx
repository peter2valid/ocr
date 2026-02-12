"use client";

import React, { useRef } from 'react';
import { useRouter } from 'next/navigation';
import ScannerLayout from './components/ScannerLayout';
import TopNavBar from './components/TopNavBar';
import CameraViewfinder, { CameraViewfinderRef } from './components/CameraViewfinder';
import ModeSelector from './components/ModeSelector';
import BottomActionBar from './components/BottomActionBar';

export default function Home() {
  const cameraRef = useRef<CameraViewfinderRef>(null);
  const router = useRouter();

  const handleCapture = async () => {
    if (cameraRef.current) {
      const imageData = await cameraRef.current.capture();
      if (imageData) {
        // In a real app, we might use a context or state management store
        // For this prototype, localStorage is sufficient to pass the image to the review screen
        localStorage.setItem('scannedImage', imageData);
        router.push('/review');
      }
    }
  };

  return (
    <ScannerLayout>
      <TopNavBar />

      <main className="flex-1 flex flex-col justify-center px-4">
        {/* Camera Viewfinder Area (~70% height handled by component sizing) */}
        <CameraViewfinder ref={cameraRef} />

        {/* Controls Area */}
        <div className="mt-auto pb-8">
          <ModeSelector />
          <BottomActionBar onCapture={handleCapture} />

          {/* Safe area padding for newer iPhones */}
          <div className="h-6"></div>
        </div>
      </main>
    </ScannerLayout>
  );
}
