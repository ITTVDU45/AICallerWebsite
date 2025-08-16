import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 py-10 text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="text-sm">© {new Date().getFullYear()} KI-Caller</p>
        <nav className="flex gap-6 text-sm">
          <Link href="/legal/impressum" className="hover:text-white">Impressum</Link>
          <Link href="/legal/datenschutz" className="hover:text-white">Datenschutz</Link>
        </nav>
      </div>
    </footer>
  );
}


