"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type MotionDivProps = HTMLMotionProps<"div"> & { className?: string };

const MotionDiv = forwardRef<HTMLDivElement, MotionDivProps>(
  ({ className, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={cn(className)}
        {...props}
      />
    );
  }
);

MotionDiv.displayName = "MotionDiv";
export default MotionDiv;
