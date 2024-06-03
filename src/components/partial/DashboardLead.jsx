import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Fragment } from "react";

export const DashboardLead = () => {
    return (
        <Card className="xl:col-span-12">
            <CardHeader className="pb-5">
                <CardTitle>Leads</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-5 gap-4">
                    <ScoreCardLeads />
                </div>
            </CardContent>
        </Card>
    );

    function ScoreCardLeads() {
        return (
            <Fragment>
                <Card className="bg-blue-300/50">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-primary">New</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card className="bg-violet-300/50">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-primary">Prospect</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card className="bg-yellow-300/50">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-primary">Hot Prospect</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card className="bg-red-300/50">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-primary">Disqualified</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card className="bg-green-300/50">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-primary">Account</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
            </Fragment>
        );
    }
};
