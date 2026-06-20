export const metadata = {
  title: "PARAMORA — Pharmacy Supplier Portal",
  description:
    "Ordering platform connecting a pharmaceutical wholesaler to its pharmacies: smart catalog, real-time negotiated pricing, order tracking and warehouse control.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
