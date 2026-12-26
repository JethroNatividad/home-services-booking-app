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
import { Button, buttonVariants } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { resolveBookingActions } from "@/lib/booking-actions";
import type {
    BookingActionKind,
    BookingViewer,
} from "@/lib/booking-actions";
import { Booking } from "@/types";
import { Link } from "@inertiajs/react";
import {
    CalendarClock,
    Check,
    CheckCheck,
    Pencil,
    Star,
    X,
    MoreHorizontal,
} from "lucide-react";
import { Fragment, ReactNode, useState } from "react";

export type { BookingViewer } from "@/lib/booking-actions";

type Props = {
    booking: Booking;
    viewer: BookingViewer;
};

export function BookingActions({ booking, viewer }: Props) {
    const [rescheduleOpen, setRescheduleOpen] = useState(false);
    const [confirmAction, setConfirmAction] = useState<"cancel" | "reject">(
        "cancel"
    );

    const { primary, menu } = resolveBookingActions(booking, viewer);

    if (!primary && menu.length === 0) {
        return null;
    }

    const renderPrimary = () => {
        if (!primary) return null;

        const className = "h-9 flex-1 sm:flex-none";

        switch (primary) {
            case "approve":
                return (
                    <Button asChild size="sm" className={className}>
                        <Link
                            method="post"
                            href={route("bookings.approve", booking.id)}
                        >
                            <Check className="h-4 w-4" />
                            Approve
                        </Link>
                    </Button>
                );
            case "complete":
                return (
                    <Button asChild size="sm" className={className}>
                        <Link
                            method="post"
                            href={route("bookings.complete", booking.id)}
                        >
                            <CheckCheck className="h-4 w-4" />
                            Complete
                        </Link>
                    </Button>
                );
            case "rate":
                return (
                    <Button asChild size="sm" className={className}>
                        <Link href={route("reviews.create", booking.id)}>
                            <Star className="h-4 w-4" />
                            Rate service
                        </Link>
                    </Button>
                );
            case "edit-rating":
                if (!booking.rating) return null;
                return (
                    <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className={className}
                    >
                        <Link href={route("reviews.edit", booking.rating.id)}>
                            <Pencil className="h-4 w-4" />
                            Edit rating
                        </Link>
                    </Button>
                );
        }
    };

    const renderMenuItem = (kind: BookingActionKind): ReactNode => {
        switch (kind) {
            case "approve":
                return (
                    <DropdownMenuItem asChild>
                        <Link
                            method="post"
                            href={route("bookings.approve", booking.id)}
                            className="flex items-center gap-2"
                        >
                            <Check className="h-4 w-4" />
                            Approve
                        </Link>
                    </DropdownMenuItem>
                );
            case "complete":
                return (
                    <DropdownMenuItem asChild>
                        <Link
                            method="post"
                            href={route("bookings.complete", booking.id)}
                            className="flex items-center gap-2"
                        >
                            <CheckCheck className="h-4 w-4" />
                            Complete
                        </Link>
                    </DropdownMenuItem>
                );
            case "reschedule":
                return (
                    <DropdownMenuItem
                        onClick={() => setRescheduleOpen(true)}
                        className="flex items-center gap-2"
                    >
                        <CalendarClock className="h-4 w-4" />
                        Reschedule
                    </DropdownMenuItem>
                );
            case "reject":
                return (
                    <AlertDialogTrigger asChild>
                        <DropdownMenuItem
                            onSelect={() => setConfirmAction("reject")}
                            className="flex items-center gap-2 text-destructive focus:text-destructive"
                        >
                            <X className="h-4 w-4" />
                            Reject
                        </DropdownMenuItem>
                    </AlertDialogTrigger>
                );
            case "cancel":
                return (
                    <AlertDialogTrigger asChild>
                        <DropdownMenuItem
                            onSelect={() => setConfirmAction("cancel")}
                            className="flex items-center gap-2 text-destructive focus:text-destructive"
                        >
                            <X className="h-4 w-4" />
                            Cancel
                        </DropdownMenuItem>
                    </AlertDialogTrigger>
                );
            case "rate":
                return (
                    <DropdownMenuItem asChild>
                        <Link
                            href={route("reviews.create", booking.id)}
                            className="flex items-center gap-2"
                        >
                            <Star className="h-4 w-4" />
                            Rate service
                        </Link>
                    </DropdownMenuItem>
                );
            case "edit-rating":
                if (!booking.rating) return null;
                return (
                    <DropdownMenuItem asChild>
                        <Link
                            href={route("reviews.edit", booking.rating.id)}
                            className="flex items-center gap-2"
                        >
                            <Pencil className="h-4 w-4" />
                            Edit rating
                        </Link>
                    </DropdownMenuItem>
                );
        }
    };

    return (
        <div className="flex w-full items-center justify-end gap-2 border-t bg-card px-5 py-3">
            {renderPrimary()}

            {menu.length > 0 && (
                <AlertDialog>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-9 w-9 shrink-0 text-muted-foreground"
                            >
                                <span className="sr-only">Open actions</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {menu.map((kind) => (
                                <Fragment key={kind}>
                                    {renderMenuItem(kind)}
                                </Fragment>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <RescheduleModal
                        isOpen={rescheduleOpen}
                        onClose={() => setRescheduleOpen(false)}
                        booking={booking}
                    />

                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>
                                {confirmAction === "reject"
                                    ? "Reject this booking?"
                                    : "Cancel this booking?"}
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                                {confirmAction === "reject"
                                    ? "The customer will be notified that this booking was rejected. This action cannot be undone."
                                    : "This action cannot be undone. Are you sure you want to cancel this booking?"}
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>No, keep it</AlertDialogCancel>
                            <AlertDialogAction
                                asChild
                                className={buttonVariants({
                                    variant: "destructive",
                                })}
                            >
                                <Link
                                    method="post"
                                    href={route(
                                        confirmAction === "reject"
                                            ? "bookings.reject"
                                            : "bookings.cancel",
                                        booking.id
                                    )}
                                >
                                    {confirmAction === "reject"
                                        ? "Yes, reject"
                                        : "Yes, cancel"}
                                </Link>
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            )}
        </div>
    );
}
