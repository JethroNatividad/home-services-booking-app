import { FormEventHandler, useEffect, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm, usePage } from "@inertiajs/react";
import { toast } from "sonner";
import { format } from "date-fns";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import StaticMap from "@/components/static-map";
import { Service } from "@/types";
import { formatMoney } from "@/lib/utils";

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    service: Service;
}

export function BookingModal({ isOpen, onClose, service }: BookingModalProps) {
    const [distance, setDistance] = useState(0);
    const user = usePage().props.auth.user;

    const { data, setData, post, processing, errors, reset } = useForm({
        date: new Date(),
        time: "",
        service_id: service.id,
        distance: 0.0,
        fare: 0.0,
    });

    useEffect(() => {
        setData({
            ...data,
            distance: Number(distance),
            fare:
                Number(service.initial_fare) +
                Number(service.fare_per_km) * Number(distance),
        });
    }, [distance]);

    const totalFare =
        Number(service.initial_fare) +
        Number(service.fare_per_km) * Number(distance);

    const isPastDate = (date: Date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date < today;
    };

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        const bookingDate = new Date(data.date);
        const [hours, minutes] = data.time.split(":");
        bookingDate.setHours(parseInt(hours), parseInt(minutes));
        post(route("bookings.store"), {
            onSuccess: () => {
                toast.success("Booking created", {
                    description: format(
                        bookingDate,
                        "EEEE, MMMM d, yyyy 'at' h:mm a"
                    ),
                });
                reset();
                onClose();
            },
        });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <div className="hidden">
                <StaticMap
                    from={{
                        lat: Number(service.user.lat),
                        lng: Number(service.user.lng),
                    }}
                    to={{
                        lat: Number(user.lat),
                        lng: Number(user.lng),
                    }}
                    setDistance={setDistance}
                />
            </div>
            <DialogContent className="sm:max-w-xl">
                <DialogHeader>
                    <DialogTitle>Book service</DialogTitle>
                    <DialogDescription>
                        Select a date and time to book {service.name}.
                    </DialogDescription>
                </DialogHeader>
                <form
                    onSubmit={handleSubmit}
                    className="flex min-h-0 flex-1 flex-col"
                >
                    <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-5">
                        <div className="space-y-2">
                            <Label>Date</Label>
                            <Calendar
                                mode="single"
                                selected={data.date}
                                onSelect={(date) => {
                                    if (date) {
                                        const newDate = new Date(date);
                                        newDate.setHours(
                                            data.date.getHours(),
                                            data.date.getMinutes()
                                        );
                                        setData("date", newDate);
                                    }
                                }}
                                disabled={isPastDate}
                                className="rounded-lg border"
                            />
                            {errors.date && (
                                <p className="text-sm text-destructive">
                                    {errors.date}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="time">Time</Label>
                            <Input
                                id="time"
                                type="time"
                                required
                                value={data.time}
                                onChange={(e) =>
                                    setData("time", e.target.value)
                                }
                            />
                            {errors.time && (
                                <p className="text-sm text-destructive">
                                    {errors.time}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2.5 rounded-lg border bg-muted/30 p-4 text-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">
                                    Base fare
                                </span>
                                <span>
                                    ₱
                                    {formatMoney(
                                        Number(service.initial_fare)
                                    )}
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">
                                    Fare per km
                                </span>
                                <span>
                                    ₱
                                    {formatMoney(
                                        Number(service.fare_per_km)
                                    )}
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">
                                    Distance
                                </span>
                                <span>{distance.toFixed(1)} km</span>
                            </div>
                            <div className="border-t" />
                            <div className="flex items-center justify-between text-base font-semibold">
                                <span>Total</span>
                                <span>₱{formatMoney(totalFare)}</span>
                            </div>
                        </div>

                        <Accordion type="single" collapsible>
                            <AccordionItem
                                value="route"
                                className="rounded-lg border border-b px-4"
                            >
                                <AccordionTrigger className="py-3 text-sm">
                                    View route map
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="h-56 overflow-hidden rounded-lg border">
                                        <StaticMap
                                            from={{
                                                lat: Number(
                                                    service.user.lat
                                                ),
                                                lng: Number(
                                                    service.user.lng
                                                ),
                                            }}
                                            to={{
                                                lat: Number(user.lat),
                                                lng: Number(user.lng),
                                            }}
                                        />
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? "Booking..." : "Confirm booking"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
