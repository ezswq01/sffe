import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Fragment } from "react";

export const DashboardQuantityScoreCard = () => {
    return (
        <div className="grid md:grid-cols-4 gap-4 xl:col-span-12">
            <ScoreCardProduct />
        </div>
    );

    function ScoreCardProduct() {
        return (
            <Fragment>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>STC</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">1,329</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>ATM</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">1,329</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>COS</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">1,329</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>CDM</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">1,329</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
            </Fragment>
        );
    }
};
