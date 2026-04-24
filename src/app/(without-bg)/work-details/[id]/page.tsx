'use client';
import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../../../globals.css';
import { projects, type ProjectData } from '@/app/data/projects';

interface WorkDetailsPageProps {
    params: Promise<{ id: string }>;
}

const WorkDetailsPage: React.FC<WorkDetailsPageProps> = ({ params }) => {
    const { id } = use(params);

    useEffect(() => {
        AOS.init({ duration: 1500, once: true });
    }, []);

    const project: ProjectData | undefined = projects.find((p) => p.id === id);
    if (!project) {
        notFound();
    }

    const currentIdx = projects.findIndex((p) => p.id === project.id);
    const nextProject = projects[currentIdx + 1] || projects[0];

    return (
        <>
            <section className="breadcrumb-area">
                <div className="container">
                    <div className="breadcrumb-content" data-aos="fade-up">
                        <p>{project.category.toUpperCase()} — {project.company.toUpperCase()}</p>
                        <h1 className="section-heading">
                            <img src="/images/star-2.png" alt="Star" /> {project.title} <br />
                            <span style={{ fontSize: '0.7em', color: '#98D2E6' }}>{project.role} · {project.year}</span>
                            <img src="/images/star-2.png" alt="Star" />
                        </h1>
                    </div>
                </div>
            </section>

            <section className="project-details-wrap">
                <div className="project-details-img" data-aos="zoom-in">
                    <img src={project.image} alt={project.title} />
                </div>

                <div className="container">
                    <div data-aos="zoom-in">
                        <div className="d-flex project-infos-wrap shadow-box mb-24">
                            <img src="/images/bg1.png" alt="BG" className="bg-img" />
                            <img src="/images/icon2.png" alt="Icon" />
                            <div className="project-details-info flex-1">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                            </div>

                            <div className="project-details-info flex-1">
                                <h3>Overview</h3>
                                <p><strong>Role:</strong> {project.role}</p>
                                <p><strong>Year:</strong> {project.year}</p>
                                <p><strong>Client:</strong> {project.company}</p>
                            </div>
                        </div>
                    </div>

                    <div data-aos="zoom-in">
                        <div className="project-about-2 d-flex shadow-box mb-24">
                            <img src="/images/bg1.png" alt="BG" className="bg-img" />
                            <div className="left-details">
                                <img src="/images/icon3.png" alt="Icon" />
                                <ul>
                                    <li>
                                        <p>Year</p>
                                        <h4>{project.year}</h4>
                                    </li>
                                    <li>
                                        <p>Client</p>
                                        <h4>{project.company}</h4>
                                    </li>
                                    <li>
                                        <p>Category</p>
                                        <h4>{project.category}</h4>
                                    </li>
                                    <li>
                                        <p>Role</p>
                                        <h4>{project.role}</h4>
                                    </li>
                                </ul>
                            </div>
                            <div className="right-details">
                                <h3>Key Achievements</h3>
                                <ul style={{ paddingLeft: '20px' }}>
                                    {project.achievements.map((item, idx) => (
                                        <li key={idx} style={{ marginBottom: '8px', lineHeight: 1.6 }}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div data-aos="zoom-in">
                        <div className="project-tech-stack shadow-box mb-24" style={{ padding: '32px', position: 'relative' }}>
                            <img src="/images/bg1.png" alt="BG" className="bg-img" />
                            <h3 style={{ marginBottom: '16px' }}>Tech Stack</h3>
                            <div className="d-flex flex-wrap" style={{ gap: '8px' }}>
                                {project.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        style={{
                                            padding: '6px 14px',
                                            background: 'rgba(91, 120, 246, 0.15)',
                                            border: '1px solid rgba(91, 120, 246, 0.4)',
                                            borderRadius: '6px',
                                            fontSize: '13px',
                                            color: '#98D2E6',
                                        }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {project.liveAvailable && project.link !== '#' && (
                        <div data-aos="zoom-in" className="mb-24 text-center">
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="theme-btn"
                                style={{ padding: '12px 32px', display: 'inline-block' }}
                            >
                                Visit Live Site →
                            </a>
                        </div>
                    )}
                </div>

                <div className="container d-flex align-items-center justify-content-center" data-aos="zoom-in">
                    <Link href={`/work-details/${nextProject.id}`} className="big-btn shadow-box">
                        Next Project: {nextProject.title}
                    </Link>
                </div>
            </section>
        </>
    );
};

export default WorkDetailsPage;
