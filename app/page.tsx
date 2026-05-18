import Link from "next/link";
import { getArtigos } from "@/lib/artigos";

export const dynamic = "force-static";

export default async function HomePage() {
  const artigos = await getArtigos();

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="mb-8 text-center text-4xl font-bold">
        Blog Next.js
      </h1>

      <div className="mx-auto max-w-3xl space-y-6">
        {artigos.map((artigo) => (
          <article
            key={artigo.id}
            className="rounded-xl bg-white p-6 shadow"
          >
            <h2 className="text-2xl font-bold">
              {artigo.titulo}
            </h2>

            <p className="mt-2 text-gray-600">
              {artigo.descricao}
            </p>

            <div className="mt-4 text-sm text-gray-500">
              <p>Autor: {artigo.autor}</p>
              <p>Data: {artigo.data}</p>
            </div>

            <Link
              href={`/artigos/${artigo.slug}`}
              className="mt-4 inline-block text-blue-600 hover:underline"
            >
              Ler artigo
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}