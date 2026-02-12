import React from 'react';

interface ScannerLayoutProps {
    children: React.ReactNode;
}

export default function ScannerLayout({ children }: ScannerLayoutProps) {
    return (
        <div className="bg-[#F5F5F5] min-h-screen w-full flex flex-col relative font-sans text-gray-900 overflow-hidden">
            {children}
        </div>
    );
}
