import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = localFont({
  src: "./Geist-Regular.ttf",
  variable: "--font-geist-sans",
  weight: "100 900"
});

// const geistMono = localFont({
//   src: "./fonts/GeistmonoVF.woff",
//   variable: "--font-geist-mono",
//   weight: "100 900"
// });

export const metadata = {
  title: "Bitlinks - trusted URL shortner",
  description: "Bitlinks helps you shorten your Urls easily",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} antialiased bg-cyan-50`} 
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
