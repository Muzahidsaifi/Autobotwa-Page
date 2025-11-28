"use client";

import { useState } from "react";
import styles from "./Nav.module.css";
import { HiMenu, HiX } from "react-icons/hi";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <div className={styles.logo}>MyBrand</div>

        <ul className={styles.navLinks}>
          <li><a href="#hero">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
        </ul>

        <button 
          className={styles.menuIcon} 
          onClick={() => setOpen(true)}
        >
          <HiMenu />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${open ? styles.open : ""}`}>
        
        {/* CLOSE BUTTON INSIDE MOBILE MENU */}
        <button 
          className={styles.closeIcon}
          onClick={() => setOpen(false)}
        >
          <HiX />
        </button>

        <a onClick={() => setOpen(false)} href="#hero">Home</a>
        <a onClick={() => setOpen(false)} href="#features">Features</a>
        <a onClick={() => setOpen(false)} href="#pricing">Pricing</a>
        <a onClick={() => setOpen(false)} href="#testimonials">Testimonials</a>
      </div>
    </nav>
  );
}
