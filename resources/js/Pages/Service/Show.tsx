import { ReviewCard } from "@/components/review-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatMoney } from "@/lib/utils";
import Layout from "@/layouts/Layout";
import { Service } from "@/types";
import {
    ChevronLeft,
    ImageIcon,
    MapPin,
    Star,
    User,
} from "lucide-react";
import { useState } from "react";
import { BookingModal } from "./book-modal";
import { usePage } from "@inertiajs/react";

type Props = {
    service: Service;
};

const Show = ({ service }: Props) => {
    const user = usePage().props.auth.user;
    const [isOpen, setIsOpen] = useState(false);
    const [activeImage, setActiveImage] = useState(0);

    const images = service.images ?? [];
    const isOwnService = service.user.id === user.id;
    const rating = Number(service.rating || 0);

    return (
        <Layout>
            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <Button
                        variant="outline"
                        size="icon"
                        aria-label="Go back"
                        onClick={() => window.history.back()}
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <span className="text-sm text-muted-foreground">
                        {service.category.name}
                    </span>
                </div>

                <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
                    <div className="space-y-6">
                        <div className="space-y-3">
                            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border bg-muted">
                                {images.length > 0 ? (
                                    <img
                                        src={images[activeImage]}
                                        alt={service.name}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                                        <ImageIcon className="h-10 w-10" />
                                    </div>
                                )}
                            </div>
                            {images.length > 1 && (
                                <div className="grid grid-cols-5 gap-2">
                                    {images.map((image, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            onClick={() =>
                                                setActiveImage(index)
                                            }
                                            className={`relative h-16 overflow-hidden rounded-lg border-2 transition-colors ${
                                                activeImage === index
                                                    ? "border-primary"
                                                    : "border-transparent"
                                            }`}
                                        >
                                            <img
                                                src={image}
                                                alt={`${service.name} thumbnail ${
                                                    index + 1
                                                }`}
                                                className="h-full w-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <Card>
                            <CardContent className="space-y-3 p-6">
                                <h2 className="text-lg font-semibold">
                                    About this service
                                </h2>
                                <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
                                    {service.description}
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    <aside className="h-fit space-y-4 lg:sticky lg:top-20">
                        <Card>
                            <CardContent className="space-y-4 p-6">
                                <Badge variant="secondary">
                                    {service.category.name}
                                </Badge>
                                <h1 className="text-2xl font-semibold tracking-tight">
                                    {service.name}
                                </h1>

                                <div className="flex items-center gap-1.5">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-4 w-4 ${
                                                i < Math.floor(rating)
                                                    ? "fill-amber-400 text-amber-400"
                                                    : "text-muted"
                                            }`}
                                        />
                                    ))}
                                    <span className="ml-1 text-sm font-medium">
                                        {rating.toFixed(1)}
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                        ({service.review_count} reviews)
                                    </span>
                                </div>

                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Starting price
                                    </p>
                                    <p className="text-3xl font-bold tracking-tight">
                                        ₱{formatMoney(Number(service.price))}
                                    </p>
                                </div>

                                <Separator />

                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-foreground">
                                            <User className="h-4 w-4" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="truncate font-medium">
                                                {service.user.first_name}{" "}
                                                {service.user.last_name}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Service provider
                                            </p>
                                        </div>
                                    </div>
                                    {service.user.address && (
                                        <p className="flex items-start gap-1.5 text-muted-foreground">
                                            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                            {service.user.address}
                                        </p>
                                    )}
                                </div>

                                <Button
                                    className="w-full"
                                    size="lg"
                                    onClick={() => setIsOpen(true)}
                                    disabled={isOwnService}
                                >
                                    Book now
                                </Button>
                                {isOwnService && (
                                    <p className="text-center text-xs text-muted-foreground">
                                        You can&apos;t book your own service.
                                    </p>
                                )}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="space-y-2 p-5 text-sm">
                                <p className="font-medium">Fare breakdown</p>
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Base fare</span>
                                    <span>
                                        ₱
                                        {formatMoney(
                                            Number(service.initial_fare)
                                        )}
                                    </span>
                                </div>
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Per kilometer</span>
                                    <span>
                                        ₱
                                        {formatMoney(
                                            Number(service.fare_per_km)
                                        )}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </aside>
                </div>

                <BookingModal
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}
                    service={service}
                />

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold tracking-tight">
                        Reviews
                    </h2>
                    {service.ratings.length === 0 ? (
                        <div className="rounded-xl border border-dashed bg-card px-6 py-12 text-center">
                            <p className="font-medium">No reviews yet</p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Be the first to book and review this service.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-2">
                            {service.ratings.map((review) => (
                                <ReviewCard key={review.id} {...review} />
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </Layout>
    );
};

export default Show;
