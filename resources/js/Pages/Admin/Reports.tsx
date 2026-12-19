import ReportsView from "@/components/reports-view";
import { Booking } from "@/types";

type Props = {
    bookings: Booking[];
};

const Reports = ({ bookings }: Props) => {
    return (
        <ReportsView
            title="All reports"
            description="Bookings and earnings across the platform."
            bookings={bookings}
        />
    );
};

export default Reports;
