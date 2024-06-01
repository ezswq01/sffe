import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Fragment } from "react";

export const DashboardSecureLogistic = () => {
    return (
        <Card className="xl:col-span-6">
            <CardHeader className="pb-5">
                <CardTitle>Secure Logistic</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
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
                        <CardDescription>Secure Logistic Reguler</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">35</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Secure Logistic Adhoc</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">26</CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
            </Fragment>
        );
    }
};
