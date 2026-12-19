import PageHeader from "@/components/page-header";
import Layout from "@/layouts/Layout";
import { Booking } from "@/types";
import { CardGrid } from "@/components/card-grid";
import { BookingCard } from "@/components/booking-card";
import {
    bookingFilters,
    bookingSortOptions,
    getBookingSearchText,
} from "@/lib/booking-list";

type Props = {
    bookings: Booking[];
};

const Bookings = ({ bookings }: Props) => {
    return (
        <Layout>
            <PageHeader
                title="Bookings"
                description="Review and manage customer booking requests."
            />
            <CardGrid
                items={bookings}
                itemName="bookings"
                searchPlaceholder="Search bookings or customers..."
                filters={bookingFilters}
                sortOptions={bookingSortOptions}
                getSearchText={getBookingSearchText}
                renderItem={(booking) => (
                    <BookingCard booking={booking} viewer="provider" />
                )}
            />
        </Layout>
    );
};

export default Bookings;
