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
import type { Service, Category } from "@/types";
import { useForm } from "@inertiajs/react";
import { Link } from "@inertiajs/react";
import React from "react";

type Props = {
    categories: Category[];
    service: Service;
};

const Edit = ({ categories, service }: Props) => {
    const { data, setData, post, processing, errors } = useForm({
        category_id: service.category.id.toString(),
        name: service.name,
        description: service.description,
        price: service.price.toString(),
        images: null as FileList | null,
        initial_fare: service.initial_fare.toString(),
        fare_per_km: service.fare_per_km.toString(),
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
        post(route("services.update", service.id), {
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
                title="Edit service"
                description="Update the details customers see when booking this service."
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
                                Leave empty to keep the current images. Upload
                                new images to replace them.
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
                                {processing ? "Saving..." : "Save changes"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </Layout>
    );
};

export default Edit;
