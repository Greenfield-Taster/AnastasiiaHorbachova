import { projects } from '@/app/data/projects';

export async function generateMetadata({ params }) {
    const { id } = await params;
    const project = projects.find((p) => p.id === id);
    if (!project) {
        return { title: 'Project Not Found' };
    }

    return {
        title: `${project.title} — ${project.category}`,
        description: project.description,
        openGraph: {
            title: `${project.title} — Anastasiia Horbachova Portfolio`,
            description: project.description,
            images: [project.image],
        },
    };
}

export async function generateStaticParams() {
    return projects.map((project) => ({ id: project.id }));
}
