import {rupiah} from "@/lib/utils";
import {Fragment} from "react";

export const LeadReportTableBody = ({products, data}) => {
    return (
        <tbody>
            {data.map((d, i) => {
                return (
                    <tr key={i}>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {i + 1}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {d.client}
                        </td>
                        {products.map((product, index) => (
                            <td
                                key={index}
                                className="px-3 py-1 font-normal border border-muted-foreground/50"
                            >
                                {d.product_id === product.id ? d.qty : "-"}
                            </td>
                        ))}
                        {products.map((product, index) => (
                            <td
                                key={index}
                                className="px-3 py-1 font-normal border border-muted-foreground/50"
                            >
                                {d.product_id === product.id ? rupiah(d.reguler) : "-"}
                            </td>
                        ))}
                        {products.map((product, index) => (
                            <td
                                key={index}
                                className="px-3 py-1 font-normal border border-muted-foreground/50"
                            >
                                {d.product_id === product.id ? rupiah(d.adhoc) : "-"}
                            </td>
                        ))}
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {rupiah(d.reguler * d.qty)}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {rupiah(d.adhoc * d.qty)}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {rupiah(d.sales_budget)}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {d.deployment_date}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {d.win_probability}%
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {d.loss_probability}%
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {d.est_margin}%
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {d.segment}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {d.remarks}
                        </td>
                    </tr>
                );
            })}
        </tbody>
    );
};
