import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Booking } from "@/types";

const statusStyles: Record<Booking["status"], string> = {
    pending:
        "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300",
    active: "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-300",
    completed:
        "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300",
    canceled:
        "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300",
    rejected:
        "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300",
    rescheduled:
        "border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-900/60 dark:bg-violet-950/40 dark:text-violet-300",
};

export function BookingStatusBadge({ status }: { status: Booking["status"] }) {
    return (
        <Badge
            variant="outline"
            className={cn(
                "gap-1.5 capitalize whitespace-nowrap",
                statusStyles[status]
            )}
        >
            <span
                className="h-1.5 w-1.5 rounded-full bg-current"
                aria-hidden
            />
            {status}
        </Badge>
    );
}
