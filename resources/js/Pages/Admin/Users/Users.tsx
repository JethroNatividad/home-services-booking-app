import PageHeader from "@/components/page-header";
import Layout from "@/layouts/Layout";
import { User } from "@/types";
import { DataTable } from "@/components/data-table";
import { columns } from "./columns";

type Props = {
    users: User[];
};

const Users = ({ users }: Props) => {
    return (
        <Layout>
            <PageHeader
                title="Users"
                description="Manage customer and provider accounts."
            />
            <DataTable columns={columns} data={users} />
        </Layout>
    );
};

export default Users;
