import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLoading } from "@/store/global";
import { useAuth } from "@/store/login";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Loader } from "lucide-react";
import { useDataStore } from "@/store/data";
import { useFetch } from "@/hooks/useFetch";

export function Login() {
    const location = useLocation();
    const navigate = useNavigate();

    const {
        postLoading,
        postLoadingSet,
        postLoadingUnset
    } = useLoading();
    
    const {
        postLogin
    } = useAuth();

    const [
        data, 
        setData
    ] = useState({
        email: "admin@admin.com",
        password: "password"
    });

    const {
        setSetting,
        setting
    } = useDataStore();
    
    useFetch({
        method: "GET",
        url: "/settings",
        condition: !setting,
        f: (d) => {if (!setting) setSetting(d);}
    });

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    };

    useEffect(() => {
        if (
            new URLSearchParams(location.search)
            .get("type") == "unauthenticated"
        ) {
            toast.error("You need to login to access this page.");
        }
    }, []);

    return (
        <div className="w-full lg:grid lg:grid-cols-2 min-h-screen">
            <div className="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
                <div className="absolute inset-0 bg-zinc-900" />
                <div className="relative z-20 mt-auto">
                    <blockquote className="space-y-2">
                        <p className="text-lg">
                            Cash Handling Company, <span className="italic font-bold uppercase">{setting?.app_name || ""}</span>.
                        </p>
                    </blockquote>
                </div>
            </div>
            <div className="flex items-center justify-center py-12">
                <div className="mx-auto grid w-[350px] gap-6">
                    <div className="flex flex-col items-center gap-2 text-center">
                        <img 
                            src={setting?.app_logo || ""}
                            className="h-[35px] mb-3" 
                        />
                        <p className="text-balance text-muted-foreground">
                            Enter your credentials below to login to your account
                        </p>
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
                                if (res && res.user.role == "supplier") return navigate("/supplier/dashboard");
                                if (res && res.user.role == "admin") return navigate("/admin/dashboard");
                                if (res && res.user.role == "hr") return navigate("/hr/dashboard");
                            }}
                        >
                            {postLoading ? <Loader className="animate-spin w-3 h-3" /> : "Login"}
                        </Button>
                        <span className="text-muted-foreground text-sm text-center mt-5">
                            Copyright 2023, 
                            <span className="uppercase">{setting?.app_name || ""}</span>.
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
