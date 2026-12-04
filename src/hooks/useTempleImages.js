import { useEffect, useState } from "react";
import { jyotirlingas } from "../data/jyotirlingas.js";

const API = "https://en.wikipedia.org/w/api.php";
let imageRequest;

export function useTempleImages() {
  const [images, setImages] = useState({});

  useEffect(() => {
    let active = true;
    imageRequest ??= fetchTempleImages().catch((error) => {
      imageRequest = undefined;
      throw error;
    });

    imageRequest.then((result) => {
      if (active) setImages(result);
    }).catch((error) => {
      if (active) console.error("Could not load temple photographs:", error);
    });

    return () => { active = false; };
  }, []);

  return images;
}

async function fetchTempleImages() {
  const params = new URLSearchParams({
    action: "query",
    titles: jyotirlingas.map((temple) => temple.wikiTitle).join("|"),
    prop: "pageimages",
    format: "json",
    pithumbsize: "1100",
    redirects: "1",
    origin: "*",
  });
  const response = await fetch(`${API}?${params}`);
  if (!response.ok) throw new Error(`Image lookup failed (${response.status})`);
  const result = await response.json();
  const slugByTitle = new Map(jyotirlingas.map((temple) => [temple.wikiTitle.toLowerCase(), temple.slug]));

  for (const redirect of result.query?.redirects ?? []) {
    const slug = slugByTitle.get(redirect.from.toLowerCase());
    if (slug) slugByTitle.set(redirect.to.toLowerCase(), slug);
  }
  for (const normalized of result.query?.normalized ?? []) {
    const slug = slugByTitle.get(normalized.from.toLowerCase());
    if (slug) slugByTitle.set(normalized.to.toLowerCase(), slug);
  }

  return Object.fromEntries(
    Object.values(result.query?.pages ?? {}).flatMap((page) => {
      const slug = slugByTitle.get(page.title.toLowerCase());
      return slug && page.thumbnail?.source ? [[slug, page.thumbnail.source]] : [];
    }),
  );
}
