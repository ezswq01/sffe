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
                        src="https://docs.google.com/spreadsheets/d/1IJLca2lHx6EF1hzwOyLjCfzb6CoNpfsE/edit?pli=1#gid=859742633"        
                    />
                </CardContent>
            </Card>
        </div>
    )
}
