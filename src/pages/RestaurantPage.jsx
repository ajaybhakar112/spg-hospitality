import { useEffect, useRef } from "react";
import { brands } from "../data/restaurantBranches";
import { restaurantContent } from "../data/restaurantContent";
import { secretPlateMenu } from "../data/menus/secretPlateMenu";
import { mantoouMenu } from "../data/menus/mantoouMenu";
import RestaurantNavbar from "../components/restaurant/RestaurantNavbar";
import HeroCarousel from "../components/restaurant/HeroCarousel";
import { SignatureDishes, Ambience } from "../components/restaurant/Sections";
import LiveMusic from "../components/restaurant/LiveMusic";
import MenuSection from "../components/restaurant/MenuSection";
import ReservationForm from "../components/reservation/ReservationForm";
import Footer from "../components/spg/Footer";

const menus = { "the-secret-plate": secretPlateMenu, mantoou: mantoouMenu };

export default function RestaurantPage({ brandId, branchId }) {
  const dialog = useRef(null);
  const brand = brands.find((b) => b.id === brandId);
  const branch = brand.branches.find((b) => b.id === branchId);
  const content = restaurantContent[brandId];
  const live = content.liveMusic?.branches.includes(branchId) ? content.liveMusic : null;
  const reserve = () => dialog.current.showModal();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className={`theme-${brandId}`}>
      <RestaurantNavbar brand={brand} onReserve={reserve} showLive={Boolean(live)} />
      <main>
        <HeroCarousel
          images={content.carousel}
          title={`${brand.name}, ${branch.name}`}
          subtitle={content.tagline}
          onReserve={reserve}
        />
        <SignatureDishes dishes={content.signatureDishes} />
        {live && <LiveMusic data={live} />}
        <Ambience images={content.ambience} />
        <MenuSection menu={menus[brandId]} pages={content.menuPages} />
      </main>
      <Footer />

      <dialog ref={dialog} className="modal">
        <button className="close" onClick={() => dialog.current.close()} aria-label="Close">✕</button>
        <h2>Reserve a Table</h2>
        <ReservationForm brandId={brandId} branchId={branchId} />
      </dialog>
    </div>
  );
}