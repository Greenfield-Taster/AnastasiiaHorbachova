'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const Header: React.FC = () => {
    const pathname = usePathname();
    const [menuActive, setMenuActive] = useState<boolean>(false);

    useEffect(() => {
        setMenuActive(false);
    }, [pathname]);

    useEffect(() => {
        document.body.style.overflow = menuActive ? 'hidden' : '';
    }, [menuActive]);

    useEffect(() => {
        const handleEscKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && menuActive) {
                setMenuActive(false);
            }
        };
        window.addEventListener('keydown', handleEscKey);
        return () => window.removeEventListener('keydown', handleEscKey);
    }, [menuActive]);

    const getActiveClass = (path: string): string => (pathname === path ? 'active' : '');
    const handleToggleMenu = (): void => setMenuActive(!menuActive);
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggleMenu();
        }
    };

    return (
        <div>
            <header className="header-area">
                <div className="container">
                    <div className="gx-row d-flex align-items-center justify-content-between">
                        <Link href="/" className="logo" aria-label="Anastasiia Horbachova homepage">
                            <span className="logo-text">Hello World!</span>
                        </Link>

                        <nav className={`navbar ${menuActive ? 'active' : ''}`} aria-label="Main navigation">
                            <ul className="menu">
                                <li className={getActiveClass('/')}>
                                    <Link href="/" onClick={handleToggleMenu} aria-label="Homepage">Home</Link>
                                </li>
                                <li className={getActiveClass('/about')}>
                                    <Link href="/about" onClick={handleToggleMenu} aria-label="About page">About</Link>
                                </li>
                                <li className={getActiveClass('/projects')}>
                                    <Link href="/projects" onClick={handleToggleMenu} aria-label="Projects portfolio">My Projects</Link>
                                </li>
                                <li className={getActiveClass('/contact')}>
                                    <Link href="/contact" onClick={handleToggleMenu} aria-label="Contact page">Contact</Link>
                                </li>
                            </ul>
                        </nav>

                        <Link
                            href="https://www.linkedin.com/in/anastasiia-horbachova/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="linkedin-btn-glass"
                            aria-label="LinkedIn"
                        >
                            <i className="iconoir-linkedin"></i>
                            <span>Let&apos;s Connect!</span>
                        </Link>

                        <div
                            className={`show-menu ${menuActive ? 'active' : ''}`}
                            onClick={handleToggleMenu}
                            onKeyDown={handleKeyDown}
                            tabIndex={0}
                            role="button"
                            aria-label="Toggle navigation menu"
                            aria-expanded={menuActive}
                            aria-controls="navigation-menu"
                        >
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
            </header>
        </div>
    );
};

export default Header;
