import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useBreadcrumb } from "@/store/breadcrumb";

export const CalculatorThree = () => {
    const breadcrumb = useBreadcrumb((state) => state.calculatorThree);
    return (
        <div className="grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Calculator 3</CardTitle>
                </CardHeader>
                <CardContent>
            <iframe 
                className="w-full min-h-[500px]"
                src="https://docs.google.com/spreadsheets/d/1Gbz0mB61whJXIDhOQPD1SGAWl1ntAscLceWHVMZ38qM/edit?usp=sharing"        
            />
                </CardContent>
            </Card>
        </div>
    )
}
