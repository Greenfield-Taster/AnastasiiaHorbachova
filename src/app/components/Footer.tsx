import Link from 'next/link';

const Footer: React.FC = () => {
    return (
        <div>
            <footer className="footer-area col-md-6">
                <div className="container">
                    <div className="footer-content text-center">
                        <nav aria-label="Footer navigation">
                            <ul className="footer-menu">
                                <li>
                                    <Link
                                        href="/"
                                        title="Homepage - Anastasiia Horbachova Portfolio"
                                        aria-label="Go to homepage"
                                    >
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/about"
                                        title="About Anastasiia Horbachova - Experience & Skills"
                                        aria-label="Learn more about Anastasiia"
                                    >
                                        About
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/projects"
                                        title="View Projects Portfolio - Full-Stack Projects"
                                        aria-label="Browse project portfolio"
                                    >
                                        My Projects
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/contact"
                                        title="Contact Anastasiia - Get in Touch"
                                        aria-label="Contact Anastasiia Horbachova"
                                    >
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                        <p className="copyright" style={{ marginTop: '-20px' }}>
                            &copy; {new Date().getFullYear()} Anastasiia Horbachova · <span><a
                                href="https://www.linkedin.com/in/anastasiia-horbachova/"
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Connect with Anastasiia Horbachova on LinkedIn"
                                aria-label="Anastasiia Horbachova LinkedIn profile"
                            >LinkedIn</a></span>
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Footer;
