import { Head, Link } from "@inertiajs/react";
import { CheckCircle2 } from "lucide-react";
import { PropsWithChildren } from "react";
import ApplicationLogo from "@/components/application-logo";

type Props = PropsWithChildren<{
    title: string;
    heading: string;
    description: string;
}>;

const highlights = [
    "Trusted local professionals in Zamboanga City",
    "Upfront fares and transparent pricing",
    "Easy scheduling and booking history",
];

export default function AuthLayout({
    title,
    heading,
    description,
    children,
}: Props) {
    return (
        <div className="grid min-h-screen lg:grid-cols-2">
            <Head title={title} />

            <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex">
                <Link href="/" className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground/15">
                        <ApplicationLogo className="h-4 w-4 fill-current" />
                    </div>
                    <span className="text-lg font-semibold tracking-tight">
                        Home Services
                    </span>
                </Link>

                <div className="max-w-md space-y-6">
                    <h2 className="text-3xl font-semibold leading-tight tracking-tight">
                        Home help, booked in minutes.
                    </h2>
                    <ul className="space-y-3 text-sm text-primary-foreground/85">
                        {highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <p className="text-xs text-primary-foreground/70">
                    &copy; {new Date().getFullYear()} Home Services
                </p>
            </aside>

            <main className="flex items-center justify-center px-4 py-10 sm:px-6">
                <div className="w-full max-w-md">
                    <Link
                        href="/"
                        className="mb-8 flex items-center gap-2.5 lg:hidden"
                    >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                            <ApplicationLogo className="h-4 w-4 fill-current" />
                        </div>
                        <span className="text-lg font-semibold tracking-tight">
                            Home Services
                        </span>
                    </Link>

                    <div className="mb-6 space-y-1.5">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            {heading}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {description}
                        </p>
                    </div>

                    {children}
                </div>
            </main>
        </div>
    );
}
