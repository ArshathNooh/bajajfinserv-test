import TreeNode from "./TreeNode";

const HierarchyCard = ({ item }) => {
  if (item.has_cycle) {
    return (
      <article className="result-card cycle-card">
        <h3>Root: {item.root}</h3>
        <p className="cycle-text">Cycle detected. Tree expansion skipped.</p>
      </article>
    );
  }

  const [rootKey, rootValue] = Object.entries(item.tree)[0] || [];

  return (
    <article className="result-card">
      <div className="card-head">
        <h3>Root: {item.root}</h3>
        <span className="depth-pill">Depth: {item.depth}</span>
      </div>
      <ul className="tree-root">
        <TreeNode nodeKey={rootKey} nodeValue={rootValue} />
      </ul>
    </article>
  );
};

export default HierarchyCard;
