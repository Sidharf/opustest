"use client";

import React from "react";
import { socialItems } from "@/data/mock";

const SocialMedia: React.FC = () => {
  return (
    <div className="social-container">
      {socialItems.map((item) => (
        <a
          key={item.label}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
        >
          {item.label}
        </a>
      ))}
    </div>
  );
};

export default SocialMedia;
