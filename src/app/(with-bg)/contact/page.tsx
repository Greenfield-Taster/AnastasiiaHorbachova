'use client';
import Form from '../../components/Form/Form';
import '../../components/Background/bg_style.css';
import { useEffect } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';


const ContactPage: React.FC = () => {

    useEffect(() => {
        AOS.init({
            duration: 1500,
            once: true,
        });
    }, []);

    return (
        <>
            <div>
                <section className="contact-area">
                    <div className="container">
                        <div className="gx-row d-flex justify-content-between gap-24">
                            <div className="contact-infos">
                                <h3 data-aos="fade-up">Contact Info</h3>
                                <ul className="contact-details">
                                    <li className="d-flex align-items-center" data-aos="zoom-in">
                                        <div className="icon-box shadow-box">
                                            <i className="iconoir-map-pin"></i>
                                        </div>
                                        <div className="right">
                                            <span>Based in</span>
                                            <h4>Ludwigshafen am Rhein, Germany</h4>
                                        </div>
                                    </li>
                                    <li className="d-flex align-items-center" data-aos="zoom-in">
                                        <div className="icon-box shadow-box">
                                            <i className="iconoir-mail"></i>
                                        </div>
                                        <div className="right">
                                            <span>Email</span>
                                            <h4><a href="mailto:horbachova.site@gmail.com" style={{ color: 'inherit' }}>horbachova.site@gmail.com</a></h4>
                                        </div>
                                    </li>
                                    <li className="d-flex align-items-center" data-aos="zoom-in">
                                        <div className="icon-box shadow-box">
                                            <i className="iconoir-phone"></i>
                                        </div>
                                        <div className="right">
                                            <span>Telegram</span>
                                            <h4><a href="https://t.me/+380681813776" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>+380 68 181 37 76</a></h4>
                                        </div>
                                    </li>
                                </ul>

                                <h3 data-aos="fade-up">Social Info</h3>
                                <ul className="social-links d-flex align-center" data-aos="zoom-in">
                                    <li><a className="shadow-box" href="https://www.linkedin.com/in/anastasiia-horbachova/" target="_blank" rel="noopener noreferrer"><i className="iconoir-linkedin"></i></a></li>
                                    <li><a className="shadow-box" href="https://github.com/Greenfield-Taster" target="_blank" rel="noopener noreferrer"><i className="iconoir-github"></i></a></li>
                                    <li><a className="shadow-box" href="https://t.me/+380681813776" target="_blank" rel="noopener noreferrer"><i className="iconoir-send-mail"></i></a></li>
                                </ul>

                            </div>

                            <Form />

                        </div>
                    </div>
                </section>
            </div>
        </>

    );
};

export default ContactPage;
