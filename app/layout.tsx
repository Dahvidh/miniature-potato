import type {Metadata} from "next";
import {Cinzel,Plus_Jakarta_Sans} from "next/font/google";
import "./globals.css";
const display=Cinzel({subsets:["latin"],weight:["600","700"],variable:"--font-display"});
const sans=Plus_Jakarta_Sans({subsets:["latin"],weight:["400","500","600","700"],variable:"--font-sans"});
export const metadata:Metadata={title:"Regalium | Play. Compete. Earn.",description:"Discover Regalium, the gaming ecosystem powered by RGLM on Polygon."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={display.variable+" "+sans.variable}><body className="bg-[#0b0914] text-white font-sans antialiased selection:bg-amber-400 selection:text-slate-950">{children}</body></html>}
