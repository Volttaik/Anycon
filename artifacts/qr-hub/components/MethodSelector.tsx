'use client';

import { motion } from 'framer-motion';
import { QrCode, Smartphone, ChevronRight } from 'lucide-react';

type Props = {
  onSelect: (method: 'qr' | 'pairing') => void;
};

export default function MethodSelector({ onSelect }: Props) {
  return (
    <div className="space-y-3">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Connect WhatsApp</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Choose how you&apos;d like to link your account
        </p>
      </div>
      <div className="space-y-3">
        <OptionCard
          icon={<QrCode className="w-5 h-5" />}
          title="Scan QR Code"
          description="Open WhatsApp and scan the code to link instantly"
          onClick={() => onSelect('qr')}
          delay={0}
        />
        <OptionCard
          icon={<Smartphone className="w-5 h-5" />}
          title="Use Pairing Code"
          description="Enter your phone number and get a code to type into WhatsApp"
          onClick={() => onSelect('pairing')}
          delay={0.08}
        />
      </div>
    </div>
  );
}

function OptionCard({
  icon,
  title,
  description,
  onClick,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        onClick={onClick}
        className="glow-card w-full text-left rounded-2xl bg-card p-5 transition-all duration-300 group cursor-pointer"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary/15 transition-colors duration-300">
            {icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-[15px] mb-0.5">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-300 shrink-0" />
        </div>
      </button>
    </motion.div>
  );
}
