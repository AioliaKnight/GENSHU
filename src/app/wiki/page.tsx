import type { Metadata } from "next";
import { getPublicKnowledgeCatalog } from "@/lib/data/knowledgeGraphIndex";
import { WikiEncyclopediaClient } from "@/components/wiki/WikiEncyclopediaClient";

export const metadata: Metadata = {
  title: "玄樞公開典籍知識圖譜百科 · 83 紫微格局・14 主星・12 宮位・28 星宿 | GENSHU",
  description:
    "GENSHU 玄樞公開命理知識圖譜：收錄 83 條紫微斗數古典格局（成格、破格與救應）、14 主星原典、十二宮心法、六大人生專論軸線與二十八宿擇吉典籍。",
};

export default function WikiPage() {
  const catalog = getPublicKnowledgeCatalog();
  return <WikiEncyclopediaClient catalog={catalog} />;
}
