import BackButton from "@/components/back-button";
import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/layouts/Layout";
import { Booking } from "@/types";
import { useForm } from "@inertiajs/react";
import { Star } from "lucide-react";
import React from "react";

type Props = {
    booking: Booking;
};

const Create = ({ booking }: Props) => {
    const { data, setData, post, processing, errors } = useForm({
        booking_id: booking.id,
        rating: 0,
        review: "",
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post(route("reviews.store"));
    };

    return (
        <Layout>
            <div className="mb-4">
                <BackButton />
            </div>
            <PageHeader
                title={`Rate ${booking.service.name}`}
                description="Share your experience to help other customers."
            />

            <Card className="max-w-2xl">
                <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <Label>Rating</Label>
                            <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        aria-label={`${star} star${
                                            star > 1 ? "s" : ""
                                        }`}
                                        aria-pressed={star <= data.rating}
                                        className="rounded-md p-1 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                        onClick={() => setData("rating", star)}
                                    >
                                        <Star
                                            className={`h-8 w-8 ${
                                                star <= data.rating
                                                    ? "fill-amber-400 text-amber-400"
                                                    : "text-muted-foreground/40"
                                            }`}
                                        />
                                    </button>
                                ))}
                            </div>
                            {errors.rating && (
                                <p className="text-sm text-destructive">
                                    {errors.rating}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="review">Review</Label>
                            <Textarea
                                id="review"
                                value={data.review}
                                onChange={(e) =>
                                    setData("review", e.target.value)
                                }
                                placeholder="What went well? Anything others should know?"
                                rows={5}
                            />
                            {errors.review && (
                                <p className="text-sm text-destructive">
                                    {errors.review}
                                </p>
                            )}
                        </div>

                        <div className="flex justify-end">
                            <Button type="submit" disabled={processing}>
                                {processing ? "Submitting..." : "Submit review"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </Layout>
    );
};

export default Create;
