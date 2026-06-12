import ViewPMFC from '@/components/(AppLayout)/(ProjectManager)/(Projects)/projects/view';
import Seo from '@/shared/layouts-components/seo/seo';

const ViewProject = async ({ params }) => {
    const { id: projectId } = await params;

    return (
        <>
            <Seo title="View Project" />
            <ViewPMFC projectId={projectId} />
        </>
    )
}

export default ViewProject;
