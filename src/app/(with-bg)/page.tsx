'use client';
import '../components/Background/bg_style.css';
import '../globals.css';
import Image from 'next/image';
import Link from 'next/link';
import MagicEffect from '@/app/components/MagicEffect/MagicEffect';

const HomePage: React.FC = () => {
  return (
      <>
        <section className="about-area">
          <div className="container">
            <div className="row">
              <div className="col-md-6" data-aos="zoom-in">
                <div className="about-me-box shadow-box">
                  <Link className="overlay-link" href="/about"></Link>
                  <Image src="/images/bg1.png" alt="" className="bg-img" fill style={{ objectFit: 'cover' }} />
                  <div className="img-box">
                    <Image src="/images/LOGO/anastasiia.png" alt="Anastasiia Horbachova" width={300} height={300} style={{ width: '100%', height: 'auto' }} loading="lazy" />
                  </div>
                  <div className="infos">
                    <h4></h4>
                    <h1>Anastasiia Horbachova</h1>
                    <p className="text-lg">
                      <i style={{ fontSize: '0.95rem' }}>Full Stack Developer</i>
                    </p>
                    <Link href="/about" className="about-btn">
                      <img src="/images/icon.svg" alt="" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="about-credentials-wrap">
                  <div data-aos="zoom-in">
                    <div className="banner shadow-box">
                      <div className="marquee">
                        <div>
                          <span>
                            <b>REACT 19</b> <Image src="/images/star1.svg" height={17} width={17} alt="" loading="lazy" style={{ display: 'inline-block' }} />
                            <b>TYPESCRIPT</b> <Image src="/images/star1.svg" height={17} width={17} alt="" loading="lazy" style={{ display: 'inline-block' }} />
                            <b>NODE.JS</b> <Image src="/images/star1.svg" height={17} width={17} alt="" loading="lazy" style={{ display: 'inline-block' }} />
                            <b>POSTGRESQL</b> <Image src="/images/star1.svg" height={17} width={17} alt="" loading="lazy" style={{ display: 'inline-block' }} />
                            <b>NEXT.JS</b> <Image src="/images/star1.svg" height={17} width={17} alt="" loading="lazy" style={{ display: 'inline-block' }} />
                            <b>MEDUSAJS</b> <Image src="/images/star1.svg" height={17} width={17} alt="" loading="lazy" style={{ display: 'inline-block' }} />
                            <b>VUE.JS</b> <Image src="/images/star1.svg" height={17} width={17} alt="" loading="lazy" style={{ display: 'inline-block' }} />
                            <Image src="/images/python-logo-only.png" height={17} width={17} alt="Python" loading="lazy" style={{ display: 'inline-block' }} /> <b>PYTHON</b> <Image src="/images/star1.svg" height={17} width={17} alt="" loading="lazy" style={{ display: 'inline-block' }} />
                            <Image src="/images/Git_icon.png" height={17} width={17} alt="GIT" loading="lazy" style={{ display: 'inline-block' }} /> <b>GIT</b> <Image src="/images/star1.svg" height={17} width={17} alt="" loading="lazy" style={{ display: 'inline-block' }} />
                            <Image src="/images/azure.png" height={17} width={17} alt="Azure" loading="lazy" style={{ display: 'inline-block' }} /> <b>AZURE</b> <Image src="/images/star1.svg" height={17} width={17} alt="" loading="lazy" style={{ display: 'inline-block' }} />
                            <b>DOCKER</b> <Image src="/images/star1.svg" height={17} width={17} alt="" loading="lazy" style={{ display: 'inline-block' }} />
                            <b>TAILWIND</b> <Image src="/images/star1.svg" height={17} width={17} alt="" loading="lazy" style={{ display: 'inline-block' }} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="gx-row d-flex gap-24">
                    <div data-aos="zoom-in">
                      <div className="about-crenditials-box info-box shadow-box h-full">
                        <Link className="overlay-link" href="/about"></Link>
                        <Image src="/images/bg1.png" alt="" className="bg-img" fill style={{ objectFit: 'cover' }} />
                        <Image src="/images/icon2.png" alt="" width={120} height={120} style={{ width: 'auto', height: 'auto', maxHeight: '140px', display: 'block', margin: '0 auto' }} loading="lazy" />
                        <div className="d-flex align-items-center justify-content-between">
                          <div className="infos">
                            <h4>Credentials</h4>
                            <h2>More About Me</h2>
                          </div>

                          <Link href="/about" className="about-btn">
                            <img src="/images/icon.svg" alt="" />
                          </Link>

                        </div>
                      </div>
                    </div>

                    <div data-aos="zoom-in">
                      <div className="about-project-box info-box shadow-box h-full">
                        <Link className="overlay-link" href="/projects"></Link>
                        <Image src="/images/bg1.png" alt="" className="bg-img" fill style={{ objectFit: 'cover' }} />
                        <Image src="/images/1my-works.png" alt="My Works" width={500} height={400} style={{ width: 'auto', height: 'auto', maxWidth: '90%' }} loading="lazy" />
                        <div className="d-flex align-items-center justify-content-between">
                          <div className="infos">
                            <h4>SHOWCASE</h4>
                            <h2>Projects</h2>
                          </div>

                          <Link href="/projects" className="about-btn">
                            <img src="/images/icon.svg" alt="" />
                          </Link>

                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>

            <div className="row mt-24">
              <div className="col-md-12">
                <div className="blog-service-profile-wrap d-flex gap-24">
                  <div data-aos="zoom-in">
                    <div className="about-blog-box info-box shadow-box h-full">
                      <Link target="_blank" rel="noopener noreferrer" href="https://github.com/GreenFields-taster"
                            className="overlay-link"></Link>
                      <img src="/images/bg1.png" alt="" className="bg-img" />
                      <div style={{ padding: '24px', textAlign: 'center' }}>
                        <i className="iconoir-github" style={{ fontSize: '48px', color: '#98D2E6' }}></i>
                      </div>
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="infos">
                          <h4>Open Source</h4>
                          <h2>GitHub</h2>
                        </div>

                        <Link href="https://github.com/GreenFields-taster" target="_blank" rel="noopener noreferrer" className="about-btn">
                          <img src="/images/icon.svg" alt="" />
                        </Link>

                      </div>
                    </div>
                  </div>

                  <div data-aos="zoom-in" className="flex-1">
                    <div className="about-services-box info-box shadow-box h-full">
                      <img src="/images/bg1.png" alt="" className="bg-img" />
                      <div className="d-flex align-items-center justify-content-between magic-container">
                        <MagicEffect />
                      </div>
                    </div>
                  </div>

                  <div data-aos="zoom-in">
                    <div className="about-profile-box info-box shadow-box h-full">
                      <img src="/images/bg1.png" alt="" className="bg-img" />
                      <div className="inner-profile-icons shadow-box">
                        <Link target="_blank" rel="noopener noreferrer" className="linkedln"
                              href="https://www.linkedin.com/in/anastasiia-horbachova/">
                          <i className="iconoir-linkedin"></i>
                        </Link>
                        <Link target="_blank" rel="noopener noreferrer" href="https://github.com/GreenFields-taster">
                          <i className="iconoir-github"></i>
                        </Link>
                        <Link target="_blank" rel="noopener noreferrer" href="https://t.me/+380681813776">
                          <i className="iconoir-send-mail"></i>
                        </Link>

                      </div>
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="infos">
                          <h4>Let&apos;s Connect</h4>
                          <h2>My Social Profiles</h2>
                        </div>

                        <Link href="/contact" className="about-btn">
                          <img src="/images/icon.svg" alt="" />
                        </Link>

                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            <div className="row mt-24">
              <div className="col-md-6" data-aos="zoom-in">

                <div className="about-client-box info-box shadow-box">
                  <img src="/images/bg1.png" alt="BG" className="bg-img" />
                  <div className="clients d-flex align-items-start gap-24 justify-content-center">
                    <div className="client-item client-item-bg1">
                      <h2>03+</h2>
                      <p>Years <br />Experience</p>
                    </div>

                    <div className="client-item client-item-bg2">
                      <h2><i className="iconoir-heart-solid"></i></h2>
                      <p>MADE <br />WITH LOVE</p>
                    </div>

                    <div className="client-item client-item-bg3">
                      <h2>06</h2>
                      <p>Projects <br />Delivered</p>
                    </div>
                  </div>
                </div>

              </div>
              <div className="col-md-6" data-aos="zoom-in">

                <div className="about-contact-box info-box shadow-box">
                  <Link className="overlay-link" href="/contact"></Link>
                  <Image src="/images/bg1.png" alt="" className="bg-img" fill style={{ objectFit: 'cover' }} />
                  <Image src="/images/icon2.png" alt="" className="star-icon" width={100} height={100} style={{ width: 'auto', height: 'auto' }} loading="lazy" />
                  <h2>Let&apos;s <br />work <span>together.</span></h2>
                  <Link href="/contact" className="about-btn">
                    <img src="/images/icon.svg" alt="" />
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </section>
      </>

  );
}

export default HomePage;
