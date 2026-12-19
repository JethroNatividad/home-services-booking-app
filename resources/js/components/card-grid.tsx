import { ReactNode, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
    ArrowUpDown,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Filter,
    Inbox,
    Search,
    SearchX,
    X,
} from "lucide-react";

export type CardFilter<T> = {
    id: string;
    label?: string;
    accessor: (item: T) => string;
};

export type CardSort<T> = {
    id: string;
    label: string;
    accessor: (item: T) => string | number | Date;
    direction?: "asc" | "desc";
};

type CardGridProps<T> = {
    items: T[];
    renderItem: (item: T) => ReactNode;
    getSearchText: (item: T) => string;
    searchPlaceholder?: string;
    filters?: CardFilter<T>[];
    sortOptions?: CardSort<T>[];
    initialSortId?: string;
    itemName?: string;
    pageSizeOptions?: number[];
    initialPageSize?: number;
    gridClassName?: string;
    emptyTitle?: string;
    emptyDescription?: string;
};

function buildPageItems(current: number, total: number) {
    if (total <= 7) {
        return Array.from({ length: total }, (_, index) => index);
    }

    const items: Array<number | "ellipsis"> = [0];
    const start = Math.max(1, current - 1);
    const end = Math.min(total - 2, current + 1);

    if (start > 1) items.push("ellipsis");
    for (let page = start; page <= end; page += 1) items.push(page);
    if (end < total - 2) items.push("ellipsis");

    items.push(total - 1);
    return items;
}

function compareValues(
    a: string | number | Date,
    b: string | number | Date
) {
    if (typeof a === "number" && typeof b === "number") {
        return a - b;
    }

    if (a instanceof Date && b instanceof Date) {
        return a.getTime() - b.getTime();
    }

    return String(a).localeCompare(String(b), undefined, { numeric: true });
}

