import type { Service } from "@/types";

export type FareService = Pick<Service, "initial_fare" | "fare_per_km">;

export function computeFare(service: FareService, distance: number): number {
    return (
        Number(service.initial_fare) +
        Number(service.fare_per_km) * Number(distance)
    );
}
