import "./globals.css";

export const metadata = {
  title: "Membership Portal",
  description: "Membership Portal production SaaS application for membership-portal.local.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="no">
      <body>{children}</body>
    </html>
  );
}

