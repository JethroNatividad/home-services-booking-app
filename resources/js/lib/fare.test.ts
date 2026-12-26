import { computeFare } from "@/lib/fare";
import { describe, expect, test } from "bun:test";

const service = { initial_fare: 150, fare_per_km: 20 };
const stringService = { initial_fare: "150", fare_per_km: "20" };

describe("computeFare", () => {
    test("adds the base fare to the per-kilometer charge", () => {
        expect(computeFare(service, 5)).toBe(250);
    });

    test("accepts string decimals from the API response", () => {
        expect(computeFare(stringService, 2.5)).toBe(200);
    });

    test("returns the base fare for a zero distance", () => {
        expect(computeFare(service, 0)).toBe(150);
    });
});
