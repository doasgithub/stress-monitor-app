"use client";

import { useState } from "react";
import { Activity } from "lucide-react";

export default function Home() {
    const [formData, setFormData] = useState({ hr: "", gsr: "", temp: "" });
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        setError(null);

        try {
            const response = await fetch("/api/predict", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    hr: parseFloat(formData.hr),
                    gsr: parseFloat(formData.gsr),
                    temp: parseFloat(formData.temp),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to get prediction");
            }

            setResult(data.status);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4 dark:bg-slate-900">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-md p-8 transition-all hover:shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
                        <Activity className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
                        Stress Monitor
                    </h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
                            Heart Rate (BPM)
                        </label>
                        <input
                            type="number"
                            step="any"
                            required
                            placeholder="e.g. 75"
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
                            value={formData.hr}
                            onChange={(e) =>
                                setFormData({ ...formData, hr: e.target.value })
                            }
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
                            GSR Value
                        </label>
                        <input
                            type="number"
                            step="any"
                            required
                            placeholder="e.g. 2.5"
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
                            value={formData.gsr}
                            onChange={(e) =>
                                setFormData({ ...formData, gsr: e.target.value })
                            }
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
                            Temperature (°C)
                        </label>
                        <input
                            type="number"
                            step="any"
                            required
                            placeholder="e.g. 36.6"
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
                            value={formData.temp}
                            onChange={(e) =>
                                setFormData({ ...formData, temp: e.target.value })
                            }
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                        ) : (
                            "Analyze Stress Level"
                        )}
                    </button>
                </form>

                {error && (
                    <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-center text-sm font-medium">
                        {error}
                    </div>
                )}

                {result && (
                    <div
                        className={`mt-6 p-5 rounded-xl text-center shadow-inner ${result.includes("STRESSED")
                                ? "bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50"
                                : "bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-900/50"
                            }`}
                    >
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
                            Analysis Status
                        </p>
                        <p
                            className={`text-2xl font-bold ${result.includes("STRESSED")
                                    ? "text-red-600 dark:text-red-400"
                                    : "text-green-600 dark:text-green-400"
                                }`}
                        >
                            {result}
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
}
