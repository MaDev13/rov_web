"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/constants";
import { useScroll } from "@/hooks/useScroll";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { RovWordmark } from "@/components/ui/rov-wordmark";

export function Navbar() {
  const scrolled = useScroll(40);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-rov-line bg-rov-paper/90 shadow-sm backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <nav className="container-rov flex h-16 items-center justify-between px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
          <Link href="#inicio" className="transition-opacity hover:opacity-80">
            <RovWordmark size="sm" />
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm text-rov-muted transition-colors hover:bg-rov-green-soft hover:text-rov-green"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Button asChild variant="default" size="sm">
              <a href={SITE.appUrl} target="_blank" rel="noopener noreferrer">
                Entrar a la app
              </a>
            </Button>
          </div>

          <button
            className="rounded-full p-2 text-rov-ink hover:bg-rov-green-soft lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menú"
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-rov-ink/30 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 h-full w-[85%] max-w-sm border-l border-rov-line bg-rov-paper p-6 shadow-xl"
            >
              <div className="mb-8 flex items-center justify-between">
                <RovWordmark size="sm" />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full p-2 text-rov-ink hover:bg-rov-green-soft"
                  aria-label="Cerrar menú"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-4 py-3 text-base text-rov-muted transition-colors hover:bg-rov-green-soft hover:text-rov-green"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button asChild variant="default" className="w-full">
                  <a
                    href={SITE.appUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                  >
                    Entrar a la app
                  </a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
