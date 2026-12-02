"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronRight,
  Folder,
  Home,
  LayoutGrid,
  Mail,
  Menu,
  Settings,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Team", href: "/team", icon: UsersRound },
  { label: "Services", href: "/services", icon: LayoutGrid },
  { label: "Projects", href: "/projects", icon: Folder },
  { label: "Process", href: "/process", icon: Settings },
  { label: "Contacts", href: "/contact", icon: Mail },
];

const MENU_CLOSE_ANIMATION_MS = 320;
const MENU_UNMOUNT_DELAY_MS = 360;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const previousPathname = useRef(pathname);

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (navigationTimer.current) clearTimeout(navigationTimer.current);
    closeTimer.current = null;
    navigationTimer.current = null;
    setMenuMounted(true);
    setMenuOpen(true);
  };

  const closeMenu = useCallback(() => {
    setMenuOpen(false);

    if (closeTimer.current) clearTimeout(closeTimer.current);
    const unmountDelay = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
      ? 0
      : MENU_UNMOUNT_DELAY_MS;
    closeTimer.current = setTimeout(() => {
      setMenuMounted(false);
      closeTimer.current = null;
    }, unmountDelay);
  }, []);

  const handleNavigationClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!menuOpen) return;

      const modifiedClick =
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey;

      if (modifiedClick) {
        closeMenu();
        return;
      }

      event.preventDefault();
      closeMenu();

      if (href === pathname) return;

      if (navigationTimer.current) clearTimeout(navigationTimer.current);
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const delay = reducedMotion ? 0 : MENU_CLOSE_ANIMATION_MS + 20;

      navigationTimer.current = setTimeout(() => {
        navigationTimer.current = null;
        router.push(href);
      }, delay);
    },
    [closeMenu, menuOpen, pathname, router],
  );

  useEffect(() => {
    if (previousPathname.current === pathname) return;

    previousPathname.current = pathname;
    if (menuMounted) closeMenu();
  }, [pathname, menuMounted, closeMenu]);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (navigationTimer.current) clearTimeout(navigationTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      ) {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen, closeMenu]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-start justify-between px-5 pt-4 sm:px-8 sm:pt-6">
      <Link
        href="/"
        onClick={(event) => handleNavigationClick(event, "/")}
        aria-label="SkyOzark home"
        className="group mt-1 inline-flex flex-col text-ivory"
      >
        <span className="font-serif text-xl leading-none tracking-wide transition-colors group-hover:text-bronze sm:text-2xl">
          SkyOzark
        </span>
        <span className="mt-1.5 text-[7px] font-semibold uppercase tracking-[0.26em] text-bronze sm:text-[8px]">
          Architecture &amp; Living
        </span>
      </Link>
      <div ref={menuRef} className="relative">
        <button
          type="button"
          className="liquid-menu-trigger group inline-flex h-[54px] w-[54px] items-center justify-center rounded-full text-ivory"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => (menuOpen ? closeMenu() : openMenu())}
        >
          {menuOpen ? (
            <X
              className="h-5 w-5 animate-[menu-icon-in_240ms_ease-out_both]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          ) : (
            <Menu
              className="h-5 w-5 transition-transform duration-500 group-hover:scale-110"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          )}
        </button>

        {menuMounted && (
          <nav
            id="site-navigation"
            aria-label="Main navigation"
            aria-hidden={!menuOpen}
            className={`liquid-menu-panel absolute right-0 top-[calc(100%+0.75rem)] w-[min(19rem,calc(100vw-2.5rem))] origin-top-right rounded-[30px] p-2.5 ${
              menuOpen ? "is-open" : "is-closing"
            }`}
          >
            <div className="px-3 pb-2 pt-2">
              <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-bronze">
                Explore SkyOzark
              </p>
            </div>
            {NAV_ITEMS.map((item, index) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={(event) => handleNavigationClick(event, item.href)}
                  tabIndex={menuOpen ? undefined : -1}
                  className={`liquid-menu-item group flex items-center gap-3 rounded-[20px] px-3 py-3 text-sm transition-all duration-300 ${
                    active
                      ? "bg-white/[0.16] text-ivory"
                      : "text-ivory/80 hover:bg-white/[0.12] hover:text-ivory"
                  }`}
                  style={{ animationDelay: `${index * 35}ms` }}
                >
                  <span className="liquid-menu-icon inline-flex h-9 w-9 items-center justify-center rounded-full text-bronze transition-colors duration-300 group-hover:bg-bronze/20">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="flex-1">{item.label}</span>
                  <ChevronRight
                    className="h-4 w-4 text-ivory/45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-bronze"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
