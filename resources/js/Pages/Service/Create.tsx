import BackButton from "@/components/back-button";
import PageHeader from "@/components/page-header";
import ServiceForm from "@/components/service-form";
import Layout from "@/layouts/Layout";
import { Category } from "@/types";

type Props = {
    categories: Category[];
};

const Create = ({ categories }: Props) => {
    return (
        <Layout>
            <div className="mb-4">
                <BackButton />
            </div>
            <PageHeader
                title="Create service"
                description="List a new service so customers can find and book you."
            />
            <ServiceForm categories={categories} />
        </Layout>
    );
};

export default Create;
