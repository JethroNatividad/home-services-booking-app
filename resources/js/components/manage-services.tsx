import { Category, Service } from "@/types";
import React, { useMemo, useState } from "react";
import ServiceCard from "./service-card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Link, usePage } from "@inertiajs/react";
import { Plus, Search, X } from "lucide-react";

type Props = {
    services: Service[];
    categories: Category[];
};

const ManageServices = ({ services: initialServices, categories }: Props) => {
    const currentUser = usePage().props.auth.user;
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string>("all");

    const services = useMemo(() => {
        const term = searchTerm.trim().toLowerCase();

        return initialServices.filter((service) => {
            const matchesSearch =
                !term ||
                service.name.toLowerCase().includes(term) ||
                service.description.toLowerCase().includes(term);
            const matchesCategory =
                selectedCategory === "all" ||
                String(service.category.id) === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [initialServices, searchTerm, selectedCategory]);

    const hasFilters = searchTerm.trim() !== "" || selectedCategory !== "all";

    const clearFilters = () => {
        setSearchTerm("");
        setSelectedCategory("all");
    };

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full max-w-md">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            id="search"
                            className="pl-9"
                            placeholder="Search services..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            aria-label="Search services"
                        />
                    </div>
                    {currentUser.role !== "admin" && (
                        <Button asChild>
                            <Link href={route("services.create")}>
                                <Plus className="h-4 w-4" />
                                Add service
                            </Link>
                        </Button>
                    )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Button
                        size="sm"
                        variant={
                            selectedCategory === "all" ? "default" : "outline"
                        }
                        className="rounded-full"
                        onClick={() => setSelectedCategory("all")}
                    >
                        All
                    </Button>
                    {categories.map((category) => (
                        <Button
                            key={category.id}
                            size="sm"
                            variant={
                                selectedCategory === String(category.id)
                                    ? "default"
                                    : "outline"
                            }
                            className="rounded-full"
                            onClick={() =>
                                setSelectedCategory(String(category.id))
                            }
                        >
                            {category.name}
                        </Button>
                    ))}
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <p>
                        {services.length}{" "}
                        {services.length === 1 ? "service" : "services"}
                    </p>
                    {hasFilters && (
                        <Button
                            size="sm"
                            variant="ghost"
                            onClick={clearFilters}
                        >
                            <X className="h-4 w-4" />
                            Clear filters
                        </Button>
                    )}
                </div>
            </div>

            {services.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed bg-card px-6 py-16 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                        <Search className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                        <p className="font-medium">
                            {hasFilters
                                ? "No services match your filters"
                                : "No services yet"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            {hasFilters
                                ? "Try a different search term or category."
                                : "Add your first service so customers can book you."}
                        </p>
                    </div>
                    {hasFilters ? (
                        <Button variant="outline" size="sm" onClick={clearFilters}>
                            Clear filters
                        </Button>
                    ) : (
                        currentUser.role !== "admin" && (
                            <Button asChild size="sm">
                                <Link href={route("services.create")}>
                                    <Plus className="h-4 w-4" />
                                    Add service
                                </Link>
                            </Button>
                        )
                    )}
                </div>
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {services.map((service) => (
                        <ServiceCard key={service.id} {...service} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ManageServices;
