import React from "react";
import { Navbar1 } from "../Shared/Navbar1";
import { ProjectsHero } from "./components/ProjectsHero";
import { ProjectGrid } from "./components/ProjectGrid";
import { Footer7 } from "../Shared/Footer7";

export default function Page() {
  return (
    <div>
      <Navbar1 />
      <ProjectsHero />
      <ProjectGrid />
      <Footer7 />
    </div>
  );
}
