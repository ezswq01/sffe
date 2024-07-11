import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useBreadcrumb } from "@/store/breadcrumb";

export const CalculatorTwo = () => {
    const breadcrumb = useBreadcrumb((state) => state.calculatorTwo);
    return (
        <div className="grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Calculator 2</CardTitle>
                </CardHeader>
                <CardContent>
                    <iframe 
                        className="w-full aspect-[16/6]"
                        src="https://docs.google.com/spreadsheets/d/1Zb4T4rB9M-IfMkRqkxzPCOfqIB5F_4eC/edit#gid=377404094"        
                    />
                </CardContent>
            </Card>
        </div>
    )
}
