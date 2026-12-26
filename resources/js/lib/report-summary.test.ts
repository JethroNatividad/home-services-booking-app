import {
    getDateRangeForPeriod,
    summarizeBookings,
} from "@/lib/report-summary";
import type { ReportableBooking } from "@/lib/report-summary";
import { describe, expect, test } from "bun:test";

const booking = (
    overrides: Partial<ReportableBooking>
): ReportableBooking => ({
    status: "pending",
    updated_at: "2026-01-10T10:00:00.000Z",
    fare: 250,
    service: { price: 500 },
    ...overrides,
});

describe("getDateRangeForPeriod", () => {
    test("returns ranges spanning the requested number of days", () => {
        const week = getDateRangeForPeriod("week");
        const month = getDateRangeForPeriod("month");
        const year = getDateRangeForPeriod("year");
        const all = getDateRangeForPeriod("all");

        expect(
            Math.round((week.to!.getTime() - week.from!.getTime()) / 86400000)
        ).toBe(7);
        expect(
            Math.round((month.to!.getTime() - month.from!.getTime()) / 86400000)
        ).toBe(30);
        expect(
            Math.round((year.to!.getTime() - year.from!.getTime()) / 86400000)
        ).toBe(365);
        expect(all.from!.getTime()).toBe(new Date(0).getTime());
    });
});

describe("summarizeBookings", () => {
    test("filters by date range and groups rows by day", () => {
        const result = summarizeBookings(
            [
                booking({
                    status: "completed",
                    updated_at: "2026-01-10T10:00:00.000Z",
                    fare: 200,
                    service: { price: 500 },
                }),
                booking({
                    status: "canceled",
                    updated_at: "2026-01-10T12:00:00.000Z",
                }),
                booking({
                    status: "pending",
                    updated_at: "2026-01-11T10:00:00.000Z",
                }),
                booking({
                    status: "completed",
                    updated_at: "2025-01-01T10:00:00.000Z",
                }),
            ],
            {
                from: new Date("2026-01-10T00:00:00.000Z"),
                to: new Date("2026-01-12T00:00:00.000Z"),
            }
        );

        expect(result.rows).toHaveLength(2);
        expect(result.rows[0]).toMatchObject({
            total_bookings: 2,
            completed_bookings: 1,
            canceled_bookings: 1,
            completed_earnings: 500,
            completed_fare: 200,
        });
        expect(result.rows[1]).toMatchObject({
            total_bookings: 1,
            completed_bookings: 0,
            canceled_bookings: 0,
        });
        expect(result.totals).toEqual({
            total_bookings: 3,
            completed_bookings: 1,
            canceled_bookings: 1,
            completed_earnings: 500,
            completed_fare: 200,
        });
    });

    test("returns empty rows and zero totals when no range is provided", () => {
        expect(
            summarizeBookings([booking({ status: "completed" })], undefined)
        ).toEqual({
            rows: [],
            totals: {
                total_bookings: 0,
                completed_bookings: 0,
                canceled_bookings: 0,
                completed_earnings: 0,
                completed_fare: 0,
            },
        });
    });

    test("sorts rows from oldest to newest", () => {
        const result = summarizeBookings(
            [
                booking({
                    updated_at: "2026-01-12T10:00:00.000Z",
                    status: "completed",
                }),
                booking({
                    updated_at: "2026-01-10T10:00:00.000Z",
                    status: "completed",
                }),
            ],
            {
                from: new Date("2026-01-01T00:00:00.000Z"),
                to: new Date("2026-01-20T00:00:00.000Z"),
            }
        );

        expect(result.rows.map((row) => row.total_bookings)).toEqual([1, 1]);
        expect(
            new Date(result.rows[0].date).getTime() <
                new Date(result.rows[1].date).getTime()
        ).toBe(true);
    });
});
