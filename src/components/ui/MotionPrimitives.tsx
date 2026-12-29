"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = "", delay = 0, y = 22 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionKickerProps {
  label: string;
  index?: string;
  light?: boolean;
  className?: string;
}

export function SectionKicker({
  label,
  index,
  light = false,
  className = "",
}: SectionKickerProps) {
  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <span
        aria-hidden="true"
        className={`inline-block h-px w-8 ${
          light ? "bg-[#003751]/45" : "bg-[#66c289]"
        }`}
      />
      <span
        className={`sv-eyebrow ${
          light ? "text-[#003751]" : "text-[#66c289]"
        }`}
      >
        {label}
      </span>
      {index && (
        <span
          className={`sv-eyebrow ${
            light ? "text-[#425c68]" : "text-[#7997aa]"
          }`}
        >
          / {index}
        </span>
      )}
    </div>
  );
}

interface ArchButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "emerald" | "ice" | "ghost" | "prussian";
  className?: string;
}

export function ArchButton({
  href,
  children,
  variant = "emerald",
  className = "",
}: ArchButtonProps) {
  const styles = {
    emerald:
      "bg-[#42885d] text-white hover:bg-[#35724c] border border-[#42885d] shadow-[0_10px_30px_rgba(66,136,93,0.22)]",
    ice: "bg-[#e9f3f7] text-[#021622] hover:bg-white border border-[#e9f3f7]",
    ghost:
      "bg-[#021622]/35 backdrop-blur-md text-white border border-white/35 hover:border-white hover:bg-white/10",
    prussian:
      "bg-[#003751] text-white hover:bg-[#02273a] border border-[#003751]",
  }[variant];

  return (
    <Link
      href={href}
      className={`group inline-flex h-[54px] items-center justify-between gap-7 rounded-none px-7 text-[12px] font-bold uppercase tracking-[0.12em] transition-all duration-300 hover:-translate-y-0.5 ${styles} ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

