"use client"

import CreatePMProjetFC from '@/components/(AppLayout)/(ProjectManager)/(Projects)/projects/create';
import Seo from '@/shared/layouts-components/seo/seo';

const CreateProject = () => {
    return (
        <>
            <Seo title="Create Project" />
            <CreatePMProjetFC />
        </>
    )
}

export default CreateProject;
