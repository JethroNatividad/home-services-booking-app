import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const formatMoney = (amount: number): string => {
    return amount.toLocaleString("en-PH", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
};

export function getFullName(user: {
    first_name: string;
    middle_name?: string | null;
    last_name: string;
}): string {
    return [user.first_name, user.middle_name, user.last_name]
        .filter(Boolean)
        .join(" ");
}

export function getInitials(user: {
    first_name: string;
    last_name: string;
}): string {
    return `${user.first_name?.[0] ?? ""}${user.last_name?.[0] ?? ""}`.toUpperCase();
}
