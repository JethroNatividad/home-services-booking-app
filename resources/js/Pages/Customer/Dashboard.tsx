import PageHeader from "@/components/page-header";
import Services from "@/components/services";
import Layout from "@/layouts/Layout";
import { Category, Service } from "@/types";

type Props = {
    services: Service[];
    categories: Category[];
};

const Dashboard = ({ services, categories }: Props) => {
    return (
        <Layout>
            <PageHeader
                title="Find a service"
                description="Book trusted local professionals around Zamboanga City."
            />
            <Services services={services} categories={categories} />
        </Layout>
    );
};

export default Dashboard;
