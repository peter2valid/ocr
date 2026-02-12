import React from 'react';
import Link from 'next/link';
import { ArrowLeft, TrendingUp } from 'lucide-react';

export default function Dashboard() {
    return (
        <div className="bg-gray-50 min-h-screen font-sans text-gray-900 p-4">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold">Good Morning, Peter</h1>
                    <p className="text-gray-500 text-sm">Thursday, Oct 24</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                    P
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
                <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium text-gray-500">Today's Sales</span>
                </div>
                <div className="text-4xl font-bold mb-1">KES 4,500</div>
                <div className="text-sm text-green-600 bg-green-50 inline-block px-2 py-1 rounded-md mb-4">
                    +12% vs yesterday
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-50">
                    <div>
                        <div className="text-xs text-gray-400 uppercase">Cash</div>
                        <div className="font-semibold text-lg">3,200</div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-400 uppercase">M-Pesa</div>
                        <div className="font-semibold text-lg">1,300</div>
                    </div>
                </div>
            </div>

            <Link href="/">
                <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg">
                    Scan New Receipt
                </button>
            </Link>
        </div>
    );
}
