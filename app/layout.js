import "./globals.css";
import Navbar from "./components/Navbar";


export const metadata = {
  title: "Informational Website",
  description: "Built with React and Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}

      </body>
    </html>
  );
}
