'use client'

import * as React from 'react'
import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  React.useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="min-h-screen flex items-center justify-center bg-primary/5 px-4 pt-24">
      <div className="max-w-md w-full bg-white border border-primary/10 rounded-xl p-8 text-center">
        <h1 className="text-3xl font-bold text-primary mb-3">Une erreur est survenue</h1>
        <p className="text-foreground/70 mb-6">Désolé, quelque chose s'est mal passé. Vous pouvez réessayer.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => reset()}
            className="px-5 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Réessayer
          </button>
          <Link
            href="/"
            className="px-5 py-3 rounded-lg border-2 border-primary text-primary hover:bg-primary/5"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </main>
  )
}
