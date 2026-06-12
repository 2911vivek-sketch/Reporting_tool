"use client"

import ProjectTemplateFC from '@/components/(AppLayout)/(ProjectManager)/(Projects)/projects/template';
import Seo from '@/shared/layouts-components/seo/seo';


const ViewTemplate = () => {


    return (
        <>
            <Seo title="View Project" />
            <ProjectTemplateFC />
        </>
    )
}

export default ViewTemplate;