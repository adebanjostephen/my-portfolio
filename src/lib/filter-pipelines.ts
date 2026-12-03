import type { Pipeline } from "../../_data/data";

const COLAB_PREFIX = "https://colab.research.google.com/";
const NOTEBOOK_PREFIX = "/jupyter-notebook/";

/**
 * Filters a pipelines array:
 * - Keeps rows whose url is a Colab link or a local Jupyter notebook file.
 * - Drops later duplicates by url or title (first kept wins).
 */
export function filterPipelines(pipelines: Pipeline[]): Pipeline[] {
  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  const result: Pipeline[] = [];

  for (const p of pipelines) {
    if (typeof p.url !== "string") {
      continue;
    }

    const isColab = p.url.startsWith(COLAB_PREFIX);
    const isNotebook = p.url.startsWith(NOTEBOOK_PREFIX);

    if (!isColab && !isNotebook) {
      continue;
    }

    if (seenUrls.has(p.url) || seenTitles.has(p.title)) {
      continue;
    }

    seenUrls.add(p.url);
    seenTitles.add(p.title);
    result.push(p);
  }

  return result;
}
