import "./globals.css";

export const metadata = {
  title: "MD Mamun Molla Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-black via-gray-900 to-black text-white">
        {children}
      </body>
    </html>
  );
}
