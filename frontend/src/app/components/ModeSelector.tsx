"use client";

import React, { useState } from 'react';
import { clsx } from 'clsx';

export default function ModeSelector() {
    const [activeMode, setActiveMode] = useState('Single');
    const modes = ['Single', 'Batch', 'Book'];

    return (
        <div className="flex justify-center mb-6">
            <div className="bg-gray-200/80 p-1 rounded-lg flex space-x-1">
                {modes.map((mode) => (
                    <button
                        key={mode}
                        onClick={() => setActiveMode(mode)}
                        className={clsx(
                            "px-6 py-1.5 rounded-md text-sm font-medium transition-all duration-200",
                            activeMode === mode
                                ? "bg-white text-blue-600 shadow-sm"
                                : "text-gray-500 hover:text-gray-700"
                        )}
                    >
                        {mode}
                    </button>
                ))}
            </div>
        </div>
    );
}
