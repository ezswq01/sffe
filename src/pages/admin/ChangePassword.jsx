import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useBreadcrumb } from "@/store/breadcrumb";
import { Fragment, useState } from "react";
import { useLoading } from "@/store/global";
import { useAuth } from "@/store/login";

export const ChangePassword = () => {
    const breadcrumbs = useBreadcrumb((state) => state.changePassword);
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const changePassword = useAuth((state) => state.changePassword);
    const [data, setData] = useState({});

    const handleChange = (e) => {
        setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <Fragment>
            <div className="max-w-[768px] mx-auto w-full grid gap-4 md:gap-8">
                <BreadcrumbIo breadcrumbs={breadcrumbs} />
                <Card>
                    <CardHeader>
                        <CardTitle>Change Password</CardTitle>
                        <CardDescription>Input your old password and your new password below</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="flex flex-col gap-5">
                            <div className="grid w-full items-center gap-3">
                                <Label htmlFor="old_password">Old Password</Label>
                                <Input
                                    autoComplete="new-old_password"
                                    value={data.old_password || ""}
                                    onChange={handleChange}
                                    id="old_password"
                                    name="old_password"
                                    type="password"
                                    placeholder="Enter Old Password"
                                    required
                                />
                            </div>
                            <div className="grid w-full items-center gap-3">
                                <Label htmlFor="new_password">New Password</Label>
                                <Input
                                    autoComplete="new-new_password"
                                    value={data.new_password || ""}
                                    onChange={handleChange}
                                    id="new_password"
                                    name="new_password"
                                    type="password"
                                    placeholder="Enter New Password"
                                    required
                                />
                            </div>
                            <div className="grid w-full items-center gap-3">
                                <Label htmlFor="confirm_password">Confirm Password</Label>
                                <Input
                                    autoComplete="new-confirm_password"
                                    value={data.confirm_password || ""}
                                    onChange={handleChange}
                                    id="confirm_password"
                                    name="confirm_password"
                                    type="password"
                                    placeholder="Enter Confirm Password"
                                    required
                                />
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter className="border-t px-6 py-4">
                        <Button
                            disabled={postLoading}
                            onClick={async () => {
                                postLoadingSet();
                                const res = await changePassword(data);
                                postLoadingUnset();
                                if (res) return setData(false);
                            }}>
                            {postLoading ? "Loading..." : "Save"}
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </Fragment>
    );
};
