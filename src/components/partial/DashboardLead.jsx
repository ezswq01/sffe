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
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>New</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Prospect</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Hot Prospect</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Disqualified</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Account</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">{Math.floor(Math.random() * 20) + 5}</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
            </Fragment>
        );
    }
};
