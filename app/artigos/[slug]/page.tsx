import { getArtigoBySlug, getArtigos } from "@/lib/artigos";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export const dynamic = "force-static";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const artigos = await getArtigos();

  return artigos.map((artigo) => ({
    slug: artigo.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const artigo = await getArtigoBySlug(slug);

  if (!artigo) {
    return {
      title: "Artigo não encontrado",
    };
  }

  return {
    title: artigo.titulo,
    description: artigo.descricao,
  };
}

export default async function ArtigoPage({
  params,
}: Props) {
  const { slug } = await params;

  const artigo = await getArtigoBySlug(slug);

  if (!artigo) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <article className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">
        <h1 className="text-4xl font-bold">
          {artigo.titulo}
        </h1>

        <div className="mt-4 text-sm text-gray-500">
          <p>Autor: {artigo.autor}</p>
          <p>Data: {artigo.data}</p>
        </div>

        <p className="mt-8 text-lg leading-8 text-gray-700">
          {artigo.conteudo}
        </p>
      </article>
    </main>
  );
}