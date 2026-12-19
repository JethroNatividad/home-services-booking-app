import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { User } from "@/types";

const statusStyles: Record<User["status"], string> = {
    active:
        "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300",
    banned: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300",
};

export function UserStatusBadge({ status }: { status: User["status"] }) {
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
