// import { CartProvider } from '@/context/CartContext'

import Header from "@/components/common/header/page";
import Footer from "@/components/common/footer/page";
// import { Provider } from 'react-redux';
// import { store } from '@/store';
import "./globals.css";
import Providers from "./Providers";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata = {
  title: 'Kripetals - Handmade Satin Ribbon Flowers & Crochet Products',
  description: 'Beautiful handcrafted satin ribbon flowers, crochet items, and mandala designs. Unique handmade decorative pieces for every occasion.',
  keywords: 'satin ribbon flowers, crochet products, mandala art, handmade crafts'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
       <body className="min-h-screen bg-gray-50">
        {/* <CartProvider> */}
          <Providers>
          <div className="flex flex-col min-h-screen">
            <Header/>
            <main className="flex-grow">
              {children}
            </main>
            <Footer/>
          </div>
          </Providers>
        {/* </CartProvider> */}
      </body>
    </html>
  );
}
