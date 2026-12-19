import { BookingActions } from "@/components/booking-actions";
import type { BookingViewer } from "@/components/booking-actions";
import { BookingStatusBadge } from "@/components/booking-status-badge";
import { DateTimeCell } from "@/components/date-time-cell";
import { UserDetailsDialog } from "@/components/user-details-dialog";
import { Badge } from "@/components/ui/badge";
import { formatMoney } from "@/lib/utils";
import { Booking } from "@/types";
import { Link, usePage } from "@inertiajs/react";
import {
    Banknote,
    CalendarClock,
    CalendarDays,
    LucideIcon,
    Route as RouteIcon,
    Star,
} from "lucide-react";
import { ReactNode } from "react";

function Detail({
    icon: Icon,
    label,
    children,
}: {
    icon: LucideIcon;
    label: string;
    children: ReactNode;
}) {
    return (
        <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {label}
                </p>
                <div className="mt-0.5 text-sm font-medium">{children}</div>
            </div>
        </div>
    );
}

function RatingStars({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }, (_, index) => (
                <Star
                    key={index}
                    className={
                        index < Math.round(rating)
                            ? "h-3.5 w-3.5 fill-amber-400 text-amber-400"
                            : "h-3.5 w-3.5 text-muted-foreground/40"
                    }
                />
            ))}
            <span className="sr-only">{rating} out of 5</span>
        </div>
    );
}

export function BookingCard({
    booking,
    viewer,
}: {
    booking: Booking;
    viewer: BookingViewer;
}) {
    const currentUser = usePage().props.auth.user;
    const service = booking.service;
    const provider = service.user;
    const customer = booking.user;
    const showCustomer = viewer !== "customer" && Boolean(customer);
    const showProvider = viewer !== "provider" && Boolean(provider);

    const currentLocation = {
        lat: Number(currentUser.lat),
        lng: Number(currentUser.lng),
    };
    const customerLocation = customer
        ? {
              lat: Number(customer.lat),
              lng: Number(customer.lng),
          }
        : currentLocation;
    const providerLocation = provider
        ? {
              lat: Number(provider.lat),
              lng: Number(provider.lng),
          }
        : currentLocation;

    const serviceRating = Number(service.rating);
    const reviewCount = Number(service.review_count ?? 0);
    const hasServiceRating =
        reviewCount > 0 && !Number.isNaN(serviceRating);
    const bookingRating = booking.rating;
    const ratingLabel =
        viewer === "customer" ? "Your rating" : "Customer rating";

    return (
        <article className="flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow hover:shadow-md">
            <div className="space-y-3 p-5 pb-4">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                        #{booking.id}
                    </span>
                    <BookingStatusBadge status={booking.status} />
                    <Badge variant="secondary" className="capitalize">
                        {service.category?.name ?? "Uncategorized"}
                    </Badge>
                </div>

                <div className="space-y-1.5">
                    <Link
                        href={route("services.show", service.id)}
                        className="block text-base font-semibold leading-snug text-foreground hover:text-primary hover:underline"
                    >
                        {service.name}
                    </Link>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                        {hasServiceRating ? (
                            <span className="flex items-center gap-1.5">
                                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                <span className="font-medium text-foreground">
                                    {serviceRating.toFixed(1)}
                                </span>
                                <span>
                                    ({reviewCount}{" "}
                                    {reviewCount === 1 ? "review" : "reviews"})
                                </span>
                            </span>
                        ) : (
                            <span>No reviews yet</span>
                        )}
                    </div>
                    {service.description && (
                        <p className="line-clamp-2 text-sm text-muted-foreground">
                            {service.description}
                        </p>
                    )}
                </div>
            </div>

            <div className="px-5">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-lg border bg-secondary/50 p-4">
                    <div className="flex min-w-0 items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                            <CalendarDays className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                                Scheduled
                            </p>
                            <DateTimeCell
                                value={booking.datetime}
                                size="lg"
                            />
                        </div>
                    </div>
                    <div className="flex min-w-0 items-start gap-2">
                        <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                        <div className="min-w-0">
                            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                                Booked on
                            </p>
                            <DateTimeCell value={booking.created_at} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid gap-3 px-5 py-4 sm:grid-cols-2">
                <Detail icon={Banknote} label="Service price">
                    <span className="tabular-nums">
                        ₱{formatMoney(Number(service.price))}
                    </span>
                </Detail>
                <Detail icon={RouteIcon} label="Fare">
                    <span className="tabular-nums">
                        ₱{formatMoney(Number(booking.fare))}
                    </span>
                    <span className="ml-1 text-xs font-normal text-muted-foreground">
                        · {Number(booking.distance).toFixed(1)} km
                    </span>
                </Detail>
            </div>

            {bookingRating && (
                <div className="px-5 pb-4">
                    <div className="rounded-lg border bg-muted/30 p-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <RatingStars rating={Number(bookingRating.rating)} />
                            <span className="text-sm font-semibold tabular-nums">
                                {Number(bookingRating.rating).toFixed(1)}
                            </span>
                            <span className="text-xs text-muted-foreground">
                                {ratingLabel}
                            </span>
                        </div>
                        {bookingRating.review && (
                            <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
                                “{bookingRating.review}”
                            </p>
                        )}
                    </div>
                </div>
            )}

            <div className="mt-auto space-y-4 border-t bg-muted/20 px-5 py-4">
                {showCustomer && customer && (
                    <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                            Customer
                        </p>
                        <UserDetailsDialog
                            role="Customer"
                            user={customer}
                            from={
                                viewer === "provider"
                                    ? currentLocation
                                    : customerLocation
                            }
                            to={
                                viewer === "provider"
                                    ? customerLocation
                                    : providerLocation
                            }
                        />
                    </div>
                )}
                {showProvider && provider && (
                    <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                            Service provider
                        </p>
                        <UserDetailsDialog
                            role="Service provider"
                            user={provider}
                            from={currentLocation}
                            to={providerLocation}
                        />
                    </div>
                )}
            </div>

            <BookingActions booking={booking} viewer={viewer} />
        </article>
    );
}
