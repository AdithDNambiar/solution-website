import "./globals.css";

export const metadata = {
  title: "Solution | Tuition centre and Edutech",
  description:
    "Solution is a modern tuition centre in Pariyaram, Kannur offering quality academic support, expert mentoring, and technology-driven learning for students.",
  keywords: [
    "tuition centre in Taliparamba",
    "best tuition centre",
    "tuition centre in pariyaram",
    "tuition centre in kannur",
    "school tuition Kerala",
    "maths tuition Taliparamba",
    "science tuition centre",
    "Solution tuition centre",
  ],
  icons: {
    icon: "/sol_ico.png",
    shortcut: "/sol_ico.png",
    apple: "/sol_ico.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}