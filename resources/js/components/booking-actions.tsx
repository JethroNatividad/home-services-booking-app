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
import { Booking } from "@/types";
import { Link } from "@inertiajs/react";
import {
    CalendarClock,
    Check,
    CheckCheck,
    LucideIcon,
    MoreHorizontal,
    Pencil,
    Star,
    X,
} from "lucide-react";
import { useState } from "react";

export type BookingViewer = "admin" | "customer" | "provider";

type Props = {
    booking: Booking;
    viewer: BookingViewer;
};

type PrimaryAction = {
    kind: "approve" | "complete" | "rate" | "edit-rating";
    label: string;
    icon: LucideIcon;
};

export function BookingActions({ booking, viewer }: Props) {
    const [rescheduleOpen, setRescheduleOpen] = useState(false);
    const [confirmAction, setConfirmAction] = useState<"cancel" | "reject">(
        "cancel"
    );

    const isProvider = viewer === "provider";
    const isAdmin = viewer === "admin";
    const isPending = booking.status === "pending";
    const isRescheduled = booking.status === "rescheduled";
    const isActive = booking.status === "active";
    const isCompleted = booking.status === "completed";

    let primary: PrimaryAction | null = null;

    if (!isAdmin) {
        if (isProvider && isPending) {
            primary = { kind: "approve", label: "Approve", icon: Check };
        } else if (isProvider && isActive) {
            primary = {
                kind: "complete",
                label: "Complete",
                icon: CheckCheck,
            };
        } else if (!isProvider && isRescheduled) {
            primary = { kind: "approve", label: "Approve", icon: Check };
        } else if (!isProvider && isCompleted && !booking.rating) {
            primary = { kind: "rate", label: "Rate service", icon: Star };
        } else if (!isProvider && isCompleted && booking.rating) {
            primary = {
                kind: "edit-rating",
                label: "Edit rating",
                icon: Pencil,
            };
        }
    }

    const primaryKind = primary?.kind;

    const providerMenuApprove =
        isProvider && isPending && primaryKind !== "approve";
    const providerMenuReschedule =
        isProvider && (isPending || isRescheduled);
    const providerMenuReject = isProvider && isPending;
    const providerMenuComplete =
        isProvider && isActive && primaryKind !== "complete";
    const providerMenuCancel = isProvider && isActive;

    const otherMenuApprove =
        !isProvider && isRescheduled && primaryKind !== "approve";
    const otherMenuReschedule =
        !isProvider && (isPending || isRescheduled);
    const otherMenuCancel = !isProvider && (isPending || isActive);
    const otherMenuRate =
        !isProvider &&
        isCompleted &&
        !booking.rating &&
        primaryKind !== "rate";
    const otherMenuEditRating =
        !isProvider &&
        isCompleted &&
        Boolean(booking.rating) &&
        primaryKind !== "edit-rating";

    const hasMenuActions =
        providerMenuApprove ||
        providerMenuReschedule ||
        providerMenuReject ||
        providerMenuComplete ||
        providerMenuCancel ||
        otherMenuApprove ||
        otherMenuReschedule ||
        otherMenuCancel ||
        otherMenuRate ||
        otherMenuEditRating;

    if (!primary && !hasMenuActions) {
        return null;
    }

    const renderPrimary = () => {
        if (!primary) return null;

        const Icon = primary.icon;
        const className = "h-9 flex-1 sm:flex-none";

        switch (primary.kind) {
            case "approve":
                return (
                    <Button asChild size="sm" className={className}>
                        <Link
                            method="post"
                            href={route("bookings.approve", booking.id)}
                        >
                            <Icon className="h-4 w-4" />
                            {primary.label}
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
                            <Icon className="h-4 w-4" />
                            {primary.label}
                        </Link>
                    </Button>
                );
            case "rate":
                return (
                    <Button asChild size="sm" className={className}>
                        <Link href={route("reviews.create", booking.id)}>
                            <Icon className="h-4 w-4" />
                            {primary.label}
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
                        <Link
                            href={route(
                                "reviews.edit",
                                booking.rating.id
                            )}
                        >
                            <Icon className="h-4 w-4" />
                            {primary.label}
                        </Link>
                    </Button>
                );
        }
    };

    return (
        <div className="flex w-full items-center justify-end gap-2 border-t bg-card px-5 py-3">
            {renderPrimary()}

            {hasMenuActions && (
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

                            {providerMenuApprove && (
                                <DropdownMenuItem asChild>
                                    <Link
                                        method="post"
                                        href={route(
                                            "bookings.approve",
                                            booking.id
                                        )}
                                        className="flex items-center gap-2"
                                    >
                                        <Check className="h-4 w-4" />
                                        Approve
                                    </Link>
                                </DropdownMenuItem>
                            )}

                            {otherMenuApprove && (
                                <DropdownMenuItem asChild>
                                    <Link
                                        method="post"
                                        href={route(
                                            "bookings.approve",
                                            booking.id
                                        )}
                                        className="flex items-center gap-2"
                                    >
                                        <Check className="h-4 w-4" />
                                        Approve
                                    </Link>
                                </DropdownMenuItem>
                            )}

                            {providerMenuComplete && (
                                <DropdownMenuItem asChild>
                                    <Link
                                        method="post"
                                        href={route(
                                            "bookings.complete",
                                            booking.id
                                        )}
                                        className="flex items-center gap-2"
                                    >
                                        <CheckCheck className="h-4 w-4" />
                                        Complete
                                    </Link>
                                </DropdownMenuItem>
                            )}

                            {providerMenuReschedule && (
                                <DropdownMenuItem
                                    onClick={() => setRescheduleOpen(true)}
                                    className="flex items-center gap-2"
                                >
                                    <CalendarClock className="h-4 w-4" />
                                    Reschedule
                                </DropdownMenuItem>
                            )}

                            {otherMenuReschedule && (
                                <DropdownMenuItem
                                    onClick={() => setRescheduleOpen(true)}
                                    className="flex items-center gap-2"
                                >
                                    <CalendarClock className="h-4 w-4" />
                                    Reschedule
                                </DropdownMenuItem>
                            )}

                            {providerMenuReject && (
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem
                                        onSelect={() =>
                                            setConfirmAction("reject")
                                        }
                                        className="flex items-center gap-2 text-destructive focus:text-destructive"
                                    >
                                        <X className="h-4 w-4" />
                                        Reject
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                            )}

                            {providerMenuCancel && (
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem
                                        onSelect={() =>
                                            setConfirmAction("cancel")
                                        }
                                        className="flex items-center gap-2 text-destructive focus:text-destructive"
                                    >
                                        <X className="h-4 w-4" />
                                        Cancel
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                            )}

                            {otherMenuCancel && (
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem
                                        onSelect={() =>
                                            setConfirmAction("cancel")
                                        }
                                        className="flex items-center gap-2 text-destructive focus:text-destructive"
                                    >
                                        <X className="h-4 w-4" />
                                        Cancel
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                            )}

                            {otherMenuRate && (
                                <DropdownMenuItem asChild>
                                    <Link
                                        href={route(
                                            "reviews.create",
                                            booking.id
                                        )}
                                        className="flex items-center gap-2"
                                    >
                                        <Star className="h-4 w-4" />
                                        Rate service
                                    </Link>
                                </DropdownMenuItem>
                            )}

                            {otherMenuEditRating && booking.rating && (
                                <DropdownMenuItem asChild>
                                    <Link
                                        href={route(
                                            "reviews.edit",
                                            booking.rating.id
                                        )}
                                        className="flex items-center gap-2"
                                    >
                                        <Pencil className="h-4 w-4" />
                                        Edit rating
                                    </Link>
                                </DropdownMenuItem>
                            )}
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
