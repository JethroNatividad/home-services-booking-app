import {
    Clipboard,
    Home,
    LayoutDashboard,
    Notebook,
    Users,
    Wrench,
} from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";

import { Link } from "@inertiajs/react";
import { User } from "@/types";
import { NavUser } from "./nav-user";
import ApplicationLogo from "./application-logo";

type MenuItem = {
    title: string;
    icon: React.FC;
    name: string;
};

const serviceProviderItems: MenuItem[] = [
    {
        title: "Dashboard",
        icon: Home,
        name: "dashboard",
    },
    {
        title: "Bookings",
        icon: Notebook,
        name: "service_provider.bookings.index",
    },
    {
        title: "Reports",
        icon: Clipboard,
        name: "reports.index",
    },
];

const customerItems: MenuItem[] = [
    {
        title: "Dashboard",
        icon: Wrench,
        name: "dashboard",
    },
    {
        title: "Bookings",
        icon: Notebook,
        name: "customer.bookings.index",
    },
];

const adminItems: MenuItem[] = [
    {
        title: "Dashboard",
        icon: LayoutDashboard,
        name: "dashboard",
    },
    {
        title: "Bookings",
        icon: Notebook,
        name: "admin.bookings.index",
    },
    {
        title: "Reports",
        icon: Clipboard,
        name: "admin.reports.index",
    },
    {
        title: "Users",
        icon: Users,
        name: "manage-users",
    },
];

type AppSidebarProps = {
    user: User;
};

export function AppSidebar({ user }: AppSidebarProps) {
    const items =
        user.role === "service_provider"
            ? serviceProviderItems
            : user.role === "customer"
            ? customerItems
            : adminItems;

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <Link href="/">
                    <SidebarMenuButton size="lg" className="gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                            <ApplicationLogo className="h-4 w-4 fill-current" />
                        </div>
                        <span className="truncate text-base font-semibold">
                            Home Services
                        </span>
                    </SidebarMenuButton>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Menu</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        tooltip={item.title}
                                        isActive={route().current(
                                            item.name
                                        )}
                                    >
                                        <Link href={route(item.name)}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <NavUser user={user} />
            </SidebarFooter>
        </Sidebar>
    );
}
