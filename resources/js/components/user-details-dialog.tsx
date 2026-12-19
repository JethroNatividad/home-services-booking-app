import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import StaticMap from "@/components/static-map";
import { User } from "@/types";
import { Mail, MapPin, Phone } from "lucide-react";

type Props = {
    role: string;
    user: User;
    from: { lat: number; lng: number };
    to: { lat: number; lng: number };
};

export function UserDetailsDialog({ role, user, from, to }: Props) {
    const name = [user.first_name, user.middle_name, user.last_name]
        .filter(Boolean)
        .join(" ");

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
            <DialogTrigger className="rounded text-left font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                <span>{name}</span>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xl">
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