export function CardGrid<T>({
    items,
    renderItem,
    getSearchText,
    searchPlaceholder = "Search...",
    filters = [],
    sortOptions = [],
    initialSortId,
    itemName = "results",
    pageSizeOptions = [9, 12, 24, 48],
    initialPageSize = 9,
    gridClassName,
    emptyTitle = "Nothing here yet",
    emptyDescription = "Records will appear here once they're created.",
}: CardGridProps<T>) {
    const [search, setSearch] = useState("");
    const [activeFilters, setActiveFilters] = useState<
        Record<string, string | undefined>
    >({});
    const [sortId, setSortId] = useState(
        initialSortId ?? sortOptions[0]?.id ?? ""
    );
    const [pageIndex, setPageIndex] = useState(0);
    const [pageSize, setPageSize] = useState(initialPageSize);

    const filterOptions = filters.map((filter) => ({
        ...filter,
        values: Array.from(
            new Set(
                items
                    .map((item) => filter.accessor(item))
                    .filter((value) => value.length > 0)
            )
        ).sort((a, b) => a.localeCompare(b)),
    }));

    const activeSort =
        sortOptions.find((option) => option.id === sortId) ?? sortOptions[0];

    const filteredItems = useMemo(() => {
        const term = search.trim().toLowerCase();

        return items.filter((item) => {
            if (term && !getSearchText(item).toLowerCase().includes(term)) {
                return false;
            }

            return filters.every((filter) => {
                const active = activeFilters[filter.id];
                return !active || filter.accessor(item) === active;
            });
        });
    }, [items, search, activeFilters, filters, getSearchText]);

    const sortedItems = useMemo(() => {
        if (!activeSort) {
            return filteredItems;
        }

        return [...filteredItems].sort((a, b) => {
            const comparison = compareValues(
                activeSort.accessor(a),
                activeSort.accessor(b)
            );

            return activeSort.direction === "desc" ? -comparison : comparison;
        });
    }, [filteredItems, activeSort]);

    const pageCount = Math.max(1, Math.ceil(sortedItems.length / pageSize));
    const currentPage = Math.min(pageIndex, pageCount - 1);
    const pageStart = currentPage * pageSize;
    const pageItems = sortedItems.slice(pageStart, pageStart + pageSize);
    const rangeStart = sortedItems.length === 0 ? 0 : pageStart + 1;
    const rangeEnd = Math.min(pageStart + pageSize, sortedItems.length);
    const hasFilters =
        Boolean(search.trim()) || Object.values(activeFilters).some(Boolean);

    const updateSearch = (value: string) => {
        setSearch(value);
        setPageIndex(0);
    };

    const toggleFilter = (filterId: string, value: string) => {
        setActiveFilters((current) => ({
            ...current,
            [filterId]: current[filterId] === value ? undefined : value,
        }));
        setPageIndex(0);
    };

    const clearFilters = () => {
        setSearch("");
        setActiveFilters({});
        setPageIndex(0);
    };

    return (
        <div className="space-y-5">
            <div className="space-y-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full sm:max-w-sm">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={search}
                            onChange={(event) =>
                                updateSearch(event.target.value)
                            }
                            placeholder={searchPlaceholder}
                            aria-label={searchPlaceholder}
                            className="h-9 bg-card pl-9 pr-8 shadow-sm"
                        />
                        {search && (
                            <button
                                type="button"
                                onClick={() => updateSearch("")}
                                aria-label="Clear search"
                                className="absolute right-2 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        )}
                    </div>

                    {sortOptions.length > 0 && (
                        <Select
                            value={activeSort?.id ?? ""}
                            onValueChange={(value) => {
                                setSortId(value);
                                setPageIndex(0);
                            }}
                        >
                            <SelectTrigger
                                className="h-9 w-full bg-card shadow-sm sm:w-[210px]"
                                aria-label="Sort results"
                            >
                                <ArrowUpDown className="mr-2 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                                <SelectValue placeholder="Sort" />
                            </SelectTrigger>
                            <SelectContent align="end">
                                {sortOptions.map((option) => (
                                    <SelectItem
                                        key={option.id}
                                        value={option.id}
                                    >
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    )}
                </div>

                {filterOptions.length > 0 && (
                    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
                        {filterOptions.map((filter) => {
                            const active = activeFilters[filter.id];

                            return (
                                <div
                                    key={filter.id}
                                    className="flex min-w-0 items-center gap-2 sm:w-auto"
                                >
                                    <span className="flex shrink-0 items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                                        <Filter className="h-3 w-3" />
                                        {filter.label ??
                                            filter.id.replace(/_/g, " ")}
                                    </span>
                                    <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0">
                                        <Button
                                            type="button"
                                            variant={
                                                active ? "outline" : "default"
                                            }
                                            size="sm"
                                            className="h-7 shrink-0 rounded-full px-3 text-xs"
                                            onClick={() => {
                                                setActiveFilters((current) => ({
                                                    ...current,
                                                    [filter.id]: undefined,
                                                }));
                                                setPageIndex(0);
                                            }}
                                        >
                                            All
                                        </Button>
                                        {filter.values.map((value) => (
                                            <Button
                                                key={value}
                                                type="button"
                                                variant={
                                                    active === value
                                                        ? "default"
                                                        : "outline"
                                                }
                                                size="sm"
                                                className="h-7 shrink-0 rounded-full px-3 text-xs capitalize"
                                                onClick={() =>
                                                    toggleFilter(
                                                        filter.id,
                                                        value
                                                    )
                                                }
                                            >
                                                {value.replace(/_/g, " ")}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                <div className="flex items-center justify-between gap-3">
                    <p className="text-sm text-muted-foreground">
                        {sortedItems.length === 0 ? (
                            <>No {itemName} to show</>
                        ) : (
                            <>
                                Showing{" "}
                                <span className="font-medium text-foreground">
                                    {rangeStart}–{rangeEnd}
                                </span>{" "}
                                of{" "}
                                <span className="font-medium text-foreground">
                                    {sortedItems.length}
                                </span>{" "}
                                {itemName}
                            </>
                        )}
                    </p>
                    {hasFilters && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-7 shrink-0 px-2 text-xs text-muted-foreground"
                            onClick={clearFilters}
                        >
                            <X className="mr-1 h-3.5 w-3.5" />
                            Clear filters
                        </Button>
                    )}
                </div>
            </div>

            {pageItems.length > 0 ? (
                <div
                    className={cn(
                        "grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,23rem),1fr))] xl:gap-5",
                        gridClassName
                    )}
                >
                    {pageItems.map((item, index) => (
                        <div key={index} className="h-full">
                            {renderItem(item)}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed bg-card px-6 py-16 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                        {hasFilters ? (
                            <SearchX className="h-5 w-5" />
                        ) : (
                            <Inbox className="h-5 w-5" />
                        )}
                    </div>
                    <div className="space-y-1">
                        <p className="font-medium">
                            {hasFilters ? "No matching results" : emptyTitle}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            {hasFilters
                                ? "Try a different search term or clear your filters."
                                : emptyDescription}
                        </p>
                    </div>
                    {hasFilters && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="mt-1"
                            onClick={clearFilters}
                        >
                            Clear filters
                        </Button>
                    )}
                </div>
            )}

            <div className="flex items-center justify-center gap-3 px-1 sm:justify-between">
                <div className="hidden items-center gap-2 sm:flex">
                    <p className="text-sm text-muted-foreground">Per page</p>
                    <Select
                        value={`${pageSize}`}
                        onValueChange={(value) => {
                            setPageSize(Number(value));
                            setPageIndex(0);
                        }}
                    >
                        <SelectTrigger className="h-8 w-[72px]">
                            <SelectValue placeholder={pageSize} />
                        </SelectTrigger>
                        <SelectContent side="top">
                            {pageSizeOptions.map((size) => (
                                <SelectItem key={size} value={`${size}`}>
                                    {size}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="flex items-center gap-1.5">
                    <Button
                        variant="outline"
                        className="hidden h-8 w-8 p-0 lg:flex"
                        aria-label="First page"
                        onClick={() => setPageIndex(0)}
                        disabled={currentPage === 0}
                    >
                        <ChevronsLeft className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        className="h-8 w-8 p-0"
                        aria-label="Previous page"
                        onClick={() =>
                            setPageIndex((page) => Math.max(page - 1, 0))
                        }
                        disabled={currentPage === 0}
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>

                    <div className="hidden items-center gap-1 sm:flex">
                        {buildPageItems(currentPage, pageCount).map(
                            (item, index) =>
                                item === "ellipsis" ? (
                                    <span
                                        key={`ellipsis-${index}`}
                                        className="px-1 text-sm text-muted-foreground"
                                    >
                                        …
                                    </span>
                                ) : (
                                    <Button
                                        key={item}
                                        variant={
                                            item === currentPage
                                                ? "default"
                                                : "ghost"
                                        }
                                        className="h-8 min-w-8 px-2 text-xs tabular-nums"
                                        aria-label={`Page ${item + 1}`}
                                        aria-current={
                                            item === currentPage
                                                ? "page"
                                                : undefined
                                        }
                                        onClick={() => setPageIndex(item)}
                                    >
                                        {item + 1}
                                    </Button>
                                )
                        )}
                    </div>

                    <span className="px-1 text-sm font-medium sm:hidden">
                        Page {currentPage + 1} of {pageCount}
                    </span>

                    <Button
                        variant="outline"
                        className="h-8 w-8 p-0"
                        aria-label="Next page"
                        onClick={() =>
                            setPageIndex((page) =>
                                Math.min(page + 1, pageCount - 1)
                            )
                        }
                        disabled={currentPage >= pageCount - 1}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        className="hidden h-8 w-8 p-0 lg:flex"
                        aria-label="Last page"
                        onClick={() => setPageIndex(pageCount - 1)}
                        disabled={currentPage >= pageCount - 1}
                    >
                        <ChevronsRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
