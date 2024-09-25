import {LeadReportFilter} from "@/components/partial/LeadReportFilter";
import {BreadcrumbIo} from "@/components/ui/breadcrumb-io";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {useFetch} from "@/hooks/useFetch";
import {useBreadcrumb} from "@/store/breadcrumb";
import {useDataStore} from "@/store/data";
import {Fragment} from "react";
import {LeadReportAll} from "@/components/partial/LeadReportAll";
import {LeadReportUser} from "@/components/partial/LeadReportUser";
import {LeadReportUserAll} from "@/components/partial/LeadReportUserAll";
import {LeadReportMonthlySummary} from "@/components/partial/LeadReportMonthlySummary";
import {LeadReportMonthlyDetail} from "@/components/partial/LeadReportMonthlyDetail";
import {LeadReportIndividualDetail} from "@/components/partial/LeadReportIndividualDetail";

export const LeadReport = () => {
     const breadcrumb = useBreadcrumb((state) => state.leadReport);

     const {user, setUser, segment, setSegment, product, setProduct, reportingDataFilter} =
          useDataStore();

     useFetch({
          method: "GET",
          url: "/products/search?",
          condition: !product,
          f: (d) => {
               if (!product) {
                    setProduct(d);
               }
          }
     });

     useFetch({
          method: "GET",
          url: "/users/list?",
          condition: !user,
          f: (d) => {
               if (!user) {
                    setUser(d);
               }
          }
     });

     useFetch({
          method: "GET",
          url: "/segments/list?",
          condition: !segment,
          f: (d) => {
               if (!segment) {
                    setSegment(d);
               }
          }
     });

     return (
          <Fragment>
               <BreadcrumbIo breadcrumbs={breadcrumb} />
               <Card>
                    <CardHeader>
                         <CardTitle>Filter</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <LeadReportFilter />
                    </CardContent>
               </Card>
               <Card className="whitespace-nowrap">
                    <CardHeader>
                         <CardTitle>Staging Leads</CardTitle>
                    </CardHeader>
                    <CardContent>
                         {reportingDataFilter?.display_type == "all_leads" ? (
                              <LeadReportAll />
                         ) : reportingDataFilter?.display_type == "monthly_summary" ? (
                              <LeadReportMonthlySummary />
                         ) : reportingDataFilter?.display_type == "monthly_detail" ? (
                              <LeadReportMonthlyDetail />
                         ) : reportingDataFilter?.display_type == "user_detail" ? (
                              <LeadReportIndividualDetail />
                         ) : reportingDataFilter?.display_type == "users" ? (
                              <LeadReportUserAll />
                         ) : (
                              <span>Please select display type</span>
                         )}
                    </CardContent>
               </Card>
          </Fragment>
     );
};
