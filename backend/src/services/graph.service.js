const buildGraph = (edges) => {
  const adjacency = new Map();
  const parentOf = new Map();
  const nodes = new Set();

  for (const { from, to } of edges) {
    nodes.add(from);
    nodes.add(to);

    if (parentOf.has(to)) {
      continue;
    }

    parentOf.set(to, from);
    if (!adjacency.has(from)) adjacency.set(from, []);
    adjacency.get(from).push(to);
    if (!adjacency.has(to)) adjacency.set(to, []);
  }

  for (const node of nodes) {
    if (!adjacency.has(node)) adjacency.set(node, []);
  }

  for (const [key, children] of adjacency) {
    children.sort((a, b) => a.localeCompare(b));
    adjacency.set(key, children);
  }

  return { adjacency, parentOf, nodes };
};

const findRoots = (nodes, parentOf) => {
  const roots = [...nodes].filter((node) => !parentOf.has(node));
  roots.sort((a, b) => a.localeCompare(b));
  return roots;
};

const buildNestedTree = (root, adjacency) => {
  const walk = (node) => {
    const children = adjacency.get(node) ?? [];
    const branch = {};
    for (const child of children) {
      branch[child] = walk(child);
    }
    return branch;
  };

  return { [root]: walk(root) };
};

const calculateDepth = (root, adjacency) => {
  const walkDepth = (node) => {
    const children = adjacency.get(node) ?? [];
    if (children.length === 0) return 1;

    let best = 0;
    for (const child of children) {
      best = Math.max(best, walkDepth(child));
    }
    return best + 1;
  };

  return walkDepth(root);
};

const collectReachableNodes = (root, adjacency) => {
  const reached = new Set();
  const stack = [root];

  while (stack.length) {
    const current = stack.pop();
    if (reached.has(current)) continue;
    reached.add(current);
    for (const child of adjacency.get(current) ?? []) {
      stack.push(child);
    }
  }

  return reached;
};

const detectAnyCycleInSubgraph = (nodes, adjacency) => {
  const visited = new Set();
  const inStack = new Set();

  const dfs = (node) => {
    visited.add(node);
    inStack.add(node);

    for (const child of adjacency.get(node) ?? []) {
      if (!nodes.has(child)) continue;
      if (!visited.has(child) && dfs(child)) return true;
      if (inStack.has(child)) return true;
    }

    inStack.delete(node);
    return false;
  };

  for (const node of nodes) {
    if (!visited.has(node) && dfs(node)) {
      return true;
    }
  }

  return false;
};

const buildSummary = (hierarchies) => {
  const nonCyclic = hierarchies.filter((item) => !item.has_cycle);
  const cyclic = hierarchies.filter((item) => item.has_cycle);

  let largestTreeRoot = "";
  let largestDepth = -1;

  for (const item of nonCyclic) {
    if (
      item.depth > largestDepth ||
      (item.depth === largestDepth && item.root < largestTreeRoot)
    ) {
      largestDepth = item.depth;
      largestTreeRoot = item.root;
    }
  }

  return {
    total_trees: nonCyclic.length,
    total_cycles: cyclic.length,
    largest_tree_root: largestTreeRoot
  };
};

export const buildHierarchies = (edges) => {
  const { adjacency, parentOf, nodes } = buildGraph(edges);
  if (nodes.size === 0) {
    return {
      hierarchies: [],
      summary: {
        total_trees: 0,
        total_cycles: 0,
        largest_tree_root: ""
      }
    };
  }

  const roots = findRoots(nodes, parentOf);
  const hierarchies = [];
  const covered = new Set();

  for (const root of roots) {
    const groupNodes = collectReachableNodes(root, adjacency);
    for (const node of groupNodes) covered.add(node);

    const hasCycle = detectAnyCycleInSubgraph(groupNodes, adjacency);
    if (hasCycle) {
      hierarchies.push({
        root,
        tree: {},
        has_cycle: true
      });
      continue;
    }

    hierarchies.push({
      root,
      tree: buildNestedTree(root, adjacency),
      has_cycle: false,
      depth: calculateDepth(root, adjacency)
    });
  }

  const remaining = [...nodes].filter((node) => !covered.has(node));
  remaining.sort((a, b) => a.localeCompare(b));

  while (remaining.length > 0) {
    const root = remaining.shift();
    if (covered.has(root)) continue;

    const groupNodes = collectReachableNodes(root, adjacency);
    for (const node of groupNodes) covered.add(node);

    for (let i = remaining.length - 1; i >= 0; i -= 1) {
      if (groupNodes.has(remaining[i])) {
        remaining.splice(i, 1);
      }
    }

    const hasCycle = detectAnyCycleInSubgraph(groupNodes, adjacency);
    if (hasCycle) {
      hierarchies.push({
        root,
        tree: {},
        has_cycle: true
      });
      continue;
    }

    hierarchies.push({
      root,
      tree: buildNestedTree(root, adjacency),
      has_cycle: false,
      depth: calculateDepth(root, adjacency)
    });
  }

  const summary = buildSummary(hierarchies);
  return { hierarchies, summary };
};
