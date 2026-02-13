import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { ReactNode } from "react";

export const metadata = {
  title: "Abhinav Portfolio",
  description: "Here you found my projects and about me and contact me in any use."
};

export default function RootLayout ({ children }:{ children: ReactNode }) {
return(
  <html lang="en">
    <head>
      <link rel="icon" href="/logo.png" />
    </head>
    <body suppressHydrationWarning={true}>
      <div className="">
        <Navbar/>
        <main>
          {children}
        </main>
        <Footer/>
      </div>
    </body>
  </html>
)
}