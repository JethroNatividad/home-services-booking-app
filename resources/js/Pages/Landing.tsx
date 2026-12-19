import { Link } from "@inertiajs/react";
import {
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    ShieldCheck,
    Star,
    Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ApplicationLogo from "@/components/application-logo";

const steps = [
    {
        icon: Wrench,
        title: "Browse and book",
        description:
            "Find trusted local professionals for everything from cleaning to repairs.",
    },
    {
        icon: CalendarDays,
        title: "Pick your schedule",
        description:
            "Choose the date and time that works for you, and track the booking.",
    },
    {
        icon: ShieldCheck,
        title: "Relax and get it done",
        description:
            "Your provider arrives, completes the job, and leaves your home better.",
    },
];

const Landing = () => {
    return (
        <div className="min-h-screen bg-background">
            <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/70">
                <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
                    <Link href="/" className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                            <ApplicationLogo className="h-4 w-4 fill-current" />
                        </div>
                        <span className="text-lg font-semibold tracking-tight">
                            Home Services
                        </span>
                    </Link>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <DropdownMenu>
                            <Button asChild>
                                <DropdownMenuTrigger>Get started</DropdownMenuTrigger>
                            </Button>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem asChild>
                                    <Link
                                        href={route("register", {
                                            role: "customer",
                                        })}
                                        className="flex w-full items-center justify-between gap-4"
                                    >
                                        Book a service
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link
                                        href={route("register", {
                                            role: "service_provider",
                                        })}
                                        className="flex w-full items-center justify-between gap-4"
                                    >
                                        Offer services
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <Button variant="outline" asChild>
                            <Link href={route("login")}>Log in</Link>
                        </Button>
                    </div>
                </div>
            </header>

            <main>
                <section className="relative isolate overflow-hidden border-b">
                    <img
                        src="/images/hero.jpg"
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[hsl(195_40%_10%)]/90 via-[hsl(195_40%_12%)]/75 to-[hsl(195_40%_12%)]/40" />
                    <div className="relative container mx-auto px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
                        <div className="max-w-2xl text-white">
                            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-white/90 backdrop-blur">
                                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                Trusted home services in Zamboanga City
                            </span>
                            <h1 className="mb-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                                Home help, booked in minutes.
                            </h1>
                            <p className="mb-8 max-w-xl text-base text-white/85 sm:text-lg">
                                Connect with vetted local professionals for
                                repairs, cleaning, and more. Upfront fares, easy
                                scheduling, and real reviews.
                            </p>
                            <div className="flex flex-col gap-3 sm:flex-row">
                                <Button size="lg" asChild>
                                    <Link href="/register?role=customer">
                                        Find a service
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button
                                    size="lg"
                                    variant="secondary"
                                    asChild
                                >
                                    <Link href="/register?role=service_provider">
                                        Offer your services
                                    </Link>
                                </Button>
                            </div>
                            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                                    Verified providers
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                                    Transparent fares
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                                    Flexible scheduling
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-20">
                    <div className="mb-10 max-w-xl">
                        <h2 className="mb-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                            How it works
                        </h2>
                        <p className="text-muted-foreground">
                            Three simple steps from needing a hand to getting
                            the job done.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {steps.map((step, index) => (
                            <div
                                key={step.title}
                                className="rounded-xl border bg-card p-6 shadow-sm"
                            >
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                                        <step.icon className="h-5 w-5" />
                                    </div>
                                    <span className="text-sm font-medium text-muted-foreground">
                                        0{index + 1}
                                    </span>
                                </div>
                                <h3 className="mb-2 text-lg font-semibold">
                                    {step.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="container mx-auto px-4 pb-20 sm:px-6">
                    <div className="rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12 sm:py-16">
                        <h2 className="mb-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                            Ready to get started?
                        </h2>
                        <p className="mx-auto mb-8 max-w-xl text-sm text-primary-foreground/80 sm:text-base">
                            Book a trusted professional for your home, or grow
                            your business by offering your services.
                        </p>
                        <div className="flex flex-col justify-center gap-3 sm:flex-row">
                            <Button
                                size="lg"
                                variant="secondary"
                                asChild
                            >
                                <Link href="/register?role=customer">
                                    Book a service
                                </Link>
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                                asChild
                            >
                                <Link href="/register?role=service_provider">
                                    Become a provider
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="border-t">
                <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6">
                    <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-primary-foreground">
                            <ApplicationLogo className="h-3 w-3 fill-current" />
                        </div>
                        <span>Home Services</span>
                    </div>
                    <p>
                        &copy; {new Date().getFullYear()} Home Services. All
                        rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
