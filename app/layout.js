import './globals.css';

export const metadata = {
  title: 'Rural Health Connect',
  description: 'Find primary care and telehealth in rural shortage areas',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-sky-50">{children}</body>
    </html>
  );
}
