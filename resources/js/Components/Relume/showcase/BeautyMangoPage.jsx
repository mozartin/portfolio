import React, { useState } from "react";
import { Navbar1 } from "../Shared/Navbar1";
import { BeautyMangoHero } from "./components/BeautyMangoHero";
import { BeautyMangoTechAndFeatures } from "./components/BeautyMangoTechAndFeatures";
import { BeautyMangoGallery } from "./components/BeautyMangoGallery";
import { Footer7 } from "../Shared/Footer7";

export default function BeautyMangoPage() {
  const [canAnimate, setCanAnimate] = useState({
    techAndFeatures: true,
    gallery: false,
  });

  const handleAnimationComplete = (section) => {
    if (section === "techAndFeatures") {
      setCanAnimate((prev) => ({ ...prev, gallery: true }));
    }
  };

  return (
    <div>
      <Navbar1 />
      <BeautyMangoHero />
      <BeautyMangoTechAndFeatures
        canAnimate={canAnimate.techAndFeatures}
        onAnimationComplete={() => handleAnimationComplete("techAndFeatures")}
      />
      <BeautyMangoGallery
        canAnimate={canAnimate.gallery}
        onAnimationComplete={() => {}}
      />
      <Footer7 />
    </div>
  );
}
