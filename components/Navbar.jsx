"use client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScrolled(window.scrollY > 50);
    });
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 ${scrolled ? "bg-black/70 backdrop-blur-lg" : ""}`}
    >
      <div className="flex justify-between p-5 max-w-6xl mx-auto">
        <h1 className="font-bold">Mamun.dev</h1>
        <div className="space-x-4">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}
