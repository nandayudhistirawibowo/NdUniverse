import { getCollection } from 'astro:content';

export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type LevelVocabulary = {
  word: string;
  translation: string;
  context: string;
};

export async function getAllVocabByLevel(level: CefrLevel): Promise<LevelVocabulary[]> {
  const levelFolder = `${level.toLowerCase()}/`;
  const materials = (await getCollection('englishEveryday'))
    .filter((material) => material.id.startsWith(levelFolder) && material.data.level === level)
    .sort((left, right) => left.id.localeCompare(right.id));

  return materials.flatMap(({ data }) =>
    data.vocab.map(({ word, translation, context }) => ({ word, translation, context })),
  );
}
