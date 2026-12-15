'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

import { BrandLogo } from '@/components/brand-logo';
import { Button } from '@/components/button';
import { Container } from '@/components/container';
import { contactLinks, navigation, siteConfig } from '@/lib/site';

const navFocus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2';

export function SiteHeader() {
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const desktop = window.matchMedia('(min-width: 1280px)');
    const close = () => setMobileOpen(false);
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        close();
        menuButton.current?.focus();
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    }

    desktop.addEventListener('change', close);
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      desktop.removeEventListener('change', close);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [mobileOpen]);

  function navLinks(mobile: boolean) {
    return navigation.map(({ href, label }) => {
      const current = pathname === href;
      const active = current || (href !== '/' && pathname.startsWith(href + '/'));
      const base = mobile ? 'min-h-11 rounded-md px-3' : 'min-h-10 border-b';
      const appearance = mobile
        ? active ? 'bg-surface-green text-forest' : 'text-ink hover:bg-muted hover:text-forest'
        : active ? 'border-forest text-forest' : 'border-transparent text-ink hover:border-forest hover:text-forest';

      return (
        <Link
          key={href}
          href={href}
          aria-current={current ? 'page' : undefined}
          onClick={mobile ? () => setMobileOpen(false) : undefined}
          className={`inline-flex items-center whitespace-nowrap text-sm font-semibold tracking-[-0.015em] no-underline transition ${base} ${appearance} ${navFocus}`}
        >
          {label}
        </Link>
      );
    });
  }

  return (
    <header ref={header} className="sticky top-8 z-40 border-b border-border bg-white">
      <Container className="flex h-[4.5rem] items-center justify-between gap-3">
        <BrandLogo variant="horizontal" />
        <nav className="hidden items-center gap-6 xl:flex 2xl:gap-8" aria-label="Primary">
          {navLinks(false)}
        </nav>
        <Button href="/contact#enquiry" variant="accent" className="hidden whitespace-nowrap px-5 xl:inline-flex">
          Discuss a project
        </Button>
        <button
          ref={menuButton}
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-border px-3 text-sm font-semibold text-ink hover:border-forest hover:text-forest xl:hidden ${navFocus}`}
          aria-label={mobileOpen ? 'Close' : 'Menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
      </Container>

      <div
        id="mobile-navigation"
        hidden={!mobileOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain border-b border-t border-border bg-white shadow-lg xl:hidden"
      >
        <Container className="py-3">
          <nav className="grid gap-1" aria-label="Mobile primary">
            {navLinks(true)}
          </nav>
          <div className="mt-3 grid gap-3 border-t border-border py-3">
            <Button href="/contact#enquiry" variant="accent" onClick={() => setMobileOpen(false)}>
              Discuss a project
            </Button>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-forest">
              <a href={contactLinks.phone} className="underline">{siteConfig.phone}</a>
              <a href={contactLinks.email} className="break-all underline">{siteConfig.email}</a>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}
