import { useRef } from "react";
import Navbar from "../components/spg/Navbar";
import Hero from "../components/spg/Hero";
import BrandSelector from "../components/spg/BrandSelector";
import VideoGallery from "../components/spg/VideoGallery";
import About from "../components/spg/About";
import OffersContact from "../components/spg/OffersContact";
import Footer from "../components/spg/Footer";
import ReservationModal from "../components/reservation/ReservationModal";

export default function HomePage() {
  const dialog = useRef(null);
  const reserve = () => dialog.current.showModal();

  return (
    <div className="home">
      <Navbar onReserve={reserve} />
      <main>
        <Hero onReserve={reserve} />
        <BrandSelector />
        
        <About />
        <OffersContact />
      </main>
      <Footer />

      <ReservationModal dialogRef={dialog} brandId="the-secret-plate" branchId="kharghar" />
    </div>
  );
}