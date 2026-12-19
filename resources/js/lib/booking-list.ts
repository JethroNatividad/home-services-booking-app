import type { CardFilter, CardSort } from "@/components/card-grid";
import { getFullName } from "@/lib/utils";
import { Booking } from "@/types";

export const bookingFilters: CardFilter<Booking>[] = [
    { id: "status", label: "Status", accessor: (booking) => booking.status },
];

export const bookingSortOptions: CardSort<Booking>[] = [
    {
        id: "recent",
        label: "Recently updated",
        accessor: (booking) => new Date(booking.updated_at).getTime(),
        direction: "desc",
    },
    {
        id: "scheduled-soonest",
        label: "Scheduled soonest",
        accessor: (booking) => new Date(booking.datetime).getTime(),
        direction: "asc",
    },
    {
        id: "price-high",
        label: "Price: high to low",
        accessor: (booking) => Number(booking.service.price),
        direction: "desc",
    },
    {
        id: "price-low",
        label: "Price: low to high",
        accessor: (booking) => Number(booking.service.price),
        direction: "asc",
    },
];

export const getBookingSearchText = (booking: Booking) =>
    [
        booking.id,
        booking.service.name,
        booking.service.description,
        booking.service.category?.name,
        getFullName(booking.user),
        booking.user.email,
        getFullName(booking.service.user),
        booking.service.user.email,
        booking.status,
        booking.datetime,
    ].join(" ");
