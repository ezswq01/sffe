import { is } from "@/helpers/h";

export const LeadReportTableHead = ({products}) => {
    return (
        <thead>
            <tr>
                <th
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                    rowSpan={3}
                >
                    No
                </th>
                <th
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                    rowSpan={3}
                >
                    Leads
                </th>
                <th
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                    rowSpan={2}
                    colSpan={products.length}
                >
                    Qty
                </th>
                <th
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                    rowSpan={1}
                    colSpan={products.length * 2}
                >
                    Potential Value
                </th>
                <th
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                    rowSpan={3}
                >
                    Total Reguler
                </th>
                <th
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                    rowSpan={3}
                >
                    Total Ad Hoc
                </th>
                <th
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                    rowSpan={3}
                >
                    Total Value
                </th>
                <th
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                    rowSpan={3}
                >
                    Deployment Date
                </th>
                <th
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                    rowSpan={3}
                    colSpan={1}
                >
                    WIN Probability (%)
                </th>
                <th
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                    rowSpan={3}
                >
                    Est. Margin (%)
                </th>
                {is('head_of_business_development') || is('business_development_and_commercial_director') || is('admin') ? (
                    <>
                        <th
                            className="px-3 py-1 font-normal border border-muted-foreground/50"
                            rowSpan={3}
                        >
                            Account Owner
                        </th>
                        <th
                            className="px-3 py-1 font-normal border border-muted-foreground/50"
                            rowSpan={3}
                        >
                            Date Input
                        </th>
                    </>
                ) : ""}
                <th
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                    rowSpan={3}
                >
                    Segment
                </th>
                <th
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                    rowSpan={3}
                >
                    Remarks
                </th>
            </tr>
            <tr>
                <th
                    rowSpan={1}
                    colSpan={products.length}
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                >
                    Reguler
                </th>
                <th
                    rowSpan={1}
                    colSpan={products.length}
                    className="px-3 py-1 font-normal border border-muted-foreground/50"
                >
                    Ad Hoc
                </th>
            </tr>
            <tr>
                {products.map((product) => (
                    <th
                        key={product.id}
                        className="px-3 py-1 font-normal border border-muted-foreground/50"
                        rowSpan={1}
                    >
                        {product.name}
                    </th>
                ))}
                {products.map((product) => (
                    <th
                        rowSpan={1}
                        key={product.id}
                        className="px-3 py-1 font-normal border border-muted-foreground/50"
                    >
                        {product.name}
                    </th>
                ))}
                {products.map((product) => (
                    <th
                        rowSpan={1}
                        key={product.id}
                        className="px-3 py-1 font-normal border border-muted-foreground/50"
                    >
                        {product.name}
                    </th>
                ))}
            </tr>
        </thead>
    );
};
