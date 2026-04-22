// app/layout.tsx
import "./globals.css";
// Impor dari folder components
import Header from "./components/Header"; 
import Footer from "./components/Footer"; 

export const metadata = {
  title: "Manga List | Jikan API",
  description: "Daftar manga dari Jikan API",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* Gunakan 'flex flex-col min-h-screen' pada body 
        untuk memastikan layout selalu setinggi layar.
      */}
      <body className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-800 transition-colors duration-300">
        
        <Header />
        
        {/* Main content menggunakan 'flex-grow' agar mengambil sisa ruang 
          dan mendorong Footer ke bawah. 
        */}
        <main className="container mx-auto px-4 py-8 flex-grow">
          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg transition-colors duration-300">
            {children}
          </div>
        </main>
        
        <Footer />
        
      </body>
    </html>
  );
}