"use client"

import ProjectFC from '@/components/(AppLayout)/(ProjectManager)/(Projects)/projects';
import Seo from '@/shared/layouts-components/seo/seo';

const Projects = () => {
    return (
        <>
            <Seo title="Projects" />
            <ProjectFC />
        </>
    )
}

export default Projects;
