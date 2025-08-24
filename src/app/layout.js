// src/app/layout.js
import "./globals.css";
import { Analytics } from '@vercel/analytics/react'; 

export const metadata = {
  title: "Manish Khadka - Full Stack Developer",
  description: "Personal portfolio of Manish Khadka, a Full Stack Developer specializing in Java Spring Boot and React.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Favicon and other meta tags can be added here */}
      </head>
      <body className="antialiased">
        {children}
        <Analytics /> {/* Vercel Analytics added here */}
      </body>
    </html>
  );
}