"use client";

import React, { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Squares from "@/components/features/Squares";
import Header from "@/components/features/Header";
import Menu from "@/components/features/Menu";
import SocialMedia from "@/components/features/SocialMedia";

const SnowGlobe = dynamic(() => import("@/components/features/SnowGlobe"), {
  ssr: false,
  loading: () => (
    <div className="snowglobe-wrapper" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.85rem" }}>Loading...</span>
    </div>
  ),
});

export default function Home() {
  const [headerTitle, setHeaderTitle] = useState("Hello World");

  const handleMenuSelect = useCallback((title: string) => {
    setHeaderTitle(title);
  }, []);

  return (
    <div className="page-root">
      <div className="background-layer">
        <Squares
          direction="diagonal"
          speed={0.5}
          squareSize={40}
          borderColor="#450d72"
          hoverFillColor="#6c6b8e"
        />
      </div>

      <div className="content-layer">
        <div className="top-bar">
          <Menu onSelectItem={handleMenuSelect} />
          <Header text={headerTitle} />
          <SocialMedia />
        </div>

        <div className="center-area">
          <SnowGlobe />
        </div>
      </div>
    </div>
  );
}
