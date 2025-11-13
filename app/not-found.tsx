import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-primary/5 px-4 pt-24">
      <div className="max-w-md w-full bg-white border border-primary/10 rounded-xl p-8 text-center">
        <h1 className="text-4xl font-bold text-primary mb-3">Page introuvable</h1>
        <p className="text-foreground/70 mb-6">La page que vous cherchez n'existe pas ou a été déplacée.</p>
        <Link href="/" className="px-5 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
          Retour à l'accueil
        </Link>
      </div>
    </main>
  )
}
