"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./DeliveryDropdown.module.css";

interface DeliveryDropdownProps {
  trigger: React.ReactNode;
  className?: string;
  menuClassName?: string;
}

export default function DeliveryDropdown({ trigger, className, menuClassName }: DeliveryDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`${styles.dropdown} ${className || ''}`} ref={dropdownRef}>
      <div 
        onClick={(e) => {
          e.preventDefault();
          setIsOpen(!isOpen);
        }} 
        className={styles.triggerWrapper}
      >
        {trigger}
      </div>
      
      {isOpen && (
        <div className={`${styles.menu} ${menuClassName || ''}`}>
          <a href="https://glovoapp.com/it/it/messina/mari-muddichi/" target="_blank" rel="noopener noreferrer" className={styles.menuItem}>
            <span className={styles.icon}>🛵</span> Glovo
          </a>
          <a href="https://www.justeat.it/restaurants-marimuddichi-messina/menu" target="_blank" rel="noopener noreferrer" className={styles.menuItem}>
            <span className={styles.icon}>🛍️</span> Just Eat
          </a>
        </div>
      )}
    </div>
  );
}
