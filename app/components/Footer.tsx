// app/components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 border-t border-gray-700 mt-10">
      <div className="container mx-auto px-4 py-6 text-center text-sm">
        <p>
          &copy; {new Date().getFullYear()} Manga List Project. All Rights Reserved.
        </p>
        <p className="mt-1">
          Data provided by <a href="https://jikan.moe/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition">Jikan API</a>.
        </p>
      </div>
    </footer>
  );
}