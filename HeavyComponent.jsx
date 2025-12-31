import React from "react";

const HeavyComponent = () => {
  console.log("🔥 Heavy Component Rendered");

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Heavy Component</h3>
      <p>This component should render only once.</p>
    </div>
  );
};

export default React.memo(HeavyComponent);
