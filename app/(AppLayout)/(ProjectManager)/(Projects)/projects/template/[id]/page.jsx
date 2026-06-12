"use client"


import ViewTemplateFC from '@/components/(AppLayout)/(User)/(MyProject)/my-projects/view/template-formate';
import Seo from '@/shared/layouts-components/seo/seo';


const ViewProjectTemplate = () => {


    return (
        <>
            <Seo title="View Project Template" />
            <ViewTemplateFC />
        </>
    )
}

export default ViewProjectTemplate;