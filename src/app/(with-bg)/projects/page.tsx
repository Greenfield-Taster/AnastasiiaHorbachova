'use client';
import '../../components/Background/bg_style.css';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Link from 'next/link';
import { projects } from '@/app/data/projects';

const ProjectsPage: React.FC = () => {
    useEffect(() => {
        AOS.init({ duration: 1500, once: true });
    }, []);

    // Two equal columns, 3 stacked each — adjacent-row alignment for all 6 projects.
    const leftColumn = projects.slice(0, 3);
    const rightColumn = projects.slice(3);

    const renderCard = (project: typeof projects[0]) => (
        <div key={project.id} data-aos="zoom-in">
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
                        <div className="col-md-6">
                            {leftColumn.map(renderCard)}
                        </div>
                        <div className="col-md-6">
                            {rightColumn.map(renderCard)}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ProjectsPage;
