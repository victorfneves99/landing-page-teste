
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = {
 title:"PrimeEstate Premium",
 description:"Imobiliária moderna premium"
};

export default function RootLayout({children}:{children:React.ReactNode}){
 return(
  <html lang="pt-BR">
   <body>
    <Header/>
    {children}
    <Footer/>
   </body>
  </html>
 )
}
