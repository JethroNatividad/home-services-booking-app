import PageHeader from "@/components/page-header";
import Layout from "@/layouts/Layout";
import { Booking } from "@/types";
import { DataTable } from "@/components/data-table";
import { columns } from "./columns";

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
            <DataTable columns={columns} data={bookings} />
        </Layout>
    );
};

export default Bookings;
