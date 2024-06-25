import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {dashboardBar} from "@/const/data";
import {Fragment} from "react";

export const DashboardQuantityScoreCard = () => {
    return (
        <Card className="xl:col-span-12">
            <CardHeader className="pb-2">
                <CardTitle>
                    Score Card Value
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                    <ScoreCardProduct />
                </div>
            </CardContent>
        </Card>
    );
};

export function ScoreCardProduct() {
    return (
        <Fragment>
            {dashboardBar.map((item, index) => (
                <Card key={index}>
                    <CardHeader className="pb-2">
                        <CardDescription>{item.name}</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">
                            {item.total}
                        </CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
            ))}
        </Fragment>
    );
}
