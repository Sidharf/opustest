"use client";

import React, { useRef, useEffect, useCallback } from "react";
import { gsap } from "gsap";

interface HeaderProps {
  text: string;
}

const SHUFFLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

const Header: React.FC<HeaderProps> = ({ text }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prevTextRef = useRef(text);

  const animateText = useCallback((newText: string) => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    const chars = newText.split("");
    const charEls: HTMLSpanElement[] = [];

    chars.forEach((char) => {
      const span = document.createElement("span");
      span.className = "char";
      span.textContent = char === " " ? "\u00A0" : char;
      span.style.display = "inline-block";
      container.appendChild(span);
      charEls.push(span);
    });

    gsap.set(charEls, { opacity: 0, y: 40, rotateX: -90 });

    charEls.forEach((el, i) => {
      const originalChar = chars[i];
      if (originalChar === " ") {
        gsap.to(el, { opacity: 1, y: 0, rotateX: 0, duration: 0.1 });
        return;
      }

      let shuffleCount = 0;
      const maxShuffles = 4 + Math.floor(Math.random() * 4);

      const shuffleInterval = setInterval(() => {
        el.textContent =
          SHUFFLE_CHARS[Math.floor(Math.random() * SHUFFLE_CHARS.length)];
        shuffleCount++;
        if (shuffleCount >= maxShuffles) {
          clearInterval(shuffleInterval);
          el.textContent = originalChar;
        }
      }, 40);

      gsap.to(el, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.6,
        delay: i * 0.04,
        ease: "power3.out",
      });
    });
  }, []);

  useEffect(() => {
    animateText(text);
    prevTextRef.current = text;
  }, [text, animateText]);

  return (
    <div className="header-container">
      <h1 className="header-title" ref={containerRef} />
    </div>
  );
};

export default Header;
