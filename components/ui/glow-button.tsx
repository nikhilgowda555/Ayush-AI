"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface GlowButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
}

export const GlowButton = React.forwardRef<HTMLButtonElement, GlowButtonProps>(({ 
  children, 
  className, 
  variant = "primary",
  ...props 
}, ref) => {

  const baseStyles = "relative inline-flex items-center justify-center font-medium transition-all duration-300 outline-none overflow-hidden rounded-full font-heading";
  
  const variants = {
    primary: "bg-white text-black px-8 py-4 text-lg hover:scale-105 active:scale-95",
    secondary: "bg-white/10 text-white backdrop-blur-md border border-white/20 px-8 py-4 text-lg hover:bg-white/20 hover:border-white/40 active:scale-95",
    outline: "border border-white/30 text-white px-6 py-3 hover:bg-white/10 active:scale-95",
    ghost: "text-white/70 hover:text-white px-4 py-2 hover:bg-white/5",
  };

  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {variant === "primary" && (
        <span className="absolute inset-0 z-0 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
      )}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
});

GlowButton.displayName = "GlowButton";
