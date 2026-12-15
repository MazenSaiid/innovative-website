'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV, CONSULT_HREF } from '@/lib/site';
import Icon from './Icon';
import SocialLinks from './SocialLinks';

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty('--progress', String(h > 0 ? window.scrollY / h : 0));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="topbar">
          <div className="wrap topbar-in">
            <span className="topbar-tag">Passionate service · Flexible solutions · Lasting partnerships</span>
            <SocialLinks className="soc soc-sm" />
          </div>
        </div>
        <div className="wrap nav-in">
          <Link href="/" className="logo" aria-label="Innovative Work Solutions home">
            <Image src="/images/logo-horizontal-white.png" alt="Innovative Work Solutions" width={1200} height={221} priority sizes="190px" />
          </Link>
          <nav className="pill" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? 'page' : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <Link href={CONSULT_HREF} className="btn btn-aqua cta-head">
            <span>Book Your Complimentary Consultation</span>
            <Icon name="arrow" />
          </Link>
          <button
            className="burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'x' : 'menu'} />
          </button>
        </div>
      </header>
      <div id="mobile-menu" className={`mob${open ? ' on' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          {NAV.map((n, i) => (
            <Link key={n.href} href={n.href} style={{ ['--i' as string]: i }} aria-current={isActive(n.href) ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href={CONSULT_HREF} className="btn btn-aqua">
          <span>Book Your Complimentary Consultation</span>
          <Icon name="arrow" />
        </Link>
        <SocialLinks />
      </div>
    </>
  );
}
