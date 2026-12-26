import type { Service } from "@/types";

export type FilterableService = Pick<Service, "name" | "description" | "category">;

export function filterServices<T extends FilterableService>(
    services: T[],
    searchTerm: string,
    categoryId: string
): T[] {
    const term = searchTerm.trim().toLowerCase();

    return services.filter((service) => {
        const matchesSearch =
            !term ||
            service.name.toLowerCase().includes(term) ||
            service.description.toLowerCase().includes(term);
        const matchesCategory =
            categoryId === "all" || String(service.category.id) === categoryId;

        return matchesSearch && matchesCategory;
    });
}
