'use client';
import '../../components/Background/bg_style.css';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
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

    // Left col: 2 stacked (Just Sleep + BC Fischer).
    // Right col: 2x2 grid — row 1 Cryptobit + BioSafe (completes the "featured trio" with Just Sleep),
    //            row 2 BusTour + TD Capital Market.
    const leftColumn: ProjectData[] = [byId('just-sleep'), byId('bc-fischer')];
    const rightColumn: ProjectData[] = [
        byId('cryptobit'),
        byId('biosafe'),
        byId('bustour'),
        byId('td-capital-market'),
    ];

    const renderCard = (project: ProjectData) => (
        <div className="project-item shadow-box">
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
                                    {/* Invisible flex-1 spacer so an orphan card stays at ~50% width */}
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
