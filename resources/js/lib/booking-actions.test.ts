import { resolveBookingActions } from "@/lib/booking-actions";
import type { Booking } from "@/types";
import { describe, expect, test } from "bun:test";

const booking = (
    status: Booking["status"],
    rating: Booking["rating"] = null
): Pick<Booking, "status" | "rating"> => ({ status, rating });

describe("resolveBookingActions", () => {
    test("provider gets approve for pending with reschedule and reject in menu", () => {
        expect(resolveBookingActions(booking("pending"), "provider")).toEqual({
            primary: "approve",
            menu: ["reschedule", "reject"],
        });
    });

    test("provider gets complete for active with cancel in menu", () => {
        expect(resolveBookingActions(booking("active"), "provider")).toEqual({
            primary: "complete",
            menu: ["cancel"],
        });
    });

    test("provider can only reschedule a rescheduled booking", () => {
        expect(
            resolveBookingActions(booking("rescheduled"), "provider")
        ).toEqual({
            primary: null,
            menu: ["reschedule"],
        });
    });

    test("customer approves rescheduled booking and can reschedule it", () => {
        expect(
            resolveBookingActions(booking("rescheduled"), "customer")
        ).toEqual({
            primary: "approve",
            menu: ["reschedule"],
        });
    });

    test("customer reschedules or cancels pending booking", () => {
        expect(resolveBookingActions(booking("pending"), "customer")).toEqual({
            primary: null,
            menu: ["reschedule", "cancel"],
        });
    });

    test("customer can cancel an active booking", () => {
        expect(resolveBookingActions(booking("active"), "customer")).toEqual({
            primary: null,
            menu: ["cancel"],
        });
    });

    test("customer rates an unrated completed booking", () => {
        expect(resolveBookingActions(booking("completed"), "customer")).toEqual(
            {
                primary: "rate",
                menu: [],
            }
        );
    });

    test("customer edits a rated completed booking", () => {
        expect(
            resolveBookingActions(
                booking("completed", { id: 1 } as Booking["rating"]),
                "customer"
            )
        ).toEqual({
            primary: "edit-rating",
            menu: [],
        });
    });

    test("customer has no actions for rejected or canceled bookings", () => {
        for (const status of ["rejected", "canceled"] as const) {
            expect(resolveBookingActions(booking(status), "customer")).toEqual({
                primary: null,
                menu: [],
            });
        }
    });

    test("admin keeps the non-provider menu actions without a primary action", () => {
        expect(resolveBookingActions(booking("pending"), "admin")).toEqual({
            primary: null,
            menu: ["reschedule", "cancel"],
        });
        expect(resolveBookingActions(booking("rescheduled"), "admin")).toEqual({
            primary: null,
            menu: ["approve", "reschedule"],
        });
        expect(resolveBookingActions(booking("completed"), "admin")).toEqual({
            primary: null,
            menu: ["rate"],
        });
        expect(
            resolveBookingActions(
                booking("completed", { id: 1 } as Booking["rating"]),
                "admin"
            )
        ).toEqual({
            primary: null,
            menu: ["edit-rating"],
        });
    });
});
