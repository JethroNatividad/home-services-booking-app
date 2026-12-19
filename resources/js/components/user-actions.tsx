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
import { Button, buttonVariants } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User } from "@/types";
import { Link } from "@inertiajs/react";
import { Ban, MoreHorizontal, Undo2 } from "lucide-react";

export function UserActions({ user }: { user: User }) {
    const isActive = user.status === "active";

    return (
        <AlertDialog>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0 text-muted-foreground"
                    >
                        <span className="sr-only">Open actions</span>
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <AlertDialogTrigger asChild>
                        <DropdownMenuItem
                            className={
                                isActive
                                    ? "text-destructive focus:text-destructive"
                                    : undefined
                            }
                        >
                            {isActive ? (
                                <Ban className="mr-2 h-4 w-4" />
                            ) : (
                                <Undo2 className="mr-2 h-4 w-4" />
                            )}
                            {isActive ? "Ban user" : "Unban user"}
                        </DropdownMenuItem>
                    </AlertDialogTrigger>
                </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        {isActive ? "Ban this user?" : "Unban this user?"}
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        {isActive
                            ? "The user will lose access to their account until they are unbanned."
                            : "The user will regain access to their account."}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>No, go back</AlertDialogCancel>
                    <AlertDialogAction
                        asChild
                        className={
                            isActive
                                ? buttonVariants({ variant: "destructive" })
                                : undefined
                        }
                    >
                        <Link
                            method="post"
                            href={route(isActive ? "ban" : "unban", {
                                user: user.id,
                            })}
                        >
                            {isActive ? "Yes, ban" : "Yes, unban"}
                        </Link>
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
