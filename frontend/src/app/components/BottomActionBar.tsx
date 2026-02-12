import React from 'react';
import Link from 'next/link';
import { Image as ImageIcon, Lightbulb } from 'lucide-react';

interface BottomActionBarProps {
    onCapture: () => void;
}

export default function BottomActionBar({ onCapture }: BottomActionBarProps) {
    return (
        <div className="flex items-center justify-between px-8 pb-8 pt-2">
            {/* Import Action */}
            <button className="flex flex-col items-center space-y-1 group">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                    <ImageIcon className="w-6 h-6 text-gray-600" />
                </div>
                <span className="text-xs font-medium text-gray-500">Import</span>
            </button>

            {/* Shutter Button */}
            <div className="relative">
                <button
                    onClick={onCapture}
                    className="w-20 h-20 rounded-full border-4 border-white shadow-xl bg-blue-600 flex items-center justify-center active:scale-95 transition-transform ring-1 ring-gray-200 cursor-pointer"
                >
                    <div className="w-16 h-16 rounded-full bg-blue-500 opacity-0 hover:opacity-10 transition-opacity"></div>
                </button>
            </div>

            {/* Advice Action */}
            <button className="flex flex-col items-center space-y-1 group relative">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                    <Lightbulb className="w-6 h-6 text-gray-600" />
                </div>
                <span className="text-xs font-medium text-gray-500">Advice</span>

                {/* Badge */}
                <div className="absolute top-0 right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center border border-white">
                    <span className="text-[10px] text-white font-bold">1</span>
                </div>
            </button>
        </div>
    );
}
