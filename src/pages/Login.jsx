import placeholder from "@/assets/placeholder.svg";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLoading } from "@/store/global";
import { useAuth } from "@/store/login";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CircleDashed } from "lucide-react";

export function Login() {
    const location = useLocation();
    const navigate = useNavigate();
    const postLogin = useAuth((state) => state.postLogin);
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);

    const [data, setData] = useState({
        email: "admin@admin.com",
        password: "password"
    });

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    };

    useEffect(() => {
        if (new URLSearchParams(location.search).get("type") == "unauthenticated")
            toast.error("You need to login to access this page.");
    }, []);

    return (
        <div className="w-full lg:grid lg:grid-cols-2 min-h-screen">
            <div className="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
                <div className="absolute inset-0 bg-zinc-900" />
                <div className="relative z-20 flex items-center text-lg font-medium">ALFA DIGIMEDIKA</div>
                <div className="relative z-20 mt-auto">
                    <blockquote className="space-y-2">
                        <p className="text-lg">
                            Alfa Digimedika adalah marketplace berbasis online digital platform milik PT. Alfa Digimedika Utama yang
                            memberikan <span className="italic font-bold">One Stop Solution & Services</span>.
                        </p>
                        <footer className="text-sm">- Rocky Valentino</footer>
                    </blockquote>
                </div>
            </div>
            <div className="flex items-center justify-center py-12">
                <div className="mx-auto grid w-[350px] gap-6">
                    <div className="flex flex-col items-center gap-2 text-center">
                        <h1 className="text-3xl font-bold">Login</h1>
                        <p className="text-balance text-muted-foreground">Enter your credentials below to login to your account</p>
                    </div>
                    <div className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                autoComplete="new-email"
                                value={data.email || ""}
                                onChange={handleChange}
                                id="email"
                                name="email"
                                type="email"
                                placeholder="admin@dirait.com"
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <div className="flex items-center">
                                <Label htmlFor="password">Password</Label>
                            </div>
                            <Input
                                autoComplete="new-password"
                                id="password"
                                type="password"
                                required
                                name="password"
                                placeholder="********"
                                onChange={handleChange}
                                value={data.password || ""}
                            />
                        </div>
                        <Button
                            disabled={postLoading}
                            type="submit"
                            className="w-full"
                            onClick={async () => {
                                postLoadingSet();
                                const res = await postLogin(data);
                                postLoadingUnset();
                                if (res) toast.success("You have been logged in.");
                                if (res && res.user.role == "supplier") return navigate("/supplier/dashboard");
                                if (res && res.user.role == "admin") return navigate("/admin/dashboard");
                                if (res && res.user.role == "hr") return navigate("/hr/dashboard");
                            }}>
                            {postLoading ? <CircleDashed className="animate-spin" /> : "Login"}
                        </Button>
                        <span className="text-muted-foreground text-sm text-center mt-5">Copyright 2023, Alfa Digimedika.</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
