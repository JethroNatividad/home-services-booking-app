import { filterServices } from "@/lib/service-filter";
import type { Category } from "@/types";
import { describe, expect, test } from "bun:test";

const plumbing = { id: 1, name: "Plumbing" } as Category;
const electrical = { id: 2, name: "Electrical" } as Category;
const service = (
    name: string,
    description: string,
    category: Category
) => ({ name, description, category });

const services = [
    service("Leak repair", "Fix leaking pipes", plumbing),
    service("Wiring", "Install home wiring", electrical),
    service("Drain cleaning", "Clear blocked drains", plumbing),
];

describe("filterServices", () => {
    test("returns all services when there is no search or category filter", () => {
        expect(filterServices(services, "", "all")).toHaveLength(3);
    });

    test("matches search text against name and description", () => {
        expect(filterServices(services, "leak", "all")).toEqual([services[0]]);
        expect(filterServices(services, "wiring", "all")).toEqual([
            services[1],
        ]);
    });

    test("matches category by id and combines with search", () => {
        expect(filterServices(services, "", "1")).toHaveLength(2);
        expect(filterServices(services, "drain", "1")).toEqual([services[2]]);
        expect(filterServices(services, "drain", "2")).toEqual([]);
    });

    test("ignores surrounding whitespace and case", () => {
        expect(filterServices(services, "  LEAK  ", "all")).toEqual([
            services[0],
        ]);
    });
});
