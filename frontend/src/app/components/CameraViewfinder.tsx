"use client";

import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import { Sparkles } from 'lucide-react';

export interface CameraViewfinderRef {
    capture: () => Promise<string | null>;
}

const CameraViewfinder = forwardRef<CameraViewfinderRef>((props, ref) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);

    useImperativeHandle(ref, () => ({
        capture: async () => {
            if (videoRef.current && canvasRef.current) {
                const video = videoRef.current;
                const canvas = canvasRef.current;

                // Set canvas dimensions to match video stream
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;

                const context = canvas.getContext('2d');
                if (context) {
                    context.drawImage(video, 0, 0, canvas.width, canvas.height);
                    // Return base64 image data
                    return canvas.toDataURL('image/jpeg', 0.8);
                }
            }
            return null;
        }
    }));

    useEffect(() => {
        async function setupCamera() {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: "environment" } // Prefer back camera on mobile
                });

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    setHasPermission(true);
                }
            } catch (err) {
                console.error("Error accessing camera:", err);
                setHasPermission(false);
            }
        }

        setupCamera();

        // Cleanup function to stop tracks when component unmounts
        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    return (
        <div className="relative w-full h-[70vh] mx-auto overflow-hidden rounded-[32px] mt-2 mb-4 shadow-lg bg-black">
            {/* Camera Preview */}
            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Hidden Canvas for Capture */}
            <canvas ref={canvasRef} className="hidden" />

            {!hasPermission && hasPermission !== null && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white p-4 text-center">
                    <p>Camera access denied or unavailable. Please enable permissions.</p>
                </div>
            )}

            {/* Document Detection Overlay & Animation */}
            <div className="absolute top-[10%] left-[15%] right-[15%] bottom-[15%] border-2 border-blue-500 rounded-lg z-10 box-border pointer-events-none">
                {/* Animated Scan Line */}
                <div className="absolute left-0 right-0 h-0.5 bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)] animate-scan-line"></div>

                {/* Thicker corner marks */}
                <div className="absolute -top-[2px] -left-[2px] w-8 h-8 border-t-4 border-l-4 border-blue-500 rounded-tl-lg"></div>
                <div className="absolute -top-[2px] -right-[2px] w-8 h-8 border-t-4 border-r-4 border-blue-500 rounded-tr-lg"></div>
                <div className="absolute -bottom-[2px] -left-[2px] w-8 h-8 border-b-4 border-l-4 border-blue-500 rounded-bl-lg"></div>
                <div className="absolute -bottom-[2px] -right-[2px] w-8 h-8 border-b-4 border-r-4 border-blue-500 rounded-br-lg"></div>
            </div>

            {/* Top Floating Instruction Label */}
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20">
                <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-full flex items-center space-x-2 whitespace-nowrap">
                    <Sparkles className="w-4 h-4 text-yellow-300" />
                    <span className="text-white text-sm font-medium">Align text for best AI analysis</span>
                </div>
            </div>

            {/* Bottom Detection Status Label */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
                <div className="bg-blue-600 px-6 py-2 rounded-full shadow-lg animate-pulse">
                    <span className="text-white text-sm font-semibold">Document Detected</span>
                </div>
            </div>

        </div>
    );
});

export default CameraViewfinder;
