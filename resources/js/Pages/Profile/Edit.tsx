import MapPicker from "@/components/map-picker";
import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Layout from "@/layouts/Layout";
import { useForm, usePage } from "@inertiajs/react";
import React from "react";
import { toast } from "sonner";

const Edit = () => {
    const user = usePage().props.auth.user;
    const { data, setData, put, processing, errors } = useForm({
        contact_number: user.contact_number,
        address: user.address,
        lat: user.lat,
        lng: user.lng,

        first_name: user.first_name,
        last_name: user.last_name,
        middle_name: user.middle_name,

        email: user.email,
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        put(route("profile.update"), {
            onSuccess: () => {
                toast.success("Profile updated successfully");
            },
        });
    };

    return (
        <Layout>
            <PageHeader
                title="Account"
                description="Manage your personal details and service location."
            />

            <Card className="max-w-4xl">
                <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="first_name">
                                        First name
                                    </Label>
                                    <Input
                                        id="first_name"
                                        type="text"
                                        autoComplete="given-name"
                                        value={data.first_name}
                                        onChange={(e) =>
                                            setData(
                                                "first_name",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Juan"
                                    />
                                    {errors.first_name && (
                                        <p className="text-sm text-destructive">
                                            {errors.first_name}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="middle_name">
                                        Middle name{" "}
                                        <span className="font-normal text-muted-foreground">
                                            (optional)
                                        </span>
                                    </Label>
                                    <Input
                                        id="middle_name"
                                        type="text"
                                        autoComplete="additional-name"
                                        value={data.middle_name}
                                        onChange={(e) =>
                                            setData(
                                                "middle_name",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Dela"
                                    />
                                    {errors.middle_name && (
                                        <p className="text-sm text-destructive">
                                            {errors.middle_name}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="last_name">
                                        Last name
                                    </Label>
                                    <Input
                                        id="last_name"
                                        type="text"
                                        autoComplete="family-name"
                                        value={data.last_name}
                                        onChange={(e) =>
                                            setData(
                                                "last_name",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Cruz"
                                    />
                                    {errors.last_name && (
                                        <p className="text-sm text-destructive">
                                            {errors.last_name}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="contact_number">
                                        Contact number
                                    </Label>
                                    <Input
                                        id="contact_number"
                                        type="tel"
                                        autoComplete="tel"
                                        value={data.contact_number}
                                        onChange={(e) =>
                                            setData(
                                                "contact_number",
                                                e.target.value
                                            )
                                        }
                                        placeholder="09123456789"
                                    />
                                    {errors.contact_number && (
                                        <p className="text-sm text-destructive">
                                            {errors.contact_number}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Location</Label>
                                <MapPicker
                                    setLocation={({ address, lat, lng }) => {
                                        setData({
                                            ...data,
                                            address,
                                            lat: String(lat),
                                            lng: String(lng),
                                        });
                                    }}
                                    initialLocation={{
                                        address: data.address,
                                        lat: parseFloat(data.lat),
                                        lng: parseFloat(data.lng),
                                    }}
                                />
                                {errors.address && (
                                    <p className="text-sm text-destructive">
                                        {errors.address}
                                    </p>
                                )}
                                {errors.lat && (
                                    <p className="text-sm text-destructive">
                                        {errors.lat}
                                    </p>
                                )}
                                {errors.lng && (
                                    <p className="text-sm text-destructive">
                                        {errors.lng}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Button type="submit" disabled={processing}>
                                {processing
                                    ? "Saving..."
                                    : "Save changes"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </Layout>
    );
};

export default Edit;
