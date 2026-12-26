import {
    ChartConfig,
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";
import PageHeader from "@/components/page-header";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import Layout from "@/layouts/Layout";
import { Booking } from "@/types";
import { cn, formatMoney } from "@/lib/utils";
import {
    getDateRangeForPeriod,
    summarizeBookings,
} from "@/lib/report-summary";
import type { ReportPeriod } from "@/lib/report-summary";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { DateRange } from "react-day-picker";
import { format } from "date-fns";
import {
    Calendar as CalendarIcon,
    CheckCircle2,
    ClipboardList,
    Route,
    Wallet,
    XCircle,
} from "lucide-react";
import { useState } from "react";

const chartConfig = {
    total_bookings: {
        label: "Bookings",
        color: "hsl(var(--chart-1))",
    },
    completed_bookings: {
        label: "Completed",
        color: "hsl(var(--chart-2))",
    },
    canceled_bookings: {
        label: "Canceled",
        color: "hsl(var(--chart-3))",
    },
} satisfies ChartConfig;

type Props = {
    title: string;
    description: string;
    bookings: Booking[];
};

const ReportsView = ({ title, description, bookings }: Props) => {
    const [date, setDate] = useState<DateRange | undefined>(() =>
        getDateRangeForPeriod("month")
    );
    const [activePeriod, setActivePeriod] = useState<ReportPeriod>("month");

    const handlePeriodChange = (period: ReportPeriod) => {
        setActivePeriod(period);
        setDate(getDateRangeForPeriod(period));
    };

    const { rows: filteredData, totals } = summarizeBookings(bookings, date);

    const stats = [
        {
            label: "Total bookings",
            value: totals.total_bookings.toString(),
            icon: ClipboardList,
        },
        {
            label: "Completed",
            value: totals.completed_bookings.toString(),
            icon: CheckCircle2,
        },
        {
            label: "Canceled",
            value: totals.canceled_bookings.toString(),
            icon: XCircle,
        },
        {
            label: "Earnings",
            value: `₱${formatMoney(totals.completed_earnings)}`,
            icon: Wallet,
        },
        {
            label: "Fare",
            value: `₱${formatMoney(totals.completed_fare)}`,
            icon: Route,
        },
    ];

    return (
        <Layout>
            <PageHeader title={title} description={description}>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            className={cn(
                                "w-[280px] justify-start text-left font-normal",
                                !date && "text-muted-foreground"
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date?.from ? (
                                date.to ? (
                                    <>
                                        {format(date.from, "LLL dd, y")} -{" "}
                                        {format(date.to, "LLL dd, y")}
                                    </>
                                ) : (
                                    format(date.from, "LLL dd, y")
                                )
                            ) : (
                                <span>Pick a date range</span>
                            )}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            initialFocus
                            mode="range"
                            defaultMonth={date?.from}
                            selected={date}
                            onSelect={setDate}
                            numberOfMonths={2}
                        />
                    </PopoverContent>
                </Popover>
            </PageHeader>

            <div className="mb-6 flex flex-wrap items-center gap-2">
                {(
                    [
                        ["week", "Week"],
                        ["month", "Month"],
                        ["year", "Year"],
                        ["all", "All time"],
                    ] as [ReportPeriod, string][]
                ).map(([period, label]) => (
                    <Button
                        key={period}
                        size="sm"
                        variant={
                            activePeriod === period ? "default" : "outline"
                        }
                        onClick={() => handlePeriodChange(period)}
                    >
                        {label}
                    </Button>
                ))}
            </div>

            <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {stats.map((stat) => (
                    <Card key={stat.label}>
                        <CardContent className="flex items-center gap-3 p-5">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                                <stat.icon className="h-5 w-5" />
                            </div>
                            <div className="min-w-0">
                                <p className="truncate text-xs text-muted-foreground">
                                    {stat.label}
                                </p>
                                <p className="truncate text-xl font-semibold">
                                    {stat.value}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Booking trend</CardTitle>
                </CardHeader>
                <CardContent className="px-2 pb-4 sm:px-6">
                    <ChartContainer
                        config={chartConfig}
                        className="aspect-auto h-[280px] w-full"
                    >
                        <AreaChart data={filteredData}>
                            <defs>
                                <linearGradient
                                    id="fillTotalBookings"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="var(--color-total_bookings)"
                                        stopOpacity={0.8}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="var(--color-total_bookings)"
                                        stopOpacity={0.1}
                                    />
                                </linearGradient>
                                <linearGradient
                                    id="fillCompletedBookings"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="var(--color-completed_bookings)"
                                        stopOpacity={0.8}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="var(--color-completed_bookings)"
                                        stopOpacity={0.1}
                                    />
                                </linearGradient>
                                <linearGradient
                                    id="fillCanceledBookings"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="var(--color-canceled_bookings)"
                                        stopOpacity={0.8}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="var(--color-canceled_bookings)"
                                        stopOpacity={0.1}
                                    />
                                </linearGradient>
                            </defs>
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="date"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                minTickGap={32}
                                tickFormatter={(value) => {
                                    const valueDate = new Date(value);
                                    return valueDate.toLocaleDateString("en-US", {
                                        month: "short",
                                        day: "numeric",
                                    });
                                }}
                            />
                            <ChartTooltip
                                cursor={false}
                                content={
                                    <ChartTooltipContent
                                        labelFormatter={(value) => {
                                            return new Date(
                                                value
                                            ).toLocaleDateString("en-US", {
                                                month: "short",
                                                day: "numeric",
                                            });
                                        }}
                                        indicator="dot"
                                    />
                                }
                            />
                            <Area
                                dataKey="total_bookings"
                                type="natural"
                                fill="url(#fillTotalBookings)"
                                stroke="var(--color-total_bookings)"
                                stackId="a"
                            />
                            <Area
                                dataKey="completed_bookings"
                                type="natural"
                                fill="url(#fillCompletedBookings)"
                                stroke="var(--color-completed_bookings)"
                                stackId="a"
                            />
                            <Area
                                dataKey="canceled_bookings"
                                type="natural"
                                fill="url(#fillCanceledBookings)"
                                stroke="var(--color-canceled_bookings)"
                                stackId="a"
                            />

                            <ChartLegend
                                accumulate="sum"
                                additive="sum"
                                content={<ChartLegendContent />}
                            />
                        </AreaChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </Layout>
    );
};

export default ReportsView;
