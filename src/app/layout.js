import "./globals.css";

export const metadata = {
  title: "SettleFlow | Milestone workflow demo",
  description:
    "SettleFlow is an illustrative milestone agreement demo. The Soroban escrow contract is not deployed; funding and settlement are disabled.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-surface font-body-md text-on-surface antialiased">
        <div
          role="status"
          className="sticky top-0 z-[100] w-full bg-amber-100 px-4 py-2 text-center text-sm font-medium text-amber-950"
        >
          Demo only: dashboard records are illustrative sample data. No Soroban
          escrow contract is deployed; funding and settlement are disabled.
        </div>
        {children}
      </body>
    </html>
  );
}
