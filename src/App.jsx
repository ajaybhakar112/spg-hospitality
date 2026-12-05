import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import RestaurantPage from "./pages/RestaurantPage";

function NotFound() {
  return (
    <main className="section center">
      <h2>Page not found.</h2>
      <Link className="btn btn-gold" to="/">Back to Home</Link>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/the-secret-plate/kharghar"
          element={<RestaurantPage key="sp" brandId="the-secret-plate" branchId="kharghar" />} />
        <Route path="/mantoou/belapur"
          element={<RestaurantPage key="mantoou" brandId="mantoou" branchId="belapur" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}