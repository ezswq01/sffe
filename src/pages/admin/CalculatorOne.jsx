import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useBreadcrumb } from "@/store/breadcrumb";

export const CalculatorOne = () => {
    const breadcrumb = useBreadcrumb((state) => state.calculatorOne);
    return (
        <div className="grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Calculator 1</CardTitle>
                </CardHeader>
                <CardContent>
                    <iframe 
                        className="w-full aspect-[16/6]"
                        src="https://docs.google.com/spreadsheets/d/1tJ78u9X1ci4D5oz-Hl3FQqjzt0tCD8EBv3pXlbqxrgA/edit?usp=sharing"        
                    />
                </CardContent>
            </Card>
        </div>
    )
}
