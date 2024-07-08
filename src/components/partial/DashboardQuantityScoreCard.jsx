import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardBar } from "@/const/data";
import { useFetch } from "@/hooks/useFetch";
import { Loader } from "lucide-react";
import { Fragment } from "react";

export const DashboardQuantityScoreCard = () => {

    const {
        data, 
        setData
    } = useFetch({
        url: "/dashboards/products/value",
        method: "GET",
    });

    console.log(
        data
    )
    
    return (
        <Card className="xl:col-span-12">
            <CardHeader className="pb-2">
                <CardTitle>
                    Score Card Value
                </CardTitle>
            </CardHeader>
            <CardContent>
                {
                    !data ? (
                        <Loader className="w-3 h-3 animate-spin" />
                    ) : (
                        <div className="grid md:grid-cols-4 gap-4">
                            <ScoreCardProduct data={data} />
                        </div>
                    )
                }
            </CardContent>
        </Card>
    );
};

export function ScoreCardProduct({
    data
}) {
    return (
        <Fragment>
            {data.map((item, index) => (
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
