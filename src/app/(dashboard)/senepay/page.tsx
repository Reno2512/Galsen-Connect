"use client";

import { useState } from "react";
import Link from "next/link";

export default function SenePayPage() {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  const methods = [
    { id: "om", name: "Orange Money", color: "orange", icon: "OM" },
    { id: "wave", name: "Wave", color: "blue", icon: "Wave" },
    { id: "free", name: "Free Money", color: "red", icon: "fr" },
    { id: "card", name: "Carte Bancaire", color: "green", icon: "Card" },
  ];

  return (
    <div className="min-h-full flex items-center justify-center relative">
        {/* Modal Overlay */}
        <div className="fixed inset-0 z-50 bg-neutral-900/30 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            {/* Payment Modal */}
            <div className="w-full max-w-lg bg-white dark:bg-surface-dark rounded-xl shadow-2xl transform transition-all overflow-hidden border border-neutral-100 dark:border-neutral-800">
                {/* Header */}
                <div className="relative px-8 pt-8 pb-4 text-center">
                    <Link href="/suivi-passeport" className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors">
                        <span className="material-icons">close</span>
                    </Link>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                        <span className="material-icons text-2xl">account_balance_wallet</span>
                    </div>
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">Choisir le moyen de paiement</h2>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm">Frais de dossier - Passeport biométrique</p>
                    <div className="mt-6 inline-block bg-background-light dark:bg-neutral-800 px-6 py-3 rounded-lg border border-neutral-100 dark:border-neutral-700">
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wide font-semibold mb-1">Montant à payer</p>
                        <p className="text-3xl font-bold text-primary">20 000 FCFA</p>
                    </div>
                </div>

                {/* Methods Grid */}
                <div className="px-8 py-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {methods.map((method) => (
                            <button
                                key={method.id}
                                onClick={() => setSelectedMethod(method.id)}
                                className={`group relative flex flex-col items-center justify-center p-5 rounded-xl border-2 transition-all duration-200 cursor-pointer focus:outline-none
                                    ${selectedMethod === method.id
                                        ? "border-primary bg-primary/5"
                                        : "border-neutral-100 dark:border-neutral-700 hover:border-primary/50 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                                    }
                                `}
                            >
                                <div className="h-12 w-full flex items-center justify-center mb-2">
                                    {/* Simulated Logos */}
                                    {method.id === "om" && (
                                        <div className="w-10 h-10 bg-orange-500 rounded flex items-center justify-center text-white font-bold text-xs mr-2 shadow-sm">OM</div>
                                    )}
                                    {method.id === "wave" && (
                                        <div className="w-10 h-10 bg-[#1dc0f1] rounded-full flex items-center justify-center text-white font-bold text-lg mr-2 shadow-sm">
                                            <span className="material-icons text-sm transform -rotate-45">waves</span>
                                        </div>
                                    )}
                                    {method.id === "free" && (
                                        <div className="w-10 h-10 bg-white border border-red-500 rounded flex items-center justify-center text-red-600 font-bold italic text-sm mr-2 shadow-sm">fr</div>
                                    )}
                                    {method.id === "card" && (
                                        <div className="flex -space-x-1 mr-2">
                                            <div className="w-6 h-6 rounded-full bg-red-500 opacity-80"></div>
                                            <div className="w-6 h-6 rounded-full bg-yellow-400 opacity-80"></div>
                                        </div>
                                    )}
                                    <span className={`font-bold transition-colors ${selectedMethod === method.id ? "text-primary" : "text-neutral-800 dark:text-neutral-100 group-hover:text-primary"}`}>
                                        {method.name}
                                    </span>
                                </div>
                                <div className={`absolute top-3 right-3 transition-opacity ${selectedMethod === method.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                                    <span className="material-icons text-primary text-lg">check_circle</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="px-8 pt-6 pb-8 text-center">
                    <div className="flex items-center justify-center gap-2 text-xs text-neutral-400 dark:text-neutral-500 mb-6">
                        <span className="material-icons text-sm text-primary">lock</span>
                        <span>Transaction chiffrée et sécurisée par <span className="font-bold text-neutral-600 dark:text-neutral-300">SenePay</span></span>
                    </div>
                    <div className="flex flex-col gap-3">
                        {selectedMethod && (
                            <button className="w-full bg-primary text-white font-semibold py-3 px-4 rounded-lg shadow-lg shadow-primary/30 hover:bg-primary-dark transition-all">
                                Payer avec {methods.find(m => m.id === selectedMethod)?.name}
                            </button>
                        )}
                        <Link href="/suivi-passeport" className="text-sm font-medium text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200 transition-colors">
                            Annuler la transaction
                        </Link>
                    </div>
                </div>
                {/* Stripe */}
                <div className="h-1.5 w-full bg-gradient-to-r from-green-500 via-yellow-400 to-red-500"></div>
            </div>
        </div>
    </div>
  );
}
