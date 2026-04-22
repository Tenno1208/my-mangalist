import "./globals.css";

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
    <html lang="id">
      <body className="bg-gray-100 text-gray-900">
        <header className="bg-blue-600 text-white p-4 text-center text-2xl font-bold">
          📚 Manga List
        </header>
        <main className="p-6 max-w-6xl mx-auto">{children}</main>
      </body>
    </html>
  );
}
