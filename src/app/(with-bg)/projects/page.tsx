'use client';
import '../../components/Background/bg_style.css';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Link from 'next/link';
import { projects, type ProjectData } from '@/app/data/projects';

function chunk<T>(arr: T[], size: number): T[][] {
    const out: T[][] = [];
    for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
    return out;
}

const ProjectsPage: React.FC = () => {
    useEffect(() => {
        AOS.init({ duration: 1500, once: true });
    }, []);

    // Mirror Pavlo's exact layout:
    //   col-md-4: 3 stacked featured cards
    //   col-md-8: heading + rows of 2 flex-1 cards
    const featured = projects.slice(0, 3);
    const rest = projects.slice(3);

    const renderCard = (project: ProjectData) => (
        <div className="project-item shadow-box">
            <Link className="overlay-link" href={`/work-details/${project.id}`}></Link>
            <img src="/images/bg1.png" alt="" className="bg-img" />
            <div className="project-img">
                <img
                    src={project.image}
                    style={{ width: '350px', height: '300px', objectFit: 'cover' }}
                    alt={project.title}
                />
            </div>
            <div className="d-flex align-items-center justify-content-between">
                <div className="project-info">
                    <p>{project.category}</p>
                    <h2>{project.title}</h2>
                    <p style={{ fontSize: '14px' }}>{project.description}</p>
                </div>
                <Link href={`/work-details/${project.id}`} className="project-btn">
                    <img src="/images/icon.svg" alt="" />
                </Link>
            </div>
        </div>
    );

    return (
        <>
            <section className="projects-area">
                <div className="container">
                    <h1 className="section-heading" data-aos="fade-up">
                        <img src="/images/star-2.png" alt="" /> All Projects <img src="/images/star-2.png" alt="Star" />
                    </h1>
                    <div className="row">
                        {/* Left narrow col: 3 stacked */}
                        <div className="col-md-4">
                            {featured.map((project) => (
                                <div key={project.id} data-aos="zoom-in">
                                    {renderCard(project)}
                                </div>
                            ))}
                        </div>

                        {/* Right wider col: heading + rows of 2 flex-1 cards */}
                        <div className="col-md-8">
                            <h2 className="section-heading" data-aos="fade-up">
                                <img src="/images/star-2.png" alt="" /> All Projects <img src="/images/star-2.png" alt="Star" />
                            </h2>

                            {chunk(rest, 2).map((pair, rowIdx) => (
                                <div key={rowIdx} className="d-flex align-items-start gap-24">
                                    {pair.map((project) => (
                                        <div key={project.id} data-aos="zoom-in" className="flex-1">
                                            {renderCard(project)}
                                        </div>
                                    ))}
                                    {/* If this row has only 1 card, add an invisible flex-1 spacer so the lone card stays at ~50% width */}
                                    {pair.length === 1 && <div className="flex-1" aria-hidden="true" />}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ProjectsPage;
