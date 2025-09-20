import React from "react";

const Loading = () => {
  const loading = {
    display: "flex",
    justifyContent: "center",
    alignItems: "start",
    marginTop: "200px",
    fontSize: "1.3em",
  };

  return (
    <div style={loading}>
      <p>Loading.....</p>
    </div>
  );
};

export default Loading;
<h1>Loading....</h1>;
