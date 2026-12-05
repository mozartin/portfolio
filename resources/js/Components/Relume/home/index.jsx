import React from "react";
import { Navbar1 } from "../Shared/Navbar1";
import { Header78 } from "./components/Header78";
import { HomeWorks } from "./components/HomeWorks";
import { HomeTemplates } from "./components/HomeTemplates";
import { Layout267 } from "./components/Layout267";
import { Footer7 } from "../Shared/Footer7";

export default function Page() {
  return (
    <div>
      <Navbar1 />
      <Header78 />
      <HomeWorks />
      <HomeTemplates />
      <Layout267 canAnimate />
      <Footer7 />
    </div>
  );
}
