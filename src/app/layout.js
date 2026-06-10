import "./globals.css";

export const metadata = {
  title: "Grocify",
  description: "Online Grocery Delivery",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50">{children}</body>
    </html>
  );
}
