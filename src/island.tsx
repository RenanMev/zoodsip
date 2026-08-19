import React from "react";
import ReactDOM from "react-dom/client";

function Island() {
  return (
    <main>
      <p>zoodsip — ilha</p>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <Island />
  </React.StrictMode>,
);
