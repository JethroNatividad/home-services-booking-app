import ReportsView from "@/components/reports-view";
import { Booking } from "@/types";

type Props = {
    bookings: Booking[];
};

const Reports = ({ bookings }: Props) => {
    return (
        <ReportsView
            title="Reports"
            description="Track your bookings and earnings over time."
            bookings={bookings}
        />
    );
};

export default Reports;
