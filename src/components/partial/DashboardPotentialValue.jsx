import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Fragment } from "react";

export const DashboardPotentialValue = () => {
    return (
        <Card className="xl:col-span-12">
            <CardHeader className="pb-5">
                <CardTitle>Potential Value</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                    <ScoreCardProduct />
                </div>
            </CardContent>
        </Card>
    );

    function ScoreCardProduct() {
        return (
            <Fragment>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>STC Reguler</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>STC Adhoc</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>ATM Reguler</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>CDM Reguler</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>COS Reguler</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>COS Adhoc</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
            </Fragment>
        );
    }
};
