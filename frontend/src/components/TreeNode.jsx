const TreeNode = ({ nodeKey, nodeValue }) => {
  const children = Object.entries(nodeValue || {});

  return (
    <li className="tree-node">
      <span className="node-label">{nodeKey}</span>
      {children.length > 0 && (
        <ul className="node-children">
          {children.map(([childKey, childValue]) => (
            <TreeNode key={`${nodeKey}-${childKey}`} nodeKey={childKey} nodeValue={childValue} />
          ))}
        </ul>
      )}
    </li>
  );
};

export default TreeNode;
