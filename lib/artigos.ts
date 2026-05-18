import artigos from "@/data/artigos.json";
import slugify from "slugify";

export const getArtigos = async () => {
  return artigos.map((artigo) => ({
    ...artigo,
    slug: slugify(artigo.titulo, {
      lower: true,
      strict: true,
    }),
  }));
};

export const getArtigoBySlug = async (slug: string) => {
  const artigos = await getArtigos();

  return artigos.find((artigo) => artigo.slug === slug);
};