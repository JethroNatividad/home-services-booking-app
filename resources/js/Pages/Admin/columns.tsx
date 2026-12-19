import { RescheduleModal } from "@/components/reschedule-modal";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Booking } from "@/types";
import { Link, usePage } from "@inertiajs/react";
import { ColumnDef, Row } from "@tanstack/react-table";
import { format } from "date-fns";
import { ArrowUpDown, LucideMoreHorizontal } from "lucide-react";
import { useState } from "react";
import { UserDetailsDialog } from "@/components/user-details-dialog";
import { BookingStatusBadge } from "@/components/booking-status-badge";
import { formatMoney } from "@/lib/utils";

const ActionsCell = ({ row }: { row: Row<Booking> }) => {
    const [rescheduleOpen, setRescheduleOpen] = useState(false);

    return (
        <AlertDialog>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <LucideMoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>

                    {row.original.status === "pending" && (
                        <>
                            <DropdownMenuItem
                                onClick={() => setRescheduleOpen(true)}
                            >
                                Reschedule
                            </DropdownMenuItem>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem>Cancel</DropdownMenuItem>
                            </AlertDialogTrigger>
                        </>
                    )}

                    {row.original.status === "rescheduled" && (
                        <>
                            <DropdownMenuItem>
                                <Link
                                    method="post"
                                    href={route(
                                        "bookings.approve",
                                        row.original.id
                                    )}
                                >
                                    Approve
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                                onClick={() => setRescheduleOpen(true)}
                            >
                                Reschedule
                            </DropdownMenuItem>
                        </>
                    )}

                    {row.original.status === "active" && (
                        <>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem>Cancel</DropdownMenuItem>
                            </AlertDialogTrigger>
                        </>
                    )}

                    {row.original.status === "completed" &&
                        !row.original.rating && (
                            <DropdownMenuItem>
                                <Link
                                    href={route(
                                        "reviews.create",
                                        row.original.id
                                    )}
                                >
                                    Rate
                                </Link>
                            </DropdownMenuItem>
                        )}

                    {row.original.status === "completed" &&
                        row.original.rating && (
                            <DropdownMenuItem>
                                <Link
                                    href={route(
                                        "reviews.edit",
                                        row.original.rating?.id
                                    )}
                                >
                                    Edit Rating
                                </Link>
                            </DropdownMenuItem>
                        )}
                </DropdownMenuContent>
            </DropdownMenu>
            <RescheduleModal
                isOpen={rescheduleOpen}
                onClose={() => setRescheduleOpen(false)}
                booking={row.original}
            />
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. Are you sure you want to
                        cancel this booking?
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>No</AlertDialogCancel>
                    <Button onClick={() => false} variant="destructive" asChild>
                        <AlertDialogAction asChild>
                            <Link
                                method="post"
                                href={route("bookings.cancel", row.original.id)}
                            >
                                Yes
                            </Link>
                        </AlertDialogAction>
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

const ProviderCell = ({ row }: { row: Row<Booking> }) => {
    const currentUser = usePage().props.auth.user;
    return (
        <UserDetailsDialog
            role="Service provider"
            user={row.original.service.user}
            from={{
                lat: Number(currentUser.lat),
                lng: Number(currentUser.lng),
            }}
            to={{
                lat: Number(row.original.service.user.lat),
                lng: Number(row.original.service.user.lng),
            }}
        />
    );
};

const CustomerCell = ({ row }: { row: Row<Booking> }) => {
    const customer = row.original.user;
    return (
        <UserDetailsDialog
            role="Customer"
            user={customer}
            from={{
                lat: Number(customer.lat),
                lng: Number(customer.lng),
            }}
            to={{
                lat: Number(row.original.service.user.lat),
                lng: Number(row.original.service.user.lng),
            }}
        />
    );
};

export const columns: ColumnDef<Booking>[] = [
    {
        accessorKey: "id",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    ID
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
    },
    {
        accessorKey: "created_at",
        cell: ({ row }) => {
            return format(row.original.created_at, "MMMM d, yyyy 'at' h:mm a");
        },
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Booked At
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
    },
    {
        accessorKey: "service.name",
        header: "Service",
        cell: ({ row }) => {
            return (
                <Link
                    className="font-medium text-primary hover:underline"
                    href={route("services.show", row.original.service.id)}
                >
                    {row.original.service.name}
                </Link>
            );
        },
    },
    {
        accessorKey: "datetime",
        cell: ({ row }) => {
            return format(row.original.datetime, "MMMM d, yyyy 'at' h:mm a");
        },
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Date & Time <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
    },
    {
        accessorKey: "service.price",
        header: "Price",
        cell: ({ row }) => {
            return `₱${formatMoney(Number(row.original.service.price))}`;
        },
    },
    {
        accessorKey: "fare",
        header: "Fare",
        cell: ({ row }) => {
            return `₱${formatMoney(Number(row.original.fare))}`;
        },
    },

    {
        accessorKey: "user",
        header: "Customer",
        cell: CustomerCell,
    },

    {
        accessorKey: "service.user",
        header: "Service Provider",
        cell: ProviderCell,
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
            <BookingStatusBadge status={row.original.status} />
        ),
    },
    {
        id: "actions",
        cell: ActionsCell,
    },
];
