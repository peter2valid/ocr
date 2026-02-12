"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, Check, AlertTriangle, Trash2, Plus } from 'lucide-react';

export default function ReviewScreen() {
    // Mock Data mimicking AI extraction
    const [extractedData, setExtractedData] = useState({
        date: '2024-10-24',
        total: 4500,
        paymentMethod: 'Cash',
        lineItems: [
            { id: 1, name: 'Sugar 1kg', qty: 2, price: 200, confidence: 0.95 },
            { id: 2, name: 'Milk 500ml', qty: 5, price: 65, confidence: 0.98 },
            { id: 3, name: 'Bread', qty: 3, price: 80, confidence: 0.60 }, // Low confidence example
        ]
    });

    const [imageSrc, setImageSrc] = useState("/desk-background.png");

    useEffect(() => {
        const storedImage = localStorage.getItem('scannedImage');
        if (storedImage) {
            setImageSrc(storedImage);
        }
    }, []);

    const [isSaving, setIsSaving] = useState(false);

    const handleDeleteItem = (id: number) => {
        setExtractedData(prev => ({
            ...prev,
            lineItems: prev.lineItems.filter(item => item.id !== id)
        }));
    };

    const router = useRouter();

    const handleSave = () => {
        setIsSaving(true);
        // Simulate API call
        setTimeout(() => {
            setIsSaving(false);
            router.push('/dashboard');
        }, 1500);
    };

    return (
        <div className="bg-gray-50 min-h-screen flex flex-col font-sans text-gray-900">
            {/* Header */}
            <div className="bg-white px-4 py-4 flex items-center shadow-sm sticky top-0 z-10">
                <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-gray-100">
                    <ArrowLeft className="w-6 h-6 text-gray-700" />
                </Link>
                <h1 className="text-lg font-bold ml-2">Review Extracted Data</h1>
            </div>

            <div className="flex-1 overflow-y-auto pb-24">
                {/* Image Preview Thumbnail */}
                <div className="bg-gray-200 h-32 w-full relative">
                    <Image
                        src={imageSrc}
                        alt="Scanned Receipt"
                        fill
                        className="object-cover opacity-80"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <button className="bg-white/90 px-4 py-2 rounded-full text-sm font-medium shadow-sm text-blue-600">
                            View Full Image
                        </button>
                    </div>
                </div>

                <div className="p-4 space-y-6">
                    {/* Key Details Card */}
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Date</label>
                            <input
                                type="date"
                                value={extractedData.date}
                                onChange={(e) => setExtractedData({ ...extractedData, date: e.target.value })}
                                className="w-full text-lg font-medium bg-gray-50 border-none rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Total Amount</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">KES</span>
                                <input
                                    type="number"
                                    value={extractedData.total}
                                    onChange={(e) => setExtractedData({ ...extractedData, total: Number(e.target.value) })}
                                    className="w-full text-3xl font-bold bg-gray-50 border-none rounded-lg py-2 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 text-gray-900"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Payment Method</label>
                            <div className="flex bg-gray-100 p-1 rounded-xl">
                                {['Cash', 'M-Pesa'].map((method) => (
                                    <button
                                        key={method}
                                        onClick={() => setExtractedData({ ...extractedData, paymentMethod: method })}
                                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${extractedData.paymentMethod === method
                                            ? 'bg-white text-blue-600 shadow-sm'
                                            : 'text-gray-500'
                                            }`}
                                    >
                                        {method}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Line Items Card */}
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-semibold text-gray-800">Line Items</h3>
                            <button className="p-1 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100">
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-3">
                            {extractedData.lineItems.map((item) => (
                                <div key={item.id} className="flex items-center space-x-3 py-2 border-b border-gray-50 last:border-0 relative group">
                                    {/* Confidence Indicator */}
                                    {item.confidence < 0.8 && (
                                        <div className="absolute -left-2 top-2">
                                            <AlertTriangle className="w-3 h-3 text-orange-500" />
                                        </div>
                                    )}

                                    <div className="flex-1">
                                        <input
                                            type="text"
                                            value={item.name}
                                            className={`w-full text-base font-medium bg-transparent border-none p-0 focus:ring-0 ${item.confidence < 0.8 ? 'text-orange-600' : 'text-gray-900'}`}
                                        />
                                        <div className="flex text-sm text-gray-500 space-x-2 mt-1">
                                            <span>Qty: {item.qty}</span>
                                            <span>•</span>
                                            <span>@{item.price}</span>
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-end">
                                        <span className="font-bold text-gray-900">{item.qty * item.price}</span>
                                        <button
                                            onClick={() => handleDeleteItem(item.id)}
                                            className="text-red-400 p-1 mt-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Warning if totals don't match (Mock logic) */}
                    {extractedData.total !== extractedData.lineItems.reduce((acc, item) => acc + (item.price * item.qty), 0) && (
                        <div className="bg-orange-50 border border-orange-100 p-3 rounded-lg flex items-start space-x-3">
                            <AlertTriangle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                            <p className="text-sm text-orange-700">
                                The total amount ({extractedData.total}) does not match the sum of items ({extractedData.lineItems.reduce((acc, item) => acc + (item.price * item.qty), 0)}). Please check.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="bg-white border-t border-gray-100 p-4 absolute bottom-0 left-0 right-0">
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isSaving ? (
                        <span>Saving...</span>
                    ) : (
                        <>
                            <Check className="w-5 h-5" />
                            <span>Confirm & Save</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
