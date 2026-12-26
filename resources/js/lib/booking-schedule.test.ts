import { combineDateAndTime, isPastDate } from "@/lib/booking-schedule";
import { describe, expect, test } from "bun:test";

describe("isPastDate", () => {
    test("treats today and future dates as selectable", () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        expect(isPastDate(today)).toBe(false);
        expect(isPastDate(new Date(today.getTime() + 86400000))).toBe(false);
    });

    test("treats yesterday as past", () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const yesterday = new Date(today);
        yesterday.setDate(today.getDate() - 1);

        expect(isPastDate(yesterday)).toBe(true);
    });
});

describe("combineDateAndTime", () => {
    test("sets hours and minutes on the selected date", () => {
        const date = new Date("2027-01-10T00:00:00");
        const combined = combineDateAndTime(date, "14:30");

        expect(combined.getFullYear()).toBe(2027);
        expect(combined.getMonth()).toBe(0);
        expect(combined.getDate()).toBe(10);
        expect(combined.getHours()).toBe(14);
        expect(combined.getMinutes()).toBe(30);
    });

    test("keeps leading zeros in hours and minutes", () => {
        const date = new Date("2027-01-10T00:00:00");
        const combined = combineDateAndTime(date, "09:05");

        expect(combined.getHours()).toBe(9);
        expect(combined.getMinutes()).toBe(5);
    });
});
