// src/src/App.tsx
import React from "react";
import { ScanningLoader } from "./ScanningLoader"; // named export

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <ScanningLoader />
    </div>
  );
}

export default App;
