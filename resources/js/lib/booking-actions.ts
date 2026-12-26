import type { Booking } from "@/types";

export type BookingViewer = "admin" | "customer" | "provider";

export type BookingActionKind =
    | "approve"
    | "complete"
    | "reject"
    | "cancel"
    | "reschedule"
    | "rate"
    | "edit-rating";

export type BookingActionPlan = {
    primary: BookingActionKind | null;
    menu: BookingActionKind[];
};

export function resolveBookingActions(
    booking: Pick<Booking, "status" | "rating">,
    viewer: BookingViewer
): BookingActionPlan {
    const isProvider = viewer === "provider";
    const isAdmin = viewer === "admin";
    const status = booking.status;
    const hasRating = Boolean(booking.rating);

    let primary: BookingActionKind | null = null;

    if (!isAdmin) {
        if (isProvider && status === "pending") {
            primary = "approve";
        } else if (isProvider && status === "active") {
            primary = "complete";
        } else if (!isProvider && status === "rescheduled") {
            primary = "approve";
        } else if (!isProvider && status === "completed" && !hasRating) {
            primary = "rate";
        } else if (!isProvider && status === "completed" && hasRating) {
            primary = "edit-rating";
        }
    }

    const menu: BookingActionKind[] = [];

    if (isProvider) {
        if (status === "pending") {
            menu.push("reschedule", "reject");
        }
        if (status === "active") {
            menu.push("cancel");
        }
        if (status === "rescheduled") {
            menu.push("reschedule");
        }
    } else {
        if (status === "rescheduled" && primary !== "approve") {
            menu.push("approve");
        }
        if (status === "pending" || status === "rescheduled") {
            menu.push("reschedule");
        }
        if (status === "pending" || status === "active") {
            menu.push("cancel");
        }
        if (status === "completed" && !hasRating && primary !== "rate") {
            menu.push("rate");
        }
        if (status === "completed" && hasRating && primary !== "edit-rating") {
            menu.push("edit-rating");
        }
    }

    return { primary, menu };
}
