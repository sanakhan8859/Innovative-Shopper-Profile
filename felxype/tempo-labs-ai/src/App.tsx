import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ShopperProfile from "./components/shopper/ShopperProfile";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<ShopperProfile />} />
        </Routes>
      </>
    </Suspense>
  );
}

export default App;
