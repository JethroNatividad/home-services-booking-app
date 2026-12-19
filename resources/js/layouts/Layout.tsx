import { AppSidebar } from "@/components/app-sidebar";
import {
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { usePage } from "@inertiajs/react";
import { PropsWithChildren } from "react";
import Cookies from "js-cookie";
import { Toaster } from "@/components/ui/sonner";

export default function Layout({ children }: PropsWithChildren) {
    const user = usePage().props.auth.user;
    const defaultOpen = Cookies.get("sidebar:state") === "true";

    return (
        <SidebarProvider defaultOpen={defaultOpen}>
            <AppSidebar user={user} />
            <main className="flex min-h-screen w-full min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/70 sm:px-6">
                    <SidebarTrigger className="-ml-1" />
                    <Separator orientation="vertical" className="mr-1 h-4" />
                    <span className="text-sm font-medium text-muted-foreground">
                        Home Services
                    </span>
                </header>
                <div className="mx-auto w-full max-w-screen-2xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
                    {children}
                </div>
            </main>
            <Toaster richColors position="top-right" />
        </SidebarProvider>
    );
}
