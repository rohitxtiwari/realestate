export default function Footer() {
  return (
    <footer className="border-t border-ink/10 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between gap-4 text-sm text-ink/60">
        <p className="font-display text-lg text-ink">Bhoomi</p>
        <p>A calmer way to find a home across India.</p>
        <p>&copy; {new Date().getFullYear()} Bhoomi Property Portal</p>
      </div>
    </footer>
  );
}
