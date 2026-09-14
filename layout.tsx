import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata={title:'照见 · 朋友问答卡',description:'Conversations that leave a trace. To be heard. To be seen.',manifest:'/manifest.webmanifest',appleWebApp:{capable:true,title:'照见',statusBarStyle:'black-translucent'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="zh-CN"><body>{children}</body></html>}
