import PageHeader from "@/components/page-header";
import Layout from "@/layouts/Layout";
import { User } from "@/types";
import { CardGrid } from "@/components/card-grid";
import type { CardFilter, CardSort } from "@/components/card-grid";
import { UserCard } from "@/components/user-card";
import { getFullName } from "@/lib/utils";

type Props = {
    users: User[];
};

const filters: CardFilter<User>[] = [
    { id: "role", label: "Role", accessor: (user) => user.role },
    { id: "status", label: "Status", accessor: (user) => user.status },
];

const sortOptions: CardSort<User>[] = [
    {
        id: "joined",
        label: "Recently joined",
        accessor: (user) => new Date(user.created_at).getTime(),
        direction: "desc",
    },
    {
        id: "name",
        label: "Name: A to Z",
        accessor: (user) => getFullName(user),
        direction: "asc",
    },
    {
        id: "role",
        label: "Role",
        accessor: (user) => user.role,
        direction: "asc",
    },
];

const getSearchText = (user: User) =>
    [
        getFullName(user),
        user.email,
        user.role,
        user.status,
        user.contact_number,
        user.address,
    ].join(" ");

const Users = ({ users }: Props) => {
    return (
        <Layout>
            <PageHeader
                title="Users"
                description="Manage customer and provider accounts."
            />
            <CardGrid
                items={users}
                itemName="users"
                searchPlaceholder="Search users..."
                filters={filters}
                sortOptions={sortOptions}
                getSearchText={getSearchText}
                renderItem={(user) => <UserCard user={user} />}
            />
        </Layout>
    );
};

export default Users;
