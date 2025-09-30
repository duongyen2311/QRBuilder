'use client';

import { QRCodeCanvas } from 'qrcode.react';
import { formatCurrency } from '@/lib/utils';

type QRCodeDisplayProps = {
  amount: number;
  size?: number;
};

export default function QRCodeDisplay({ amount, size }: QRCodeDisplayProps) {
  const qrValue = formatCurrency(amount);

  return (
    <QRCodeCanvas
      value={qrValue}
      size={size}
      bgColor={"#ffffff"}
      fgColor={"#1E293B"} // text-primary color
      level={"H"} // High error correction
      includeMargin={true}
    />
  );
}

