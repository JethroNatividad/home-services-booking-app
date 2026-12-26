import BackButton from "@/components/back-button";
import PageHeader from "@/components/page-header";
import ServiceForm from "@/components/service-form";
import Layout from "@/layouts/Layout";
import type { Service, Category } from "@/types";

type Props = {
    categories: Category[];
    service: Service;
};

const Edit = ({ categories, service }: Props) => {
    return (
        <Layout>
            <div className="mb-4">
                <BackButton />
            </div>
            <PageHeader
                title="Edit service"
                description="Update the details customers see when booking this service."
            />
            <ServiceForm categories={categories} service={service} />
        </Layout>
    );
};

export default Edit;
