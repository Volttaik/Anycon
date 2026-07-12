'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, QrCode, Smartphone } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { SessionData } from '@/components/ConnectPage';

type Props = {
  method: 'qr' | 'pairing';
  onCreated: (data: SessionData) => void;
  onBack: () => void;
};

export default function SessionForm({ method, onCreated, onBack }: Props) {
  const [phone, setPhone] = useState('');
  const [server, setServer] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (method === 'pairing' && !phone.trim()) {
      toast.error('Please enter your phone number');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          method,
          phoneNumber:
            method === 'pairing' ? phone.replace(/\D/g, '') : undefined,
          pairServer: server ? Number(server) : undefined,
        }),
      });

      if (!res.ok) throw new Error('Request failed');
      const result = (await res.json()) as SessionData;
      onCreated(result);
      toast.success('Session created!');
    } catch {
      toast.error('Failed to create session. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="glow-card rounded-2xl bg-card p-7 space-y-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            {method === 'qr' ? (
              <QrCode className="w-5 h-5" />
            ) : (
              <Smartphone className="w-5 h-5" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-[15px]">
              {method === 'qr' ? 'QR Code Login' : 'Pairing Code Login'}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {method === 'qr'
                ? "We'll generate a QR code for you to scan"
                : "We'll send a pairing code to your number"}
            </p>
          </div>
        </motion.div>

        <div className="h-px bg-border" />

        <div className="space-y-5">
          {method === 'pairing' && (
            <div className="space-y-2.5">
              <Label htmlFor="phone" className="text-sm font-medium">
                Phone Number
              </Label>
              <Input
                id="phone"
                placeholder="e.g. 2347012345678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11 bg-secondary/50 rounded-xl text-sm placeholder:text-muted-foreground/60"
              />
              <p className="text-xs text-muted-foreground pl-0.5">
                Include country code, no + sign
              </p>
            </div>
          )}

          <div className="space-y-2.5">
            <Label htmlFor="server" className="text-sm font-medium">
              Server{' '}
              <span className="text-muted-foreground font-normal">
                (optional)
              </span>
            </Label>
            <Select value={server} onValueChange={setServer}>
              <SelectTrigger className="h-11 bg-secondary/50 rounded-xl text-sm">
                <SelectValue placeholder="Auto-select best server" />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    Server {n}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          className="w-full h-11 rounded-xl font-medium text-sm"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Creating Session…
            </>
          ) : (
            'Generate Session'
          )}
        </Button>
      </div>
    </div>
  );
}
