import React, { useState } from "react";
import { Navbar1 } from "../Shared/Navbar1";
import { PamPamHero } from "./components/PamPamHero";
import { PamPamTechAndFeatures } from "./components/PamPamTechAndFeatures";
import { PamPamGallery } from "./components/PamPamGallery";
import { Footer7 } from "../Shared/Footer7";

export default function PamPamPage() {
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
      <PamPamHero />
      <PamPamTechAndFeatures
        canAnimate={canAnimate.techAndFeatures}
        onAnimationComplete={() => handleAnimationComplete("techAndFeatures")}
      />
      <PamPamGallery
        canAnimate={canAnimate.gallery}
        onAnimationComplete={() => {}}
      />
      <Footer7 />
    </div>
  );
}
