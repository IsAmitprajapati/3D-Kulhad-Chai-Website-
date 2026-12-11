import { Yatra_One, Poppins, Kalam } from "next/font/google";
import "./globals.css";

const display = Yatra_One({ weight: "400", subsets: ["latin", "devanagari"], variable: "--f-display" });
const body = Poppins({ weight: ["300", "400", "500", "600", "700"], subsets: ["latin"], variable: "--f-body" });
const hand = Kalam({ weight: ["400", "700"], subsets: ["latin", "devanagari"], variable: "--f-hand" });

export const metadata = {
  title: "Kulhad Chai — Mitti ki Khushboo, Chai ka Jaadu",
  description:
    "From the potter's wheel to your hands: the whole story of kulhad chai, told in 3D and motion.",
};

export const viewport = {
  themeColor: "#2b160c",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
