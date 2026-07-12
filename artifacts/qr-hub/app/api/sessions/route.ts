import { NextRequest, NextResponse } from 'next/server';

const BASE = 'https://connect.quizmi.space';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as {
      method: 'qr' | 'pairing';
      phoneNumber?: string;
      pairServer?: number;
    };

    const payload: Record<string, unknown> = { method: body.method };
    if (body.phoneNumber) payload.phoneNumber = body.phoneNumber;
    if (body.pairServer) payload.pairServer = body.pairServer;

    const res = await fetch(`${BASE}/api/v1/sessions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json() as Record<string, unknown>;
    const sessionId = String(data.sessionId ?? '');

    return NextResponse.json({
      sessionId,
      status: String(data.status ?? 'pending'),
      pairingCode: data.pairingCode ? String(data.pairingCode) : undefined,
      qrUrl: sessionId
        ? `${BASE}/api/v1/sessions/${sessionId}/qr.png`
        : undefined,
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to create session' },
      { status: 500 },
    );
  }
}
