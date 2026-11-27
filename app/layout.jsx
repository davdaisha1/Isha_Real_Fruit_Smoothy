import './globals.css';
import { StoreProvider } from '../context/StoreContext';

export const metadata = {
  title: 'Isha — Real Fruit Smoothies',
  description: '100% Real crushed fruit smoothies cold-pressed daily. Zero concentrates, zero added sugar.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
