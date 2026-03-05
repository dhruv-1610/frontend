'use client';

import { useState } from 'react';
import { submitVoiceLog } from '@/api/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mic, Square, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function VoiceLogging() {
    const [isRecording, setIsRecording] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
    const [recognition, setRecognition] = useState<any>(null);

    const startRecording = () => {
        if (!('webkitSpeechRecognition' in window)) {
            alert('Speech recognition is not supported in this browser. Please use Chrome.');
            return;
        }

        const SpeechRecognition = (window as any).webkitSpeechRecognition;
        const rec = new SpeechRecognition();

        rec.continuous = false;
        rec.interimResults = true;
        rec.lang = 'en-US';

        rec.onstart = () => {
            setIsRecording(true);
            setTranscript('');
            setStatus('idle');
        };

        rec.onresult = (event: any) => {
            let finalTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    setTranscript(event.results[i][0].transcript);
                }
            }

            if (finalTranscript) {
                setTranscript(finalTranscript);
                processRecording(finalTranscript);
            }
        };

        rec.onerror = (event: any) => {
            console.error('Speech recognition error', event);
            setIsRecording(false);
            setStatus('error');
        };

        rec.onend = () => {
            setIsRecording(false);
        };

        rec.start();
        setRecognition(rec);
    };

    const stopRecording = () => {
        if (recognition) {
            recognition.stop();
        }
        setIsRecording(false);
    };

    const processRecording = async (text: string) => {
        setIsRecording(false);
        setStatus('processing');
        try {
            await submitVoiceLog(text);
            setStatus('success');
            setTimeout(() => {
                setStatus('idle');
                setTranscript('');
            }, 4000);
        } catch (err) {
            console.error(err);
            setStatus('error');
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <header className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Voice Logging</h1>
                <p className="text-slate-500">Fast, hands-free transaction entry powered by AI.</p>
            </header>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-indigo-50 to-blue-50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
                <CardHeader className="text-center pb-2 pt-8">
                    <CardTitle className="text-2xl text-slate-800">Tap & Speak</CardTitle>
                    <CardDescription className="text-base">
                        Try saying: <span className="italic font-medium text-blue-600">"Got 900 and spent 200 on groceries"</span>
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center py-10 space-y-8">
                    {/* Recording Button */}
                    <div className="relative group cursor-pointer z-10" onClick={isRecording ? stopRecording : startRecording}>
                        <div className={`absolute inset-0 rounded-full blur-xl transition-all duration-500 ${isRecording ? 'bg-red-500/40 opacity-100 scale-150 animate-pulse' : 'bg-blue-500/20 opacity-0 group-hover:opacity-100 scale-125'}`} />

                        <button
                            className={`relative z-10 flex items-center justify-center w-32 h-32 rounded-full shadow-2xl transition-all duration-300 transform group-hover:scale-105 border-4 ${isRecording
                                    ? 'bg-red-500 border-red-400 text-white shadow-red-500/50'
                                    : 'bg-blue-600 border-blue-500 text-white shadow-blue-500/50'
                                }`}
                        >
                            {isRecording ? <Square className="w-12 h-12 fill-current" /> : <Mic className="w-16 h-16" />}
                        </button>
                    </div>

                    <div className="text-center min-h-[80px] w-full max-w-md">
                        {isRecording && (
                            <p className="text-red-500 font-medium animate-pulse mb-4">Listening...</p>
                        )}

                        {transcript && (
                            <div className="bg-white/80 backdrop-blur rounded-2xl p-4 shadow-inner border border-white/50 inline-block w-full">
                                <p className="text-slate-700 text-lg font-medium leading-relaxed">
                                    "{transcript}"
                                </p>
                            </div>
                        )}

                        {status === 'processing' && (
                            <div className="flex flex-col items-center justify-center space-y-3 mt-4 text-blue-600">
                                <Loader2 className="w-8 h-8 animate-spin" />
                                <p className="font-medium animate-pulse">Extracting transaction with NLP...</p>
                            </div>
                        )}

                        {status === 'success' && (
                            <div className="flex flex-col items-center justify-center space-y-2 mt-4 text-green-600">
                                <CheckCircle2 className="w-10 h-10 mb-1" />
                                <p className="font-bold text-lg">Transaction logged!</p>
                                <p className="text-sm text-green-700/80">AI successfully parsed your entry.</p>
                            </div>
                        )}

                        {status === 'error' && (
                            <div className="flex flex-col items-center justify-center space-y-2 mt-4 text-red-500">
                                <AlertCircle className="w-8 h-8" />
                                <p className="font-medium">Failed to process voice log.</p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            <div className="bg-amber-50 rounded-lg p-4 border border-amber-200 text-amber-800 flex items-start space-x-3 mt-8 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <p>
                    <strong className="block mb-1">Prototype Note:</strong>
                    Real applications use whisper APIs on the backend. This prototype uses the browser's native Web Speech API to demonstrate the concept without heavy audio file uploads and backend API costs. It requires a supported browser like Google Chrome.
                </p>
            </div>
        </div>
    );
}
