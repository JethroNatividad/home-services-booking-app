import { cn } from "@/lib/utils";
import { format } from "date-fns";

export function DateTimeCell({
    value,
    className,
    size = "default",
}: {
    value: string | Date;
    className?: string;
    size?: "default" | "lg";
}) {
    const date = value instanceof Date ? value : new Date(value);

    if (Number.isNaN(date.getTime())) {
        return <span className="text-muted-foreground">—</span>;
    }

    return (
        <div
            className={cn(
                "flex flex-col gap-0.5 whitespace-nowrap",
                className
            )}
        >
            <span
                className={cn(
                    "tabular-nums",
                    size === "lg"
                        ? "text-base font-semibold leading-tight"
                        : "text-sm font-medium"
                )}
            >
                {format(date, "MMM d, yyyy")}
            </span>
            <span
                className={cn(
                    "tabular-nums text-muted-foreground",
                    size === "lg" ? "text-sm" : "text-xs"
                )}
            >
                {format(date, "h:mm a")}
            </span>
        </div>
    );
}
