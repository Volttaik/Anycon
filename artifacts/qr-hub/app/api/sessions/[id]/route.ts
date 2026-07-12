import { NextRequest, NextResponse } from 'next/server';

const BASE = 'https://connect.quizmi.space';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const res = await fetch(`${BASE}/api/v1/sessions/${id}`);
    const data = await res.json() as Record<string, unknown>;

    return NextResponse.json({
      status: String(data.status ?? 'unknown'),
      pairingCode: data.pairingCode ? String(data.pairingCode) : undefined,
      credentials: data.credentials ? String(data.credentials) : undefined,
      qrUrl: `${BASE}/api/v1/sessions/${id}/qr.png`,
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to get session' },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const res = await fetch(`${BASE}/api/v1/sessions/${id}`, {
      method: 'DELETE',
    });
    return NextResponse.json({ success: res.ok });
  } catch {
    return NextResponse.json(
      { error: 'Failed to delete session' },
      { status: 500 },
    );
  }
}
