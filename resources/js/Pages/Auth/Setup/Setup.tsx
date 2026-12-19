import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AuthLayout from "@/layouts/AuthLayout";
import MapPicker from "@/components/map-picker";
import { useForm } from "@inertiajs/react";

const Setup = () => {
    const { data, setData, post, processing, errors } = useForm({
        contact_number: "",
        address: "",
        lat: "",
        lng: "",
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post(route("complete-setup"));
    };

    return (
        <AuthLayout
            title="Complete setup"
            heading="One last step"
            description="Add your contact details and location so we can match you with nearby services."
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="contact_number">Contact number</Label>
                    <Input
                        id="contact_number"
                        type="tel"
                        autoComplete="tel"
                        value={data.contact_number}
                        onChange={(e) =>
                            setData("contact_number", e.target.value)
                        }
                        placeholder="09123456789"
                    />
                    {errors.contact_number && (
                        <p className="text-sm text-destructive">
                            {errors.contact_number}
                        </p>
                    )}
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

                <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={processing}
                >
                    {processing ? "Saving..." : "Complete setup"}
                </Button>
            </form>
        </AuthLayout>
    );
};

export default Setup;
