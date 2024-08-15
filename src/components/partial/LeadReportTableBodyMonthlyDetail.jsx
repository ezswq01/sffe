import {rupiah} from "@/lib/utils";
import moment from "moment";
import {Fragment} from "react";

export const LeadReportTableBodyMonthlyDetail = ({products, data}) => {
    return (
        <tbody>
            {data.map((d, i) => {
                console.log(d);
                return (
                    <tr key={i}>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {i + 1}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {d.name}
                        </td>
                        {products.map((product, index) => (
                            <td
                                key={index}
                                className="px-3 py-1 font-normal border border-muted-foreground/50 text-end"
                            >
                                {
                                    d.product?.find(p => p.product_id == product.id)?.product_reg_qty + 
                                    d.product?.find(p => p.product_id == product.id)?.product_adhoc_qty
                                }
                            </td>
                        ))}
                        {products.map((product, index) => (
                            <td
                                key={index}
                                className="px-3 py-1 font-normal border border-muted-foreground/50 text-end"
                            >
                                {product.id ? rupiah(d.product?.find(p => p.product_id == product.id)?.product_reg_val) : "-"}
                            </td>
                        ))}
                        {products.map((product, index) => (
                            <td
                                key={index}
                                className="px-3 py-1 font-normal border border-muted-foreground/50 text-end"
                            >
                                {product.id ? rupiah(d.product?.find(p => p.product_id == product.id)?.product_adhoc_val) : "-"}
                            </td>
                        ))}
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {rupiah(d.total_reguler)}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {rupiah(d.total_adhoc)}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {rupiah(
                                parseInt(d.total_adhoc) + parseInt(d.total_reguler)
                            )}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {rupiah(d.sales_budget)}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {d.achievement.toFixed(2) || 0}%
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {((d.margin_reguler + d.margin_adhoc) / 2).toFixed(2)}%
                        </td>
                    </tr>
                );
            })}
            <tr>
                <td 
                    colSpan={2 + products.length * 3}
                    className="text-end border border-muted-foreground/50 px-3 py-1 text-end"
                >
                    <span className="font-bold">Total</span>
                </td>
                <td className="text-end border border-muted-foreground/50 px-3 py-1 text-end">
                    {rupiah(
                        data.reduce(
                            (acc, curr) => 
                                acc + parseInt(curr.total_reguler || 0)
                            ,0
                        )
                    )}
                </td>
                <td className="text-end border border-muted-foreground/50 px-3 py-1 text-end">
                    {rupiah(
                        data.reduce(
                            (acc, curr) => 
                                acc + parseInt(curr.total_adhoc || 0)
                            ,0
                        )
                    )}
                </td>
                <td className="text-end border border-muted-foreground/50 px-3 py-1 text-end">
                    {rupiah(
                        data.reduce(
                            (acc, curr) => 
                                acc 
                                + parseInt(curr.total_adhoc || 0) 
                                + parseInt(curr.total_reguler || 0)
                            ,0
                        )
                    )}
                </td>
                <td colSpan={6}></td>
            </tr>
        </tbody>
    );
};
