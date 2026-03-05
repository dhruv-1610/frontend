'use client';

import { useState } from 'react';
import { addTransaction } from '@/api/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Save, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function AddTransaction() {
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [income, setIncome] = useState('');
    const [expense, setExpense] = useState('');
    const [category, setCategory] = useState('');
    const [note, setNote] = useState('');

    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            await addTransaction({
                date,
                income: parseFloat(income) || 0,
                expense: parseFloat(expense) || 0,
                category: category || 'General',
                note
            });
            setStatus('success');
            setIncome('');
            setExpense('');
            setCategory('');
            setNote('');
            setTimeout(() => setStatus('idle'), 3000);
        } catch (err) {
            console.error(err);
            setStatus('error');
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <header className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Add Transaction</h1>
                <p className="text-slate-500">Manually log your daily financial activity.</p>
            </header>

            <Card className="shadow-lg border-0 bg-white">
                <CardHeader>
                    <CardTitle>Transaction Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="date" className="text-slate-600">Date</Label>
                            <Input
                                id="date"
                                type="date"
                                value={date}
                                onChange={e => setDate(e.target.value)}
                                required
                                className="focus:ring-blue-500"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="income" className="text-green-600 font-semibold">Income (₹)</Label>
                                <div className="relative">
                                    <Input
                                        id="income"
                                        type="number"
                                        placeholder="0.00"
                                        value={income}
                                        onChange={e => setIncome(e.target.value)}
                                        className="pl-8 focus:ring-green-500 border-green-200 focus:border-green-500"
                                        min="0"
                                        step="0.01"
                                    />
                                    <span className="absolute left-3 top-2.5 text-green-500">₹</span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="expense" className="text-red-600 font-semibold">Expense (₹)</Label>
                                <div className="relative">
                                    <Input
                                        id="expense"
                                        type="number"
                                        placeholder="0.00"
                                        value={expense}
                                        onChange={e => setExpense(e.target.value)}
                                        className="pl-8 focus:ring-red-500 border-red-200 focus:border-red-500"
                                        min="0"
                                        step="0.01"
                                    />
                                    <span className="absolute left-3 top-2.5 text-red-500">₹</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="category" className="text-slate-600">Category</Label>
                            <Input
                                id="category"
                                placeholder="e.g. Groceries, Delivery, Utilities"
                                value={category}
                                onChange={e => setCategory(e.target.value)}
                                className="focus:ring-blue-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="note" className="text-slate-600">Note (Optional)</Label>
                            <Input
                                id="note"
                                placeholder="Brief details about this transaction"
                                value={note}
                                onChange={e => setNote(e.target.value)}
                                className="focus:ring-blue-500"
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-6 shadow-md transition-all hover:shadow-lg"
                            disabled={status === 'loading'}
                        >
                            {status === 'loading' ? (
                                <span className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</span>
                            ) : (
                                <span className="flex items-center gap-2"><Save className="w-5 h-5" /> Save Transaction</span>
                            )}
                        </Button>

                        {status === 'success' && (
                            <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg border border-green-100">
                                <CheckCircle2 className="w-5 h-5" /> Transaction saved successfully!
                            </div>
                        )}

                        {status === 'error' && (
                            <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
                                <AlertCircle className="w-5 h-5" /> Failed to save transaction.
                            </div>
                        )}
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
