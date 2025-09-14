import { Jost } from "next/font/google";
import "./globals.css";
import Header from "./sections/Header";
import Footer from "./sections/Footer";

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "700"], 
});



export const metadata = {
  title: "nexttask",
  description: "Built by dev paul",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={jost.className}
      >
        <Header />
        <main>{children}</main>
        <Footer/>
      </body>
    </html>
  );
}
