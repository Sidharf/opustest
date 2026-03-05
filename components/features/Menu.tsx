"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { gsap } from "gsap";
import { menuItems } from "@/data/mock";

interface MenuProps {
  onSelectItem: (headerTitle: string) => void;
}

const Menu: React.FC<MenuProps> = ({ onSelectItem }) => {
  const [open, setOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const prelayerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const animateOpen = useCallback(() => {
    const items = itemRefs.current.filter(Boolean) as HTMLSpanElement[];
    gsap.set(items, { yPercent: 120, rotate: 8 });
    gsap.to(items, {
      yPercent: 0,
      rotate: 0,
      duration: 0.8,
      ease: "power4.out",
      stagger: 0.08,
      delay: 0.2,
    });
  }, []);

  const toggleMenu = useCallback(() => {
    const next = !open;
    setOpen(next);
    if (next) {
      requestAnimationFrame(() => animateOpen());
    }
  }, [open, animateOpen]);

  const handleItemClick = useCallback(
    (headerTitle: string) => {
      onSelectItem(headerTitle);
      setOpen(false);
    },
    [onSelectItem]
  );

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open]);

  return (
    <div className="menu-wrapper">
      <button
        className="menu-toggle"
        onClick={toggleMenu}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        <span>{open ? "Close" : "Menu"}</span>
        <span className={`menu-icon ${open ? "open" : ""}`}>
          <span />
          <span />
          <span />
        </span>
      </button>

      <div
        className={`menu-backdrop ${open ? "open" : ""}`}
        onClick={() => setOpen(false)}
      />

      <div
        ref={prelayerRef}
        className={`menu-prelayer ${open ? "open" : ""}`}
        style={{ background: "#8B6DFF" }}
      />

      <div ref={overlayRef} className={`menu-overlay ${open ? "open" : ""}`}>
        <ul className="menu-list">
          {menuItems.map((item, i) => (
            <li key={item.label} className="menu-item">
              <a
                onClick={(e) => {
                  e.preventDefault();
                  handleItemClick(item.headerTitle);
                }}
                href="#"
              >
                <span
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  style={{ display: "inline-block", willChange: "transform" }}
                >
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Menu;
