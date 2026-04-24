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

function byId(id: string): ProjectData {
    const p = projects.find((x) => x.id === id);
    if (!p) throw new Error(`Project not found: ${id}`);
    return p;
}

const ProjectsPage: React.FC = () => {
    useEffect(() => {
        AOS.init({ duration: 1500, once: true });
    }, []);

    // Layout mirrors Pavlo's col-md-4 + col-md-8, with explicit arrangement so
    // BusTour (left) + BioSafe (right) land in the same row as the user requested.
    const leftColumn: ProjectData[] = [byId('bc-fischer'), byId('just-sleep')];
    const rightColumn: ProjectData[] = [
        byId('td-capital-market'),
        byId('cryptobit'),
        byId('bustour'),
        byId('biosafe'),
    ];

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
                        {/* Left narrow col: 2 stacked featured */}
                        <div className="col-md-4">
                            {leftColumn.map((project) => (
                                <div key={project.id} data-aos="zoom-in">
                                    {renderCard(project)}
                                </div>
                            ))}
                        </div>

                        {/* Right wider col: heading + 2x2 grid */}
                        <div className="col-md-8">
                            <h2 className="section-heading" data-aos="fade-up">
                                <img src="/images/star-2.png" alt="" /> All Projects <img src="/images/star-2.png" alt="Star" />
                            </h2>

                            {chunk(rightColumn, 2).map((pair, rowIdx) => (
                                <div key={rowIdx} className="d-flex align-items-start gap-24">
                                    {pair.map((project) => (
                                        <div key={project.id} data-aos="zoom-in" className="flex-1">
                                            {renderCard(project)}
                                        </div>
                                    ))}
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
