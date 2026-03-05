'use client';

import { useState } from 'react';
import { simulateRunway } from '@/api/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine } from 'recharts';
import { Activity, Play, AlertTriangle } from 'lucide-react';

export default function Simulation() {
    const [dropPercent, setDropPercent] = useState(25);
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const handleSimulate = async () => {
        setLoading(true);
        try {
            const res = await simulateRunway(dropPercent);
            setData(res);
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <header className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Runway Simulation</h1>
                <p className="text-slate-500">Test how long your money lasts under different income scenarios.</p>
            </header>

            <Card className="border-0 shadow-lg bg-white overflow-hidden">
                <div className="bg-slate-50 border-b p-6 space-y-8">
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-amber-500" />
                                Income Drop Scenario
                            </label>
                            <span className="text-2xl font-bold text-blue-600">{dropPercent}% Drop</span>
                        </div>
                        <Slider
                            defaultValue={[25]}
                            max={100}
                            step={5}
                            value={[dropPercent]}
                            onValueChange={(val) => setDropPercent(val[0])}
                            className="py-4 cursor-pointer"
                        />
                        <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium">
                            <span>0% (Normal)</span>
                            <span>50% (Half Earn)</span>
                            <span>100% (No Income)</span>
                        </div>
                    </div>

                    <Button
                        onClick={handleSimulate}
                        disabled={loading}
                        className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-8 py-6 shadow-md transition-all flex items-center justify-center gap-2 font-semibold text-lg"
                    >
                        {loading ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <Play className="w-5 h-5 fill-current" />}
                        Run Simulation
                    </Button>
                </div>

                {data && (
                    <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4 bg-slate-50 p-6 rounded-xl border border-slate-100">
                            <div className="text-center md:text-left">
                                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Projected Runway</h3>
                                <div className="flex items-baseline gap-2">
                                    <span className={`text-5xl font-extrabold ${data.runway_days < 15 ? 'text-red-500' : 'text-slate-800'}`}>
                                        {data.runway_days}
                                    </span>
                                    <span className="text-lg font-medium text-slate-500">Days Remaining</span>
                                </div>
                            </div>
                            <div className="h-12 w-px bg-slate-200 hidden md:block" />
                            <div className="text-center md:text-right space-y-1">
                                <div className="text-sm font-medium text-slate-500 flex items-center gap-2 justify-center md:justify-end">
                                    Status Level
                                </div>
                                <div className={`text-xl font-bold uppercase tracking-wider px-4 py-1 rounded-full ${data.runway_days < 15 ? 'bg-red-100 text-red-700' : data.runway_days < 25 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                                    {data.runway_days < 15 ? 'CRITICAL' : data.runway_days < 25 ? 'WARNING' : 'SAFE'}
                                </div>
                            </div>
                        </div>

                        <div className="h-[400px] w-full bg-white rounded-xl pt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data.chart_data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorCash" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis
                                        dataKey="day"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#94a3b8' }}
                                        tickFormatter={(val) => `Day ${val}`}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#94a3b8' }}
                                        tickFormatter={(val) => `₹${val}`}
                                    />
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px -2px rgb(0 0 0 / 0.1)', padding: '12px 16px' }}
                                        itemStyle={{ color: '#0F172A', fontWeight: '600' }}
                                        labelStyle={{ color: '#64748B', marginBottom: '4px' }}
                                        formatter={(value) => [`₹${value}`, 'Cash Balance']}
                                        labelFormatter={(label) => `Day ${label}`}
                                    />

                                    <ReferenceLine y={0} stroke="#EF4444" strokeDasharray="3 3" label={{ position: 'insideBottomLeft', value: 'Bankrupt (₹0)', fill: '#EF4444', fontSize: 12, fontWeight: 500 }} />

                                    {/* Warning Zone Reference */}
                                    <ReferenceLine x={15} stroke="#F59E0B" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'Warning Start', fill: '#F59E0B', fontSize: 12 }} />

                                    {/* Critical Zone Reference */}
                                    <ReferenceLine x={25} stroke="#EF4444" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'Critical Start', fill: '#EF4444', fontSize: 12 }} />

                                    <Area
                                        type="monotone"
                                        dataKey="cash"
                                        stroke="#2563EB"
                                        strokeWidth={4}
                                        fillOpacity={1}
                                        fill="url(#colorCash)"
                                        activeDot={{ r: 8, strokeWidth: 0, fill: '#1D4ED8' }}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                )}
            </Card>

            {!data && !loading && (
                <div className="flex flex-col items-center justify-center p-12 text-slate-400 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                    <Activity className="w-16 h-16 mb-4 text-slate-300" />
                    <p className="text-lg font-medium">Select a scenario and click run to see projections.</p>
                </div>
            )}
        </div>
    );
}
