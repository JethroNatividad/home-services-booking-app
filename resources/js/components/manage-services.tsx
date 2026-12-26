import { Category, Service } from "@/types";
import ServiceBrowser from "./service-browser";
import { Button } from "./ui/button";
import { Link, usePage } from "@inertiajs/react";
import { Plus } from "lucide-react";

type Props = {
    services: Service[];
    categories: Category[];
};

const ManageServices = ({ services, categories }: Props) => {
    const currentUser = usePage().props.auth.user;
    const canAdd = currentUser.role !== "admin";

    const addButton = canAdd ? (
        <Button asChild>
            <Link href={route("services.create")}>
                <Plus className="h-4 w-4" />
                Add service
            </Link>
        </Button>
    ) : undefined;

    return (
        <ServiceBrowser
            services={services}
            categories={categories}
            headerAction={addButton}
            emptyTitle="No services yet"
            emptyDescription="Add your first service so customers can book you."
            emptyFilteredTitle="No services match your filters"
            emptyFilteredDescription="Try a different search term or category."
            emptyAction={
                canAdd ? (
                    <Button asChild size="sm">
                        <Link href={route("services.create")}>
                            <Plus className="h-4 w-4" />
                            Add service
                        </Link>
                    </Button>
                ) : undefined
            }
        />
    );
};

export default ManageServices;
