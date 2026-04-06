import "./globals.css";
import { ReactNode } from "react";
import { Open_Sans } from "next/font/google";
import { Header } from "@/layout/Header/Header"; 
import { AppContextProvider } from "@/context/app.context";

const openSans = Open_Sans({
  subsets: ["latin"],
});

export const metadata = {
  title: "my_blog - мой лучший блог",
  description: "Блог о разработке",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className={openSans.className}>
        <AppContextProvider
          github="https://github.com/N1Kos-03?tab=repositories"
        >
          <Header />
          <main className="main">
            {children}
          </main>
        </AppContextProvider>
      </body>
    </html>
  );
}