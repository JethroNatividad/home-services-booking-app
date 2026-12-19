import BackButton from "@/components/back-button";
import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/layouts/Layout";
import { ServiceRating } from "@/types";
import { useForm } from "@inertiajs/react";
import { Star } from "lucide-react";
import React from "react";

type Props = {
    review: ServiceRating;
};

const Edit = ({ review }: Props) => {
    const { data, setData, put, processing, errors } = useForm({
        rating: review.rating,
        review: review.review,
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        put(route("reviews.update", review.id));
    };

    return (
        <Layout>
            <div className="mb-4">
                <BackButton />
            </div>
            <PageHeader
                title={`Edit rating for ${review.service.name}`}
                description="Update your rating and review."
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
                                placeholder="Write your review here..."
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
                                {processing ? "Saving..." : "Update review"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </Layout>
    );
};

export default Edit;
