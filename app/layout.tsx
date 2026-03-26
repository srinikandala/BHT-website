import "./globals.css";
export const metadata = {
  title: "Basic Health Tech",
  description:
    "Basic Health Tech builds AI agentic workflow systems for front office and back office automation in medical practices",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
