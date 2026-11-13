import React from "react";
import { Navbar1 } from "../Shared/Navbar1";
import { ServicesOffer } from "./components/ServicesOffer";
import { ServicesEstimator } from "./components/ServicesEstimator";
import { Footer7 } from "../Shared/Footer7";

export default function Page() {
  return (
    <div>
      <Navbar1 />
      <ServicesOffer />
      <ServicesEstimator />
      <Footer7 />
    </div>
  );
}
