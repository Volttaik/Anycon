'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Copy,
  Check,
  RefreshCw,
  RotateCcw,
  Loader2,
  Trash2,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { SessionData } from '@/components/ConnectPage';

type Props = {
  session: SessionData;
  method: 'qr' | 'pairing';
  onReset: () => void;
  onUpdate: (data: SessionData) => void;
};

export default function SessionResult({
  session,
  method,
  onReset,
  onUpdate,
}: Props) {
  const [copied, setCopied] = useState<string | null>(null);
  const [polling, setPolling] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [qrKey, setQrKey] = useState(0);

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    toast.success(`${label} copied to clipboard`);
    setTimeout(() => setCopied(null), 2000);
  };

  const pollStatus = useCallback(async () => {
    setPolling(true);
    try {
      const res = await fetch(`/api/sessions/${session.sessionId}`);
      if (!res.ok) throw new Error('Failed');
      const data = (await res.json()) as Partial<SessionData>;
      onUpdate({ ...session, ...data });
      if (data.credentials) toast.success('Connected! Credentials ready.');
    } catch {
      toast.error('Failed to check status');
    } finally {
      setPolling(false);
    }
  }, [session, onUpdate]);

  useEffect(() => {
    if (session.status === 'connected' || session.credentials) return;
    const interval = setInterval(pollStatus, 5000);
    return () => clearInterval(interval);
  }, [session.status, session.credentials, pollStatus]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await fetch(`/api/sessions/${session.sessionId}`, { method: 'DELETE' });
      toast.success('Session terminated');
      onReset();
    } catch {
      toast.error('Failed to delete session');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="glow-card rounded-2xl bg-card overflow-hidden">
        {/* Header */}
        <div className="px-7 pt-6 pb-4 flex items-center justify-between">
          <h3 className="font-semibold text-[15px]">Session Details</h3>
          <StatusBadge status={session.status} />
        </div>

        <div className="px-7 pb-6 space-y-5">
          <CopyField
            label="Session ID"
            value={session.sessionId}
            copied={copied === 'Session ID'}
            onCopy={() => copyText(session.sessionId, 'Session ID')}
          />

          {session.pairingCode && (
            <div className="space-y-2">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Pairing Code
              </span>
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => copyText(session.pairingCode!, 'Pairing Code')}
                className="w-full rounded-xl bg-primary/[0.08] border border-primary/20 px-4 py-4 flex items-center justify-between group hover:bg-primary/[0.12] transition-colors duration-200"
              >
                <span className="text-2xl font-bold tracking-[0.35em] text-primary font-mono">
                  {session.pairingCode}
                </span>
                {copied === 'Pairing Code' ? (
                  <Check className="w-4 h-4 text-green-400 shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-primary/50 group-hover:text-primary transition-colors shrink-0" />
                )}
              </motion.button>
            </div>
          )}

          {method === 'qr' && session.qrUrl && !session.credentials && (
            <QRSection
              qrUrl={session.qrUrl}
              qrKey={qrKey}
              onRefresh={() => setQrKey((k) => k + 1)}
            />
          )}

          {session.credentials && (
            <CopyField
              label="Session Credentials"
              value={session.credentials}
              copied={copied === 'Credentials'}
              onCopy={() => copyText(session.credentials!, 'Credentials')}
              mono
            />
          )}
        </div>

        {/* Action bar */}
        <div className="border-t border-border px-7 py-4 flex gap-3">
          <Button
            variant="secondary"
            className="flex-1 h-10 rounded-xl text-sm"
            onClick={pollStatus}
            disabled={polling}
          >
            {polling ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4 mr-2" />
            )}
            Refresh Status
          </Button>
          <Button
            variant="secondary"
            className="h-10 w-10 rounded-xl p-0 text-destructive hover:text-destructive"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      <Button
        variant="ghost"
        className="w-full h-11 rounded-xl text-sm text-muted-foreground hover:text-foreground"
        onClick={onReset}
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        Start New Session
      </Button>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isConnected = status === 'connected';
  const isPending = status === 'pending' || status === 'waiting';

  return (
    <Badge
      variant="outline"
      className={`rounded-lg text-xs font-medium px-2.5 py-0.5 ${
        isConnected
          ? 'bg-green-500/10 text-green-400 border-green-500/20'
          : isPending
            ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
            : 'bg-muted text-muted-foreground border-border'
      }`}
    >
      <span
        className={`inline-block w-1.5 h-1.5 rounded-full mr-1.5 ${
          isConnected
            ? 'bg-green-400'
            : isPending
              ? 'bg-yellow-400 animate-pulse'
              : 'bg-muted-foreground'
        }`}
      />
      {status}
    </Badge>
  );
}

function CopyField({
  label,
  value,
  copied,
  onCopy,
  mono,
}: {
  label: string;
  value: string;
  copied: boolean;
  onCopy: () => void;
  mono?: boolean;
}) {
  return (
    <div className="space-y-2">
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
      <button
        onClick={onCopy}
        className="w-full flex items-center gap-3 rounded-xl bg-secondary/60 px-4 py-3 group hover:bg-secondary transition-colors duration-200 text-left"
      >
        <span
          className={`flex-1 text-sm truncate ${mono ? 'font-mono text-xs' : ''}`}
        >
          {value}
        </span>
        {copied ? (
          <Check className="w-4 h-4 text-green-400 shrink-0" />
        ) : (
          <Copy className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
        )}
      </button>
    </div>
  );
}

function QRSection({
  qrUrl,
  qrKey,
  onRefresh,
}: {
  qrUrl: string;
  qrKey: number;
  onRefresh: () => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          QR Code
        </span>
        <button
          onClick={onRefresh}
          className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
          Refresh
        </button>
      </div>
      <div className="rounded-xl overflow-hidden bg-white p-4 flex items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={qrKey}
          src={`${qrUrl}?t=${qrKey}`}
          alt="WhatsApp QR Code"
          className="w-48 h-48 object-contain"
        />
      </div>
      <p className="text-xs text-muted-foreground text-center">
        Scan with WhatsApp to connect
      </p>
    </div>
  );
}
