import BackButton from "@/components/back-button";
import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/layouts/Layout";
import { Category } from "@/types";
import { useForm } from "@inertiajs/react";
import { Link } from "@inertiajs/react";
import React from "react";

type Props = {
    categories: Category[];
};

const Create = ({ categories }: Props) => {
    const { data, setData, post, processing, errors } = useForm({
        category_id: "",
        name: "",
        description: "",
        price: "",
        initial_fare: "",
        fare_per_km: "",
        images: null as FileList | null,
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("category_id", data.category_id);
        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("price", data.price);
        formData.append("initial_fare", data.initial_fare);
        formData.append("fare_per_km", data.fare_per_km);

        if (data.images) {
            Array.from(data.images).forEach((file) => {
                formData.append("images[]", file);
            });
        }
        post(route("services.store"), {
            forceFormData: true,
            data: formData,
            preserveScroll: true,
        });
    };

    return (
        <Layout>
            <div className="mb-4">
                <BackButton />
            </div>
            <PageHeader
                title="Create service"
                description="List a new service so customers can find and book you."
            />

            <Card className="max-w-3xl">
                <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="category_id">Category</Label>
                            <Select
                                onValueChange={(value) =>
                                    setData("category_id", value)
                                }
                                value={data.category_id}
                            >
                                <SelectTrigger id="category_id">
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((category) => (
                                        <SelectItem
                                            key={category.id}
                                            value={category.id.toString()}
                                        >
                                            {category.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.category_id && (
                                <p className="text-sm text-destructive">
                                    {errors.category_id}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="name">Service name</Label>
                            <Input
                                id="name"
                                type="text"
                                value={data.name}
                                onChange={(e) =>
                                    setData("name", e.target.value)
                                }
                                placeholder="e.g. Leak detection and pipe repair"
                            />
                            {errors.name && (
                                <p className="text-sm text-destructive">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                value={data.description}
                                onChange={(e) =>
                                    setData("description", e.target.value)
                                }
                                placeholder="Describe what the service includes, what's covered, and any details customers should know."
                                rows={5}
                            />
                            {errors.description && (
                                <p className="text-sm text-destructive">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div className="space-y-2">
                                <Label htmlFor="price">Base price (₱)</Label>
                                <Input
                                    id="price"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={data.price}
                                    onChange={(e) =>
                                        setData("price", e.target.value)
                                    }
                                    placeholder="500"
                                />
                                {errors.price && (
                                    <p className="text-sm text-destructive">
                                        {errors.price}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="initial_fare">
                                    Initial fare (₱)
                                </Label>
                                <Input
                                    id="initial_fare"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={data.initial_fare}
                                    onChange={(e) =>
                                        setData(
                                            "initial_fare",
                                            e.target.value
                                        )
                                    }
                                    placeholder="150"
                                />
                                {errors.initial_fare && (
                                    <p className="text-sm text-destructive">
                                        {errors.initial_fare}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="fare_per_km">
                                    Fare per km (₱)
                                </Label>
                                <Input
                                    id="fare_per_km"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={data.fare_per_km}
                                    onChange={(e) =>
                                        setData("fare_per_km", e.target.value)
                                    }
                                    placeholder="20"
                                />
                                {errors.fare_per_km && (
                                    <p className="text-sm text-destructive">
                                        {errors.fare_per_km}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="images">Images</Label>
                            <Input
                                id="images"
                                type="file"
                                multiple
                                accept="image/jpeg,image/png"
                                onChange={(e) =>
                                    setData("images", e.target.files)
                                }
                            />
                            <p className="text-xs text-muted-foreground">
                                Upload one or more JPEG or PNG images, up to 2
                                MB each.
                            </p>
                            {errors.images && (
                                <p className="text-sm text-destructive">
                                    {errors.images}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
                            <Button variant="outline" asChild>
                                <Link href={route("dashboard")}>Cancel</Link>
                            </Button>
                            <Button type="submit" disabled={processing}>
                                {processing
                                    ? "Creating..."
                                    : "Create service"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </Layout>
    );
};

export default Create;
