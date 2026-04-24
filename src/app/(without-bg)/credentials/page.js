'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const skills = [
    { name: 'React 19', level: 95, note: 'Primary daily driver' },
    { name: 'TypeScript', level: 90, note: 'Strict mode, generics, type narrowing' },
    { name: 'Node.js / Express', level: 85, note: 'REST APIs, middleware, auth' },
    { name: 'PostgreSQL', level: 80, note: 'Schema design, migrations, joins' },
    { name: 'Next.js', level: 78, note: 'App Router, SSR, server actions' },
    { name: 'Docker', level: 70, note: 'Multi-stage builds, compose' },
    { name: 'MedusaJS', level: 85, note: 'E-commerce modules, custom routes' },
    { name: 'Vue.js', level: 75, note: 'Composition API, Vee-Validate' },
];

const CredentialsPage = () => {
    useEffect(() => {
        AOS.init({ duration: 1500, once: true });
    }, []);

    return (
        <section className="credential-area">
            <div className="container">
                <div className="gx-row d-flex">
                    <div className="credential-sidebar-wrap" data-aos="zoom-in">
                        <div className="credential-sidebar text-center">
                            <div className="shadow-box">
                                <img src="/images/bg1.png" alt="BG" className="bg-img" />
                                <div className="img-box">
                                    <img src="/images/LOGO/anastasiia.png" alt="Anastasiia Horbachova" />
                                </div>
                                <h2>Anastasiia Horbachova</h2>
                                <p>@anastasiia-horbachova</p>

                                <ul className="social-links d-flex justify-content-center">
                                    <li><Link href="https://www.linkedin.com/in/anastasiia-horbachova/" target="_blank" rel="noopener noreferrer"><i className="iconoir-linkedin"></i></Link></li>
                                    <li><Link href="https://github.com/GreenFields-taster" target="_blank" rel="noopener noreferrer"><i className="iconoir-github"></i></Link></li>
                                    <li><Link href="https://t.me/+380681813776" target="_blank" rel="noopener noreferrer"><i className="iconoir-send-mail"></i></Link></li>
                                </ul>

                                <Link href="/contact" className="theme-btn">Contact Me</Link>
                            </div>
                        </div>
                    </div>

                    <div className="credential-content flex-1">
                        <div className="credential-about" data-aos="zoom-in">
                            <h2>About Me</h2>
                            <p>
                                Full Stack Developer with 3+ years of commercial experience building React / TypeScript /
                                Node.js / PostgreSQL web applications. I&apos;ve delivered 5+ projects end-to-end,
                                collaborating directly with product owners from requirements gathering through design,
                                implementation, and deployment.
                            </p>
                            <p>
                                My recent work spans e-commerce platforms (MedusaJS + React 19 with payment/delivery
                                integrations), medical consulting sites (Google reCAPTCHA, EmailJS), construction-sector
                                bilingual websites, and a cryptocurrency exchange with real-time chat via SignalR. I&apos;m
                                currently exploring AI-assisted development workflows using Claude AI and MCP Servers.
                            </p>
                        </div>

                        <div className="credential-edc-exp credential-experience">
                            <h2 data-aos="fade-up">Experience</h2>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>03/2026 - Present</h4>
                                <h3>Frontend Developer</h3>
                                <h5>BC Fischer — Investment & Construction Company</h5>
                                <p>
                                    Solely architected a bilingual (UK/EN) corporate website — owned full lifecycle from
                                    requirements gathering to deployment. Built custom i18n with localStorage persistence,
                                    Framer Motion scroll animations, 7 sections with portfolio grid (16 projects), 12
                                    service categories, animated counters, and GitHub Actions CI/CD.
                                </p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>10/2025 - 02/2026</h4>
                                <h3>Full-Stack Developer</h3>
                                <h5>Just Sleep — E-commerce Platform</h5>
                                <p>
                                    React 19 storefront + MedusaJS v2 backend on PostgreSQL. Payment (WayForPay with HMAC-MD5
                                    webhooks), auth (phone OTP via TurboSMS + Google OAuth 2.0 with JWT rotation), 3 delivery
                                    carriers (Nova Poshta / Delivery Auto / SAT), full SEO stack with JSON-LD structured data.
                                </p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>08/2025 - 10/2025</h4>
                                <h3>Full-Stack Developer</h3>
                                <h5>BioSafe — Medical & Veterinary Lab Consulting</h5>
                                <p>
                                    React + TypeScript frontend, Node.js/Express backend. Google reCAPTCHA v3 with server-side
                                    verification, EmailJS with retry logic, Google Maps with platform-aware deep linking
                                    (iOS/Android/desktop).
                                </p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>05/2025 - 08/2025</h4>
                                <h3>Frontend Developer</h3>
                                <h5>TD Capital Market — Construction Company</h5>
                                <p>
                                    Bilingual (EN/UK) site with i18next. Optimized 350+ photos via IntersectionObserver
                                    lazy loading, WebP compression, responsive srcset. Figma-to-React, GitHub Actions CI/CD.
                                </p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>11/2024 - 05/2025</h4>
                                <h3>Full-Stack Developer</h3>
                                <h5>Cryptobit — Cryptocurrency Exchange Platform</h5>
                                <p>
                                    React + TS crypto exchange, JWT auth with refresh rotation, CoinGecko API for 15 crypto
                                    prices, Microsoft SignalR WebSocket support chat with optimistic Redux updates, Recharts
                                    admin dashboard, Docker + Azure Static Web Apps CI/CD.
                                </p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>10/2023 - 06/2024</h4>
                                <h3>Junior Full-Stack Developer</h3>
                                <h5>BusTour — Travel Booking Platform</h5>
                                <p>
                                    Agile team member on legacy frontend redesign. Auth flow with Vee-Validate (25% fewer form
                                    errors), JWT role/claim backend work, async/await refactor of 10+ legacy callback modules,
                                    unit test coverage of critical flows.
                                </p>
                            </div>
                        </div>

                        <div className="credential-edc-exp credential-education">
                            <h2 data-aos="fade-up">Education</h2>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>2024 - 2027</h4>
                                <h3>B.Sc. Software Engineering</h3>
                                <h5>National University «Zaporizhzhia Polytechnic»</h5>
                                <p>In progress — full-time bachelor&apos;s program in Software Engineering.</p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>2020 - 2024</h4>
                                <h3>Junior Bachelor, Software Engineering</h3>
                                <h5>Zaporizhzhia Electrotechnical Professional College</h5>
                                <p>Graduated with GPA 95/100.</p>
                            </div>

                            <div className="credential-edc-exp-item" data-aos="zoom-in">
                                <h4>2025</h4>
                                <h3>English — B2 (Upper Intermediate)</h3>
                                <h5>Duolingo English Test</h5>
                                <p>Certified Upper-Intermediate English proficiency.</p>
                            </div>
                        </div>

                        <div className="skills-wrap">
                            <h2 data-aos="fade-up">Skills</h2>
                            <div className="d-grid skill-items gap-24 flex-wrap">
                                {skills.map((skill) => (
                                    <div className="skill-item" data-aos="zoom-in" key={skill.name}>
                                        <span className="percent">{skill.level}%</span>
                                        <h3 className="name">{skill.name}</h3>
                                        <p>{skill.note}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CredentialsPage;
