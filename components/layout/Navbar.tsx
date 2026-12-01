"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import { navItems, profile } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";

const sectionIds = navItems.map((item) => item.sectionId);

const linkClass = (isActive: boolean) =>
  `rounded-pill px-4 py-2 text-[15px] font-medium transition-colors hover:text-heading ${
    isActive ? "bg-background text-heading" : "text-body"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="pointer-events-none fixed inset-x-0 top-4 z-50">
      <Container>
        <div className="pointer-events-auto relative w-fit max-w-full">
          <div className="flex items-center gap-2 rounded-pill border border-border bg-surface/95 py-2 pl-5 pr-2 shadow-card backdrop-blur md:gap-6">
            <a href="#top" className="flex items-center gap-2 font-semibold text-heading">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-primary" />
              {profile.name}
            </a>

            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex gap-1">
                {navItems.map((item) => (
                  <li key={item.sectionId}>
                    <a
                      href={`#${item.sectionId}`}
                      aria-current={active === item.sectionId ? "true" : undefined}
                      className={linkClass(active === item.sectionId)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              ref={buttonRef}
              type="button"
              className="grid size-11 place-items-center rounded-full text-heading transition-colors hover:bg-background md:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>

          {open && (
            <nav
              id={menuId}
              aria-label="Mobile"
              className="absolute left-0 right-0 top-full mt-2 rounded-card border border-border bg-surface p-2 shadow-card md:hidden"
            >
              <ul className="flex flex-col">
                {navItems.map((item) => (
                  <li key={item.sectionId}>
                    <a
                      href={`#${item.sectionId}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === item.sectionId ? "true" : undefined}
                      className={`flex min-h-11 items-center rounded-card px-4 text-base font-medium hover:text-heading ${
                        active === item.sectionId ? "text-heading" : "text-body"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </Container>
    </header>
  );
}
