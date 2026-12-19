import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ServiceRating } from "@/types";

export function ReviewCard({ rating, user, review }: ServiceRating) {
    return (
        <Card>
            <CardContent className="p-5">
                <div className="flex items-center gap-3">
                    <Avatar>
                        <AvatarImage src="" alt={user.first_name} />
                        <AvatarFallback className="bg-accent text-accent-foreground">
                            {user.first_name.charAt(0)}
                            {user.last_name.charAt(0)}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold">
                            {user.first_name} {user.middle_name}{" "}
                            {user.last_name}
                        </p>
                        <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                        i < rating
                                            ? "fill-amber-400 text-amber-400"
                                            : "text-muted-foreground/30"
                                    }`}
                                />
                            ))}
                            <span className="ml-2 text-sm text-muted-foreground">
                                {Number(rating).toFixed(1)}
                            </span>
                        </div>
                    </div>
                </div>
                {review && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {review}
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
