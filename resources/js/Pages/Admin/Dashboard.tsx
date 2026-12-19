import ManageCategories from "@/components/manage-categories";
import ManageServices from "@/components/manage-services";
import PageHeader from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/layouts/Layout";
import type { Category, Service } from "@/types";
import { FolderOpen, Wrench } from "lucide-react";

type Props = {
    services: Service[];
    categories: Category[];
};

const Dashboard = ({ services, categories }: Props) => {
    return (
        <Layout>
            <PageHeader
                title="Admin overview"
                description="Manage categories and services across the platform."
            />

            <div className="mb-8 grid gap-4 sm:grid-cols-2">
                <Card>
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                            <FolderOpen className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">
                                Categories
                            </p>
                            <p className="text-2xl font-semibold">
                                {categories.length}
                            </p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                            <Wrench className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">
                                Services
                            </p>
                            <p className="text-2xl font-semibold">
                                {services.length}
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <section className="mb-10 space-y-4">
                <div>
                    <h2 className="text-lg font-semibold tracking-tight">
                        Categories
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Create and organize the categories services belong to.
                    </p>
                </div>
                <ManageCategories categories={categories} />
            </section>

            <section className="space-y-4">
                <div>
                    <h2 className="text-lg font-semibold tracking-tight">
                        Services
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Review every service listed on the platform.
                    </p>
                </div>
                <ManageServices services={services} categories={categories} />
            </section>
        </Layout>
    );
};

export default Dashboard;
