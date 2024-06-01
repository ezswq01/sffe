import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Fragment } from "react";

export const DashboardQuantityScoreCard = () => {
    return (
        <Card className="xl:col-span-12">
            <CardHeader>
                <CardTitle>Quantity Score Cards</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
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
