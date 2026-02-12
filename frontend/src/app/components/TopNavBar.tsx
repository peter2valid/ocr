import React from 'react';
import { X, ZapOff } from 'lucide-react';

export default function TopNavBar() {
    return (
        <div className="flex items-center justify-between px-4 py-4 bg-transparent absolute top-0 left-0 right-0 z-10">
            <button className="p-2 rounded-full hover:bg-black/10 transition-colors">
                <X className="w-6 h-6 text-gray-900" />
            </button>

            <h1 className="text-lg font-medium text-gray-900">
                Scan Document
            </h1>

            <button className="p-2 rounded-full hover:bg-black/10 transition-colors">
                <ZapOff className="w-6 h-6 text-gray-400" />
            </button>
        </div>
    );
}
