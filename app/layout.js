
import "./globals.css";
import { Roboto, Montserrat, Open_Sans } from "next/font/google";
import Footer from "./components/footer";
import Header from "./components/header";
import NavBar from "./components/navbar";


/* Polices Google */
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-roboto",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-montserrat",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-open-sans",
});

export const metadata = {
  title: "ElectroTunisie",
  description:
    "Équipez votre maison avec les meilleures marques d'électroménager en Tunisie, au meilleur prix",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        className={`${roboto.variable} ${montserrat.variable} ${openSans.variable}`}
      >
        <Header/>
        <NavBar/>
        <main>{children}</main>
        <Footer/>
      </body>
    </html>
  );
}
