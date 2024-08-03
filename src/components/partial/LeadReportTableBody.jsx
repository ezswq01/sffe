import {rupiah} from "@/lib/utils";
import moment from "moment";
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
                            {d.title}
                        </td>
                        {products.map((product, index) => (
                            <td
                                key={index}
                                className="px-3 py-1 font-normal border border-muted-foreground/50"
                            >
                                {d.product_id == product.id ? d.lead_service?.product_qty : "-"}
                            </td>
                        ))}
                        {products.map((product, index) => (
                            <td
                                key={index}
                                className="px-3 py-1 font-normal border border-muted-foreground/50"
                            >
                                {d.product_id === product.id ? rupiah(d.lead_service?.product_reg_val) : "-"}
                            </td>
                        ))}
                        {products.map((product, index) => (
                            <td
                                key={index}
                                className="px-3 py-1 font-normal border border-muted-foreground/50"
                            >
                                {d.product_id === product.id ? rupiah(d.lead_service?.product_adhoc_val) : "-"}
                            </td>
                        ))}
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {rupiah(d.lead_service?.product_reg_val)}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {rupiah(d.lead_service?.product_adhoc_val)}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {rupiah(
                                parseInt(d.lead_service?.product_adhoc_val) + parseInt(d.lead_service?.product_reg_val)
                            )}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {rupiah(d.value_price)}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {moment(d.lead_information?.deployment_date).format("YYYY-MM-DD")}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {d.probability || 0}%
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {d.lead_service?.margin || 0}%
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {d.segment?.name || "-"}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50">
                            {d.note}
                        </td>
                    </tr>
                );
            })}
            <tr>
                <td 
                    colSpan={2 + products.length * 3}
                    className="text-end border border-muted-foreground/50 px-3 py-1"
                >
                    <span className="font-bold">Total</span>
                </td>
                <td className="text-end border border-muted-foreground/50 px-3 py-1">
                    {rupiah(
                        data.reduce(
                            (acc, curr) => 
                                acc + parseInt(curr.lead_service?.product_reg_val || 0)
                            ,0
                        )
                    )}
                </td>
                <td className="text-end border border-muted-foreground/50 px-3 py-1">
                    {rupiah(
                        data.reduce(
                            (acc, curr) => 
                                acc + parseInt(curr.lead_service?.product_adhoc_val || 0)
                            ,0
                        )
                    )}
                </td>
                <td className="text-end border border-muted-foreground/50 px-3 py-1">
                    {rupiah(
                        data.reduce(
                            (acc, curr) => 
                                acc 
                                + parseInt(curr.lead_service?.product_adhoc_val || 0) 
                                + parseInt(curr.lead_service?.product_reg_val || 0)
                            ,0
                        )
                    )}
                </td>
                <td colSpan={6}></td>
            </tr>
        </tbody>
    );
};
