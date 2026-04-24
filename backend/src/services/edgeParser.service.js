import { EDGE_PATTERN } from "../utils/constants.js";

const parseEdge = (edge) => {
  const [from, to] = edge.split("->");
  return { from, to };
};

export const normalizeEdges = (rawData) => {
  const invalidEntries = [];
  const duplicateEdges = [];
  const uniqueEdges = [];
  const seenEdges = new Set();
  const duplicateSeen = new Set();

  for (const item of rawData) {
    const value = String(item ?? "").trim();

    if (!value || !EDGE_PATTERN.test(value)) {
      invalidEntries.push(value);
      continue;
    }

    const { from, to } = parseEdge(value);
    if (from === to) {
      invalidEntries.push(value);
      continue;
    }

    if (seenEdges.has(value)) {
      if (!duplicateSeen.has(value)) {
        duplicateEdges.push(value);
        duplicateSeen.add(value);
      }
      continue;
    }

    seenEdges.add(value);
    uniqueEdges.push({ raw: value, from, to });
  }

  return {
    uniqueEdges,
    invalidEntries,
    duplicateEdges
  };
};
