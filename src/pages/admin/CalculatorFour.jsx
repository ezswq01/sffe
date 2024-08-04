import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useBreadcrumb } from "@/store/breadcrumb";

export const CalculatorFour = () => {
    const breadcrumb = useBreadcrumb((state) => state.calculatorFour);
    return (
        <div className="grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Calculator 4</CardTitle>
                </CardHeader>
                <CardContent>
            <iframe 
                className="w-full min-h-[500px]"
                src="https://docs.google.com/spreadsheets/d/10sybJzxB6tyL78D6_L3WiTLSZ4-pUrHs/edit#gid=738828581"        
            />
                </CardContent>
            </Card>
        </div>
    )
}
