import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import AuthLayout from "@/layouts/AuthLayout";
import { Link, useForm } from "@inertiajs/react";
import { FormEventHandler } from "react";

type Props = {
    role: "service_provider" | "customer";
};

const Register = ({ role }: Props) => {
    const { data, setData, post, processing, errors } = useForm({
        role,
        first_name: "",
        last_name: "",
        middle_name: "",
        email: "",
        password: "",
        confirm_password: "",
    });

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route("register"));
    };

    return (
        <AuthLayout
            title="Sign up"
            heading="Create your account"
            description="Join as a customer or offer your services as a provider."
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="role">I am a</Label>
                    <Select
                        onValueChange={(value) =>
                            setData("role", value as Props["role"])
                        }
                        value={data.role}
                    >
                        <SelectTrigger id="role">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="customer">
                                Customer looking for services
                            </SelectItem>
                            <SelectItem value="service_provider">
                                Service provider
                            </SelectItem>
                        </SelectContent>
                    </Select>
                    {errors.role && (
                        <p className="text-sm text-destructive">
                            {errors.role}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="first_name">First name</Label>
                        <Input
                            id="first_name"
                            type="text"
                            autoComplete="given-name"
                            value={data.first_name}
                            onChange={(e) =>
                                setData("first_name", e.target.value)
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
                        <Label htmlFor="last_name">Last name</Label>
                        <Input
                            id="last_name"
                            type="text"
                            autoComplete="family-name"
                            value={data.last_name}
                            onChange={(e) =>
                                setData("last_name", e.target.value)
                            }
                            placeholder="Cruz"
                        />
                        {errors.last_name && (
                            <p className="text-sm text-destructive">
                                {errors.last_name}
                            </p>
                        )}
                    </div>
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
                            setData("middle_name", e.target.value)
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
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                        placeholder="name@example.com"
                    />
                    {errors.email && (
                        <p className="text-sm text-destructive">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            autoComplete="new-password"
                            value={data.password}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                        />
                        {errors.password && (
                            <p className="text-sm text-destructive">
                                {errors.password}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="confirm_password">
                            Confirm password
                        </Label>
                        <Input
                            id="confirm_password"
                            type="password"
                            autoComplete="new-password"
                            value={data.confirm_password}
                            onChange={(e) =>
                                setData("confirm_password", e.target.value)
                            }
                        />
                        {errors.confirm_password && (
                            <p className="text-sm text-destructive">
                                {errors.confirm_password}
                            </p>
                        )}
                    </div>
                </div>

                <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={processing}
                >
                    {processing ? "Creating account..." : "Create account"}
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link
                        href={route("login")}
                        className="font-medium text-primary hover:underline"
                    >
                        Log in
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
};

export default Register;
