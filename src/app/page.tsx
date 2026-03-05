'use client';

import { useEffect, useState } from 'react';
import { getAnalysis } from '@/api/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Activity, CreditCard, Wallet, AlertTriangle, PieChart } from 'lucide-react';

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAnalysis().then(res => {
      setData(res);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="flex h-[50vh] items-center justify-center"><div className="animate-pulse flex items-center gap-2"><Activity className="animate-spin text-blue-600" /><span>Loading financial data...</span></div></div>;
  if (!data) return <div className="text-red-500">Failed to load data. Make sure backend is running.</div>;

  const mockChartData = [
    { name: 'Week 1', income: 1200, expense: 800 },
    { name: 'Week 2', income: 400, expense: 900 },
    { name: 'Week 3', income: 1500, expense: 700 },
    { name: 'Week 4', income: 200, expense: 850 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-slate-500">Your financial overview and runway projection.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg border-0 transform transition-transform hover:scale-105">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-blue-100">Safe Daily Spend</CardTitle>
            <Wallet className="h-4 w-4 text-blue-100" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">₹{data.safe_spend}</div>
            <p className="text-xs text-blue-200 mt-1">Recommended strict limit</p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow border-slate-100 transform transition-transform hover:-translate-y-1 hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Flexible Spend</CardTitle>
            <CreditCard className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-800">₹{data.flexible_spend}</div>
            <p className="text-xs text-slate-500 mt-1">Max safe threshold</p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow border-slate-100 transform transition-transform hover:-translate-y-1 hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Runway Limit</CardTitle>
            <Activity className={`h-4 w-4 ${data.runway_days < 15 ? 'text-red-500' : 'text-green-500'}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${data.runway_days < 15 ? 'text-red-500' : 'text-slate-800'}`}>
              {data.runway_days} <span className="text-lg">days</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">At 0 income</p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow border-slate-100 transform transition-transform hover:-translate-y-1 hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Volatility Score</CardTitle>
            <AlertTriangle className={`h-4 w-4 ${data.volatility_level === 'HIGH' ? 'text-amber-500' : 'text-green-500'}`} />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-800">
              {(data.volatility_score).toFixed(2)}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Level: <span className="font-semibold">{data.volatility_level}</span>
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-7 mt-8">
        <Card className="col-span-7 md:col-span-4 bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle>Income vs Expenses (Monthly)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="income" stroke="#22C55E" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expense" stroke="#EF4444" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-7 md:col-span-3 bg-gradient-to-br from-indigo-900 to-slate-900 text-white shadow-xl border-0 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <PieChart size={200} />
          </div>
          <CardHeader className="relative z-10">
            <CardTitle className="text-indigo-100">AI Financial Insights</CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20 h-full">
              <p className="text-base leading-relaxed text-indigo-50">
                {data.ai_explanation}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
