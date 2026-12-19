import { ImageIcon, Star, User } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Service } from "@/types";
import { Link, usePage } from "@inertiajs/react";
import { Button } from "./ui/button";
import { formatMoney } from "@/lib/utils";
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

export default function ServiceCard({
    images,
    user,
    description,
    price,
    category,
    rating,
    review_count,
    name,
    id,
}: Service) {
    const currentUser = usePage().props.auth.user;
    const canManage = currentUser.id === user.id || currentUser.role === "admin";
    const hasImage = images?.length > 0;

    return (
        <Card className="group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
            <Link href={route("services.show", { service: id })}>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    {hasImage ? (
                        <img
                            src={images[0]}
                            alt={name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                            <ImageIcon className="h-8 w-8" />
                        </div>
                    )}
                    <Badge
                        variant="secondary"
                        className="absolute left-3 top-3 bg-background/90 backdrop-blur"
                    >
                        {category.name}
                    </Badge>
                </div>
                <CardContent className="flex flex-1 flex-col gap-2.5 p-5">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <User className="h-3.5 w-3.5" />
                        <span className="truncate">
                            {user.first_name} {user.last_name}
                        </span>
                    </div>
                    <h3 className="line-clamp-1 text-base font-semibold">
                        {name}
                    </h3>
                    <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {description}
                    </p>
                    <div className="mt-auto flex items-end justify-between pt-3">
                        <div>
                            <p className="text-xs text-muted-foreground">
                                Starts at
                            </p>
                            <p className="text-lg font-bold">
                                ₱{formatMoney(Number(price))}
                            </p>
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                            <span className="font-medium">
                                {Number(rating || 0).toFixed(1)}
                            </span>
                            <span className="text-muted-foreground">
                                ({review_count})
                            </span>
                        </div>
                    </div>
                </CardContent>
            </Link>
            {canManage && (
                <CardFooter className="flex gap-2 border-t bg-muted/40 px-5 py-3">
                    <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="flex-1"
                    >
                        <Link href={route("services.edit", { service: id })}>
                            Edit
                        </Link>
                    </Button>

                    <AlertDialog>
                        <Button variant="destructive" size="sm" asChild>
                            <AlertDialogTrigger>Delete</AlertDialogTrigger>
                        </Button>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>
                                    Delete this service?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. The service
                                    and its bookings will be permanently
                                    removed.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <Button asChild variant="destructive">
                                    <AlertDialogAction asChild>
                                        <Link
                                            href={route("services.destroy", {
                                                service: id,
                                            })}
                                            method="delete"
                                        >
                                            Delete
                                        </Link>
                                    </AlertDialogAction>
                                </Button>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </CardFooter>
            )}
        </Card>
    );
}
