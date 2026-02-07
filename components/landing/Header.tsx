"use client";

import React from "react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { MenuToggleIcon } from "@/components/ui/menu-toggle-icon";
import { useScroll } from "@/lib/use-scroll";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { label: "Product", href: "#product" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Support", href: "#support" },
] as const;

export default function Header() {
  const [open, setOpen] = React.useState(false);
  const scrolled = useScroll(10);

  React.useEffect(() => {
    if (open) {
      // Disable scroll when mobile menu is open
      document.body.style.overflow = "hidden";
    } else {
      // Re-enable scroll
      document.body.style.overflow = "";
    }

    // Cleanup when component unmounts
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={cn(
        "sticky top-0 z-50 w-full border-b border-transparent transition-all duration-300 ease-out",
        {
          "bg-white/50 border-0 backdrop-blur-lg mx-auto max-w-7xl top-2 shadow-sm rounded-md":
            scrolled && !open,
          "bg-background/90": open,
        },
      )}
    >
      <div
        className={cn("w-full mx-auto px-4", {
          "max-w-7xl": scrolled && !open,
        })}
      >
        <nav
          className={cn(
            "flex h-20 w-full items-center justify-between px-4 transition-all duration-300 ease-in",
            {
              "h-16": scrolled,
            },
          )}
        >
          {/* Left: Logo */}
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="text-xl font-bold text-primary hover:opacity-80 transition-opacity"
            >
              Yankhase
            </Link>
            <Badge variant="default" className="hidden sm:flex">
              Beta
            </Badge>
          </div>

          {/* Center: Nav Links - Desktop */}
          <div className="hidden md:flex items-center justify-center gap-2">
            {NAV_ITEMS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={buttonVariants({ variant: "ghost" })}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: CTAs - Desktop */}
          <div className="hidden md:flex items-center gap-8">
            <Button variant="outline" size="md" asChild>
              <Link href="/dashboard/inbox">Log In</Link>
            </Button>
            <Button variant="primary" size="md" asChild>
              <Link href="/dashboard/inbox">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <Button
              size="icon"
              variant="ghost"
              className="h-10 w-10"
              onClick={() => setOpen(!open)}
            >
              <MenuToggleIcon open={open} className="size-5" duration={300} />
            </Button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          className={cn(
            "bg-white dark:bg-gray-50 fixed top-14 right-0 bottom-0 left-0 z-50 flex flex-col overflow-hidden border-y md:hidden",
            {
              block: open,
              hidden: !open,
            },
          )}
        >
          <div className="flex flex-col justify-between h-full p-4">
            <div className="grid gap-y-2">
              {NAV_ITEMS.map((link) => (
                <div key={link.label} className="w-full">
                  <Link
                    href={link.href}
                    className={buttonVariants({
                      variant: "ghost",
                      className: "w-full justify-start",
                    })}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <Button variant="outline" size="md" className="w-full" asChild>
                <Link href="/dashboard/inbox">Log In</Link>
              </Button>
              <Button variant="primary" size="md" className="w-full" asChild>
                <Link href="/dashboard/inbox">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
