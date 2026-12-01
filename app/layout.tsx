import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SSDC — Sapna Saurabh Dental Clinic, Agra',
  description:
    'SSDC Agra: Ultrasonic scaling & polishing, oral & periodontal surgeries, pyorrhea treatment, painless R.C.T, cosmetic dentistry, implants, bridges, dentures, orthodontics, and digital X-ray near the Taj Mahal.',
  icons: {
    icon: '/images/clinic/ssdc%20logo.jpg',
    apple: '/images/clinic/ssdc%20logo.jpg',
  },
  openGraph: {
    title: 'SSDC — Sapna Saurabh Dental Clinic, Agra',
    description:
      'SSDC Agra: Painless R.C.T, implant dentistry, cosmetic dentistry, orthodontics, digital X-ray, and complete family dental care opposite Pizza Hut, Fatehabad Road.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SSDC — Sapna Saurabh Dental Clinic, Agra',
    description:
      'SSDC Agra: Painless R.C.T, implant dentistry, cosmetic dentistry, orthodontics, digital X-ray, and complete family dental care in Agra.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Syne:wght@700;800&family=Urbanist:wght@600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-white text-stone-900 antialiased selection:bg-[#7B1123] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
