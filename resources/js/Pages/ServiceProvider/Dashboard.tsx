import ManageServices from "@/components/manage-services";
import PageHeader from "@/components/page-header";
import Layout from "@/layouts/Layout";
import type { Category, Service } from "@/types";

type Props = {
    services: Service[];
    categories: Category[];
};

const Dashboard = ({ services, categories }: Props) => {
    return (
        <Layout>
            <PageHeader
                title="Your services"
                description="Manage the services customers can find and book."
            />
            <ManageServices services={services} categories={categories} />
        </Layout>
    );
};

export default Dashboard;
