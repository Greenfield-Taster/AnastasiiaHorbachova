'use client';
import '../../components/Background/bg_style.css';
import '../../globals.css';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Link from 'next/link';

const AboutPage: React.FC = () => {
    useEffect(() => {
        AOS.init({
            duration: 1500,
            once: true,
        });
    }, []);

    return (
        <>
            <section className="about-area">
                <div className="container">
                    <div className="d-flex about-me-wrap align-items-start gap-24">
                        <div data-aos="zoom-in">
                            <div className="about-image-box shadow-box">
                                <img src="/images/bg1.png" alt="" className="bg-img" />
                                <div className="image-inner">
                                    <img src="/images/LOGO/aboutme_anastasiia.png" alt="Anastasiia Horbachova" />
                                </div>
                            </div>
                        </div>

                        <div className="about-details" data-aos="zoom-in">
                            <h2 className="section-heading" data-aos="fade-up">
                                <img src="/images/star-2.png" alt="Star" /> Self-summary <img src="/images/star-2.png" alt="" />
                            </h2>
                            <div className="about-details-inner shadow-box">
                                <img src="/images/icon2.png" alt="" />
                                <h1 style={{ marginTop: '-35px' }}><span>Anastasiia Horbachova</span></h1>
                                <p>
                                    3+ years building full-stack React / TypeScript / Node.js / PostgreSQL web apps.
                                    Delivered 5+ projects end-to-end, from requirements gathering with product owners to
                                    design, implementation, and deployment. Currently focused on e-commerce platforms,
                                    payment integrations, and AI-assisted development workflows.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-24">
                        <div className="col-md-12" data-aos="zoom-in">
                            <div className="about-skills shadow-box" style={{ padding: '32px', position: 'relative' }}>
                                <img src="/images/bg1.png" alt="" className="bg-img" />
                                <h3 style={{ marginBottom: '16px' }}>SKILLS</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                                    <div>
                                        <h4 style={{ color: '#98D2E6', marginBottom: '8px' }}>Languages</h4>
                                        <p style={{ fontSize: '14px', lineHeight: 1.6 }}>JavaScript · TypeScript · HTML5 · CSS3 · SQL</p>
                                    </div>
                                    <div>
                                        <h4 style={{ color: '#98D2E6', marginBottom: '8px' }}>Frontend</h4>
                                        <p style={{ fontSize: '14px', lineHeight: 1.6 }}>React 19 · Redux Toolkit · Vue.js · Tailwind CSS · SCSS/BEM · Material UI · shadcn/ui · Radix UI · Framer Motion · i18next</p>
                                    </div>
                                    <div>
                                        <h4 style={{ color: '#98D2E6', marginBottom: '8px' }}>Backend</h4>
                                        <p style={{ fontSize: '14px', lineHeight: 1.6 }}>Node.js · Express.js · MedusaJS · REST API · WebSockets · JWT · OAuth 2.0 · Zod · Multer · Firebase</p>
                                    </div>
                                    <div>
                                        <h4 style={{ color: '#98D2E6', marginBottom: '8px' }}>Databases & DevOps</h4>
                                        <p style={{ fontSize: '14px', lineHeight: 1.6 }}>PostgreSQL · MongoDB · Docker · Git · GitHub Actions · Azure · Vite · Webpack · ESLint · Postman · Figma</p>
                                    </div>
                                    <div>
                                        <h4 style={{ color: '#98D2E6', marginBottom: '8px' }}>AI Tools</h4>
                                        <p style={{ fontSize: '14px', lineHeight: 1.6 }}>Claude AI · ChatGPT · Gemini · MCP Servers · AI-assisted development workflows</p>
                                    </div>
                                    <div>
                                        <h4 style={{ color: '#98D2E6', marginBottom: '8px' }}>Knowledge</h4>
                                        <p style={{ fontSize: '14px', lineHeight: 1.6 }}>REST API Design · Agile/Scrum · Payment Integration · SEO & JSON-LD · Responsive Design · Accessibility (WCAG) · CI/CD</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-24">
                        <div className="col-md-6" data-aos="zoom-in">
                            <div className="about-edc-exp about-experience shadow-box">
                                <img src="/images/bg1.png" alt="" className="bg-img" />
                                <h3>EXPERIENCE</h3>

                                <ul>
                                    <li>
                                        <p className="date">03/2026 - Present</p>
                                        <h2>Frontend Developer</h2>
                                        <p className="type">BC Fischer — Investment & Construction Company</p>
                                    </li>
                                    <li>
                                        <p className="date">10/2025 - 02/2026</p>
                                        <h2>Full-Stack Developer</h2>
                                        <p className="type">Just Sleep — E-commerce Platform</p>
                                    </li>
                                    <li>
                                        <p className="date">08/2025 - 10/2025</p>
                                        <h2>Full-Stack Developer</h2>
                                        <p className="type">BioSafe — Medical & Veterinary Lab Consulting</p>
                                    </li>
                                    <li>
                                        <p className="date">05/2025 - 08/2025</p>
                                        <h2>Frontend Developer</h2>
                                        <p className="type">TD Capital Market — Construction Company</p>
                                    </li>
                                    <li>
                                        <p className="date">11/2024 - 05/2025</p>
                                        <h2>Full-Stack Developer</h2>
                                        <p className="type">Cryptobit — Cryptocurrency Exchange Platform</p>
                                    </li>
                                    <li>
                                        <p className="date">10/2023 - 06/2024</p>
                                        <h2>Junior Full-Stack Developer</h2>
                                        <p className="type">BusTour — Travel Booking Platform</p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-md-6" data-aos="zoom-in">
                            <div className="about-edc-exp about-education shadow-box">
                                <img src="/images/bg1.png" alt="" className="bg-img" />
                                <h3>EDUCATION</h3>

                                <ul>
                                    <li>
                                        <p className="date">2024 - 2027</p>
                                        <h2>B.Sc. Software Engineering</h2>
                                        <p className="type">National University «Zaporizhzhia Polytechnic»</p>
                                    </li>
                                    <li>
                                        <p className="date">2020 - 2024</p>
                                        <h2>Junior Bachelor, Software Engineering</h2>
                                        <p className="type">Zaporizhzhia Electrotechnical Professional College (GPA 95/100)</p>
                                    </li>
                                    <li>
                                        <p className="date">2025</p>
                                        <h2>English B2</h2>
                                        <p className="type">Duolingo English Test</p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-24">
                        <div className="col-md-12" data-aos="zoom-in">
                            <div className="about-open-source shadow-box" style={{ padding: '32px', position: 'relative' }}>
                                <img src="/images/bg1.png" alt="" className="bg-img" />
                                <h3 style={{ marginBottom: '16px' }}>OPEN SOURCE</h3>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    <li style={{ marginBottom: '24px' }}>
                                        <h2 style={{ fontSize: '20px' }}>
                                            <a href="https://www.npmjs.com/package/launchkit-shop" target="_blank" rel="noopener noreferrer" style={{ color: '#98D2E6' }}>
                                                LaunchKit-Shop
                                            </a>
                                        </h2>
                                        <p style={{ fontSize: '14px', lineHeight: 1.5 }}>
                                            CLI scaffolder generating a full e-commerce React 19 app (auth, cart, checkout) with 170+ SCSS design tokens auto-computed from a single hex color. Published as npm package.
                                        </p>
                                    </li>
                                    <li>
                                        <h2 style={{ fontSize: '20px' }}>
                                            <a href="https://www.npmjs.com/package/launchkit-landing" target="_blank" rel="noopener noreferrer" style={{ color: '#98D2E6' }}>
                                                LaunchKit-Landing
                                            </a>
                                        </h2>
                                        <p style={{ fontSize: '14px', lineHeight: 1.5 }}>
                                            CLI generator for one-page landings with dark/light themes, i18n (UK/EN), Framer Motion animations, and glassmorphism UI. Published as npm package.
                                        </p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-24">
                        <div className="col-md-12" data-aos="zoom-in">
                            <div className="about-learning shadow-box" style={{ padding: '32px', position: 'relative' }}>
                                <img src="/images/bg1.png" alt="" className="bg-img" />
                                <h3 style={{ marginBottom: '16px' }}>CURRENTLY LEARNING</h3>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    <li style={{ marginBottom: '24px' }}>
                                        <h2 style={{ fontSize: '20px' }}>Recipe AI Assistant</h2>
                                        <p style={{ fontSize: '14px', lineHeight: 1.5 }}>
                                            AI web app in progress — exploring LLM integration, structured output parsing, and context management patterns.
                                        </p>
                                    </li>
                                    <li style={{ marginBottom: '24px' }}>
                                        <h2 style={{ fontSize: '20px' }}>AI-assisted development</h2>
                                        <p style={{ fontSize: '14px', lineHeight: 1.5 }}>
                                            MCP Servers, Claude AI workflows, agent-driven coding — building internal tools with Claude Agent SDK and custom MCP integrations.
                                        </p>
                                    </li>
                                    <li>
                                        <h2 style={{ fontSize: '20px' }}>System Design & Tech Interviews</h2>
                                        <p style={{ fontSize: '14px', lineHeight: 1.5 }}>
                                            Preparing for senior full-stack interviews — distributed systems, scalability patterns, deeper React internals.
                                        </p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-24">
                        <div className="col-md-12">
                            <div className="d-flex profile-contact-credentials-wrap gap-24">

                                <div data-aos="zoom-in">
                                    <div className="about-profile-box info-box shadow-box h-full">
                                        <img src="/images/bg1.png" alt="" className="bg-img" />
                                        <div className="inner-profile-icons shadow-box">
                                            <Link target="_blank" rel="noopener noreferrer" className="linkedln"
                                                href="https://www.linkedin.com/in/anastasiia-horbachova/">
                                                <i className="iconoir-linkedin"></i>
                                            </Link>
                                            <Link target="_blank" rel="noopener noreferrer"
                                                href="https://github.com/GreenFields-taster">
                                                <i className="iconoir-github"></i>
                                            </Link>
                                            <Link target="_blank" rel="noopener noreferrer"
                                                href="https://t.me/+380681813776">
                                                <i className="iconoir-send-mail"></i>
                                            </Link>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="infos">
                                                <h4>LET&apos;S CONNECT</h4>
                                                <h2>My Social Profiles</h2>
                                            </div>

                                            <Link href="../contact" className="about-btn">
                                                <img src="/images/icon.svg" alt="" />
                                            </Link>

                                        </div>
                                    </div>
                                </div>

                                <div data-aos="zoom-in" className="flex-1">
                                    <div className="about-contact-box info-box shadow-box">
                                        <Link className="overlay-link" href="../contact"></Link>
                                        <img src="/images/bg1.png" alt="" className="bg-img" />
                                        <img src="/images/icon2.png" alt="" className="star-icon" />
                                        <h2>Let&apos;s <br />work <span>together.</span></h2>
                                        <Link href="../contact" className="about-btn">
                                            <img src="/images/icon.svg" alt="Button" />
                                        </Link>
                                    </div>
                                </div>

                                <div data-aos="zoom-in" className="h-full">
                                    <div className="about-crenditials-box info-box shadow-box">
                                        <Link className="overlay-link" href="/Anastasiia_Horbachova_Full_Stack_Developer.pdf" target="_blank" rel="noopener noreferrer"></Link>
                                        <img src="/images/bg1.png" alt="" className="bg-img" />
                                        <img src="/images/resume.png" style={{ height: '124px' }} alt="Resume preview icon" />
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="infos">
                                                <h4>Download My</h4>
                                                <h2>Updated Resume</h2>
                                            </div>

                                            <a href="/Anastasiia_Horbachova_Full_Stack_Developer.pdf" target="_blank" rel="noopener noreferrer" className="about-btn">
                                                <img src="/images/icon.svg" alt="" />
                                            </a>

                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>

    );
};

export default AboutPage;
