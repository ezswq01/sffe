import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const DashboardScoreCard = () => {
    return (
        <Card className="xl:col-span-12">
            <CardHeader>
                <CardTitle>Score Cards</CardTitle>
                <CardDescription>Summary of your data</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <ScoreCardProduct />
                    <ScoreCardLead />
                    <ScoreCardLeadType />
                </div>
            </CardContent>
        </Card>
    );

    function ScoreCardProduct() {
        return (
            <Card>
                <CardHeader className="pb-2">
                    <CardDescription>Products</CardDescription>
                    <CardTitle className="text-4xl">$1,329</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-xs text-muted-foreground">
                        +25% from last week
                    </div>
                </CardContent>
            </Card>
        );
    }

    function ScoreCardLead() {
        return (
            <Card>
                <CardHeader className="pb-2">
                    <CardDescription>Leads</CardDescription>
                    <CardTitle className="text-4xl">23</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-xs text-muted-foreground">
                        +25% from last week
                    </div>
                </CardContent>
            </Card>
        );
    }

    function ScoreCardLeadType() {
        return (
            <Card>
                <CardHeader className="pb-2">
                    <CardDescription>Lead Types</CardDescription>
                    <CardTitle className="text-4xl">5</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-xs text-muted-foreground">
                        +25% from last week
                    </div>
                </CardContent>
            </Card>
        );
    }
};
