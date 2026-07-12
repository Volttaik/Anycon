'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import MethodSelector from '@/components/MethodSelector';
import SessionForm from '@/components/SessionForm';
import SessionResult from '@/components/SessionResult';

export type SessionData = {
  sessionId: string;
  status: string;
  pairingCode?: string;
  credentials?: string;
  qrUrl?: string;
};

export default function ConnectPage() {
  const [method, setMethod] = useState<'qr' | 'pairing' | null>(null);
  const [session, setSession] = useState<SessionData | null>(null);
  const [step, setStep] = useState<'select' | 'form' | 'result'>('select');

  const handleMethodSelect = (m: 'qr' | 'pairing') => {
    setMethod(m);
    setStep('form');
  };

  const handleSessionCreated = (data: SessionData) => {
    setSession(data);
    setStep('result');
  };

  const handleReset = () => {
    setMethod(null);
    setSession(null);
    setStep('select');
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Ambient glows */}
      <div className="fixed top-[-200px] left-1/2 -translate-x-1/2 w-[900px] h-[700px] rounded-full bg-primary/[0.04] blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-150px] right-[-100px] w-[600px] h-[500px] rounded-full bg-primary/[0.03] blur-[120px] pointer-events-none" />

      <Header />

      <main className="flex-1 flex items-start justify-center px-5 pt-8 pb-16">
        <div className="w-full max-w-[440px]">
          <AnimatePresence mode="wait">
            {step === 'select' && (
              <motion.div
                key="select"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <MethodSelector onSelect={handleMethodSelect} />
              </motion.div>
            )}
            {step === 'form' && method && (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <SessionForm
                  method={method}
                  onCreated={handleSessionCreated}
                  onBack={() => setStep('select')}
                />
              </motion.div>
            )}
            {step === 'result' && session && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <SessionResult
                  session={session}
                  method={method!}
                  onReset={handleReset}
                  onUpdate={setSession}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="text-center py-8 text-muted-foreground text-xs tracking-wide">
        Built by <span className="text-primary/80 font-medium">Devatron</span>
      </footer>
    </div>
  );
}
