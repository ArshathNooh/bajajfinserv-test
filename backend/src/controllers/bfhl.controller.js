import { normalizeEdges } from "../services/edgeParser.service.js";
import { buildHierarchies } from "../services/graph.service.js";
import { buildBaseResponse } from "../utils/responseBuilder.js";

export const handleBfhl = (req, res, next) => {
  try {
    const payload = req.body;
    if (!payload || !Array.isArray(payload.data)) {
      return res.status(400).json({
        ...buildBaseResponse(),
        error: "Invalid request. 'data' must be an array."
      });
    }

    const { uniqueEdges, invalidEntries, duplicateEdges } = normalizeEdges(payload.data);
    const { hierarchies, summary } = buildHierarchies(uniqueEdges);

    return res.status(200).json({
      ...buildBaseResponse(),
      hierarchies,
      invalid_entries: invalidEntries,
      duplicate_edges: duplicateEdges,
      summary
    });
  } catch (error) {
    return next(error);
  }
};
