import { is } from "@/helpers/h";
import { rupiah } from "@/lib/utils";
import moment from "moment";
import { Fragment } from "react";

export const LeadReportTableBody = ({ products, data }) => {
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
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {d.user_lead_assigned?.at(0)?.name || "-"}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {moment(d.created_at).format("YYYY-MM-DD")}
                        </td>
                        {products.map((product, index) => (
                            <td
                                key={index}
                                className="px-3 py-1 font-normal border border-muted-foreground/50 text-end"
                            >
                                {d.product_id == product.id ? (d.lead_service?.product_reg_qty || 0) + (d.lead_service?.product_adhoc_qty || 0) : "-"}
                            </td>
                        ))}
                        {products.map((product, index) => (
                            <td
                                key={index}
                                className="px-3 py-1 font-normal border border-muted-foreground/50 text-end"
                            >
                                {d.product_id === product.id ? rupiah(d.lead_service?.product_reg_val || 0) : "-"}
                            </td>
                        ))}
                        {products.map((product, index) => (
                            <td
                                key={index}
                                className="px-3 py-1 font-normal border border-muted-foreground/50 text-end"
                            >
                                {d.product_id === product.id ? rupiah(d.lead_service?.product_adhoc_val || 0) : "-"}
                            </td>
                        ))}
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {rupiah(d.lead_service?.product_reg_val || 0)}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {rupiah(d.lead_service?.product_adhoc_val || 0)}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {rupiah(
                                parseInt(d.lead_service?.product_adhoc_val || 0) + parseInt(d.lead_service?.product_reg_val || 0)
                            )}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {d.lead_information?.deployment_date ? moment(d.lead_information?.deployment_date).format("YYYY-MM-DD") : "-"}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {d.probability.toFixed(2) || 0}%
                        </td>
                        {d.lead_service?.category === "both" ? (
                            <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                                {(((d.lead_service?.product_reg_margin || 0) + (d.lead_service?.product_adhoc_margin || 0)) / 2).toFixed(2)}%
                            </td>
                        ) : (
                            <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                                {(d.lead_service?.product_reg_margin || 0) + (d.lead_service?.product_adhoc_margin || 0)}%
                            </td>
                        )}
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {d.segment?.name || "-"}
                        </td>
                        <td className="px-3 py-1 font-normal border border-muted-foreground/50 text-end">
                            {d.note}
                        </td>
                    </tr>
                );
            })}
            <tr>
                <td 
                    colSpan={4} 
                    className="text-end border border-muted-foreground/50 px-3 py-1 text-end"
                >
                    <span className="font-bold">Total</span>
                </td>
                {products.map((product, index) => (
                    <Fragment key={index}>
                        <td className="text-end border border-muted-foreground/50 px-3 py-1 text-end">
                            {data.reduce(
                                (acc, curr) =>
                                    acc + (
                                        curr.product_id === product.id 
                                            ? (curr.lead_service?.product_reg_qty || 0) 
                                            + (curr.lead_service?.product_adhoc_qty || 0) 
                                            : 0
                                    ), 0
                            )}
                        </td>
                    </Fragment>
                ))}
                {products.map((product, index) => (
                    <Fragment key={index}>
                        <td className="text-end border border-muted-foreground/50 px-3 py-1 text-end">
                            {rupiah(
                                data.reduce(
                                    (acc, curr) =>
                                        acc + (
                                            curr.product_id === product.id 
                                                ? curr.lead_service?.product_reg_val || 0
                                                : 0
                                        ), 0
                                )
                            )}
                        </td>
                    </Fragment>
                ))}
                {products.map((product, index) => (
                    <Fragment key={index}>
                        <td className="text-end border border-muted-foreground/50 px-3 py-1 text-end">
                            {rupiah(
                                data.reduce(
                                    (acc, curr) =>
                                        acc + (
                                            curr.product_id === product.id 
                                                ? curr.lead_service?.product_adhoc_val || 0
                                                : 0
                                        ), 0
                                )
                            )}
                        </td>
                    </Fragment>
                ))}
                <td className="text-end border border-muted-foreground/50 px-3 py-1 text-end">
                    {rupiah(
                        data.reduce(
                            (acc, curr) =>
                                acc + parseInt(curr.lead_service?.product_reg_val || 0)
                            , 0
                        )
                    )}
                </td>
                <td className="text-end border border-muted-foreground/50 px-3 py-1 text-end">
                    {rupiah(
                        data.reduce(
                            (acc, curr) =>
                                acc + parseInt(curr.lead_service?.product_adhoc_val || 0)
                            , 0
                        )
                    )}
                </td>
                <td className="text-end border border-muted-foreground/50 px-3 py-1 text-end">
                    {rupiah(
                        data.reduce(
                            (acc, curr) =>
                                acc
                                + parseInt(curr.lead_service?.product_adhoc_val || 0)
                                + parseInt(curr.lead_service?.product_reg_val || 0)
                            , 0
                        )
                    )}
                </td>
                <td colSpan={6}></td>
            </tr>
        </tbody>
    );
};
