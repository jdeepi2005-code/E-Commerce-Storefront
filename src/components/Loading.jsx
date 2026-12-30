import React from "react";
function Loading() {
  return (
    <div className="loading-state" role="status">
      <span className="spinner" />
      <p>Finding something lovely for you...</p>
    </div>
  );
}

export default Loading;
