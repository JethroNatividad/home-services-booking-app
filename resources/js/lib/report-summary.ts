import type { Booking } from "@/types";
import type { DateRange } from "react-day-picker";
import { addDays } from "date-fns";

export type ReportPeriod = "week" | "month" | "year" | "all";

export type ReportableBooking = {
    status: Booking["status"];
    updated_at: string;
    fare: number | string;
    service: { price: number | string };
};

export type ReportRow = {
    date: string;
    total_bookings: number;
    completed_bookings: number;
    canceled_bookings: number;
    completed_earnings: number;
    completed_fare: number;
};

export type ReportTotals = {
    total_bookings: number;
    completed_bookings: number;
    canceled_bookings: number;
    completed_earnings: number;
    completed_fare: number;
};

export function getDateRangeForPeriod(period: ReportPeriod): DateRange {
    const now = new Date();

    switch (period) {
        case "week":
            return { from: addDays(now, -7), to: now };
        case "month":
            return { from: addDays(now, -30), to: now };
        case "year":
            return { from: addDays(now, -365), to: now };
        case "all":
            return { from: new Date(0), to: now };
    }
}

export function summarizeBookings(
    bookings: ReportableBooking[],
    date: DateRange | undefined
): { rows: ReportRow[]; totals: ReportTotals } {
    const rows = bookings
        .filter((booking) => {
            const bookingDate = new Date(booking.updated_at);
            return (
                date?.from &&
                date?.to &&
                bookingDate >= date.from &&
                bookingDate <= date.to
            );
        })
        .reduce((acc, booking) => {
            const day = new Date(booking.updated_at).toDateString();
            const existing = acc.find((item) => item.date === day);
            const price = Number(booking.service.price) || 0;
            const fare = Number(booking.fare) || 0;

            if (existing) {
                existing.total_bookings += 1;
                if (booking.status === "completed") {
                    existing.completed_bookings += 1;
                    existing.completed_earnings += price;
                    existing.completed_fare += fare;
                } else if (booking.status === "canceled") {
                    existing.canceled_bookings += 1;
                }
            } else {
                acc.push({
                    date: day,
                    total_bookings: 1,
                    completed_bookings:
                        booking.status === "completed" ? 1 : 0,
                    canceled_bookings: booking.status === "canceled" ? 1 : 0,
                    completed_earnings: booking.status === "completed" ? price : 0,
                    completed_fare: booking.status === "completed" ? fare : 0,
                });
            }

            return acc;
        }, [] as ReportRow[])
        .sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        );

    const totals = rows.reduce(
        (acc, item) => ({
            total_bookings: acc.total_bookings + item.total_bookings,
            completed_bookings:
                acc.completed_bookings + item.completed_bookings,
            canceled_bookings: acc.canceled_bookings + item.canceled_bookings,
            completed_earnings: acc.completed_earnings + item.completed_earnings,
            completed_fare: acc.completed_fare + item.completed_fare,
        }),
        {
            total_bookings: 0,
            completed_bookings: 0,
            canceled_bookings: 0,
            completed_earnings: 0,
            completed_fare: 0,
        }
    );

    return { rows, totals };
}
