import { UserActions } from "@/components/user-actions";
import { UserStatusBadge } from "@/components/user-status-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getFullName, getInitials } from "@/lib/utils";
import { User } from "@/types";
import { format } from "date-fns";
import { CalendarDays, MapPin, Phone } from "lucide-react";

export function UserCard({ user }: { user: User }) {
    const joined = new Date(user.created_at);
    const joinedLabel = Number.isNaN(joined.getTime())
        ? "—"
        : format(joined, "MMM d, yyyy");

    return (
        <article className="flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow hover:shadow-md">
            <div className="space-y-4 p-5 pb-4">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                        <Avatar className="h-12 w-12 shrink-0 border border-border/60">
                            <AvatarFallback className="bg-accent text-sm font-semibold text-accent-foreground">
                                {getInitials(user)}
                            </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 space-y-0.5">
                            <h3 className="truncate font-semibold leading-tight">
                                {getFullName(user)}
                            </h3>
                            <p className="truncate text-sm text-muted-foreground">
                                {user.email}
                            </p>
                        </div>
                    </div>
                    <UserActions user={user} />
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="secondary" className="capitalize">
                        {user.role.replace(/_/g, " ")}
                    </Badge>
                    <UserStatusBadge status={user.status} />
                </div>
            </div>

            <dl className="mt-auto space-y-3 border-t bg-muted/20 px-5 py-4">
                <div className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    <div className="min-w-0">
                        <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                            Phone
                        </dt>
                        <dd className="mt-0.5 break-words text-sm">
                            {user.contact_number || "No phone number"}
                        </dd>
                    </div>
                </div>
                <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    <div className="min-w-0">
                        <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                            Address
                        </dt>
                        <dd className="mt-0.5 break-words text-sm">
                            {user.address || "No address provided"}
                        </dd>
                    </div>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                    <CalendarDays className="h-4 w-4 shrink-0" />
                    <span>Joined {joinedLabel}</span>
                </div>
            </dl>
        </article>
    );
}
