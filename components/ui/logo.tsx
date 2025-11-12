'use client'

import Link from 'next/link';
import Image from 'next/image';
import logo from '@/public/images/logo.svg';

export default function Logo() {
  return (
    <Link href="/" className="inline-flex shrink-0" aria-label="Rentaflex">
      {/* Adjusted dimensions for better aspect ratio */}
      <Image src={logo} alt="Rentaflex Logo" width={100} height={40} />
    </Link>
  );
}
