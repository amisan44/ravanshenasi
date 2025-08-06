// app/layout.js

import '../styles/globals.css';
import ClientProviders from './ClientProviders';


export const metadata = {
  title: 'سایت من',
  description: 'توضیحات سایت',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <ClientProviders>
          <main className="min-h-screen z-0">
            {children}
          </main>
        </ClientProviders>
      </body>
    </html>
  );
}
