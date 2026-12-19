import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import StaticMap from "@/components/static-map";
import { getFullName, getInitials } from "@/lib/utils";
import { User } from "@/types";
import { ChevronRight, Mail, MapPin, Phone } from "lucide-react";

type Props = {
    role: string;
    user: User;
    from: { lat: number; lng: number };
    to: { lat: number; lng: number };
};

export function UserDetailsDialog({ role, user, from, to }: Props) {
    const name = getFullName(user);

    const details = [
        { icon: Mail, label: "Email", value: user.email },
        {
            icon: Phone,
            label: "Phone",
            value: user.contact_number || "Not provided",
        },
        {
            icon: MapPin,
            label: "Address",
            value: user.address || "Not provided",
        },
    ];

    return (
        <Dialog>
            <DialogTrigger className="group flex w-full items-center gap-3 rounded-lg text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                <Avatar className="h-10 w-10 shrink-0 border border-border/60">
                    <AvatarFallback className="bg-accent text-xs font-semibold text-accent-foreground">
                        {getInitials(user)}
                    </AvatarFallback>
                </Avatar>
                <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate font-medium text-foreground group-hover:text-primary group-hover:underline">
                        {name}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                        {user.email}
                    </span>
                    {user.contact_number && (
                        <span className="truncate text-xs text-muted-foreground">
                            {user.contact_number}
                        </span>
                    )}
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>{role}</DialogTitle>
                    <DialogDescription>{name}</DialogDescription>
                </DialogHeader>
                <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-5">
                    <dl className="space-y-3 text-sm">
                        {details.map((detail) => (
                            <div
                                key={detail.label}
                                className="flex items-start gap-3"
                            >
                                <detail.icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                                <div className="min-w-0">
                                    <dt className="text-xs text-muted-foreground">
                                        {detail.label}
                                    </dt>
                                    <dd className="break-words">
                                        {detail.value}
                                    </dd>
                                </div>
                            </div>
                        ))}
                    </dl>
                    <div className="h-56 overflow-hidden rounded-lg border">
                        <StaticMap from={from} to={to} />
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
