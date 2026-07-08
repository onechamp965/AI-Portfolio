/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Navigation from "./components/Navigation";
import GalaxyBackground from "./components/GalaxyBackground";
import Hero from "./components/Hero";
import StellarProfile from "./components/StellarProfile";
import Missions from "./components/Missions";
import AIAssistant from "./components/AIAssistant";
import TransmissionLogs from "./components/TransmissionLogs";
import TechCluster from "./components/TechCluster";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { LanguageProvider } from "./context/LanguageContext";

export default function App() {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#020617] text-white overflow-x-hidden selection:bg-[#00D9FF]/20 selection:text-[#00D9FF]">
        {/* Interactive Space Background Layer */}
        <GalaxyBackground />

        {/* Floating Dashboard Navigation */}
        <Navigation />

        {/* Primary Content Scroll Stack */}
        <main className="relative z-10">
          {/* Section 1: Hero Command Center */}
          <Hero />

          {/* Section 2: Stellar Profile */}
          <StellarProfile />

          {/* Section 4: Missions Showcase */}
          <Missions />

          {/* Section 5: Real-time AI Assistant Command Console */}
          <AIAssistant />

          {/* Section 6: Transmission Logs Technical Articles */}
          <TransmissionLogs />

          {/* Section 7: Tech Cluster Matrix */}
          <TechCluster />

          {/* Section 8: Uplink Terminal */}
          <Contact />
        </main>

        {/* Minimal System Footer */}
        <Footer />
      </div>
    </LanguageProvider>
  );
}


