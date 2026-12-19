import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Booking } from "@/types";

const statusStyles: Record<Booking["status"], string> = {
    pending: "border-amber-200 bg-amber-50 text-amber-800",
    active: "border-sky-200 bg-sky-50 text-sky-800",
    completed: "border-emerald-200 bg-emerald-50 text-emerald-800",
    canceled: "border-rose-200 bg-rose-50 text-rose-700",
    rejected: "border-rose-200 bg-rose-50 text-rose-700",
    rescheduled: "border-violet-200 bg-violet-50 text-violet-800",
};

export function BookingStatusBadge({ status }: { status: Booking["status"] }) {
    return (
        <Badge
            variant="outline"
            className={cn("capitalize", statusStyles[status])}
        >
            {status}
        </Badge>
    );
}
