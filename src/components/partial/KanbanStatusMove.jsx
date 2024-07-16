import { useModal } from "@/store/modal";
import { Button } from "../ui/button";
import { Loader } from "lucide-react";
import { useState } from "react";
import { useLoading } from "@/store/global";
import { winProbability } from "@/const/data";
import { toSelect } from "@/lib/utils";
import { Label } from "../ui/label";
import { useDataStore } from "@/store/data";
import { useFetch } from "@/hooks/useFetch";
import { fetchApi } from "@/helpers/h";
import { CustomSelect } from "../ui/custom-select";

export function StatusMove({id}) {
  const [data, setData] = useState({});
  const postLoading = useLoading((state) => state.postLoading);
  const postLoadingSet = useLoading((state) => state.postLoadingSet);
  const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
  const close = useModal((state) => state.close);

  const {
      leadStatus,
      setLeadStatus,
      lead,
      setLead,
      setTriggerLead,
      triggerLead
  } = useDataStore();

  const handleChange = (e) => {
      setData({
          ...inputData,
          [e.target.name]: e.target.value
      });
  };

  const handleSubmit = async () => {
      postLoadingSet();
      const res = await fetchApi({
          url: "/leads/" + id + "/status",
          method: "PUT",
          data: data
      })
      postLoadingUnset();
      if (res?.data?.success) {
          setLead(false);
          setTriggerLead(!triggerLead);
          close();
      };
  };

  useFetch({
      method: "GET",
      url: "/lead-statuses/list",
      condition: !leadStatus,
      f: (d) => {
          if (!leadStatus) {
              setLeadStatus(d);
          }
      }
  });

  if (!leadStatus) return <Loader className="animate-spin w-3 h-3" />;

  return (
      <div className="flex flex-col gap-6">
          <div className="grid gap-4 mx-1">
              <Label
                  htmlFor="lead_status_id"
                  className="required"
              >
                  New Status
              </Label>
              <CustomSelect
                  options={toSelect(leadStatus)}
                  isClearable
                  placeholder="Select New Status"
                  menuPlacement="auto"
                  value={
                      leadStatus ? toSelect(leadStatus)?.find((s) => {
                          return s.value == data.lead_status_id
                      }) : null
                  }
                  onChange={(v) => {
                      setData({
                          ...data,
                          lead_status_id: v?.value
                      });
                  }}
              />
          </div>
          <div className="grid gap-4 mx-1">
              <Label
                  htmlFor="probability"
                  className="required"
              >
                  WIN Probability
              </Label>
              <CustomSelect
                  options={toSelect(winProbability, "value", "name")}
                  isClearable
                  placeholder="Select WIN Probability"
                  menuPlacement="auto"
                  value={
                      toSelect(winProbability, "value", "name")?.find((s) => {
                          return s.value == data.probability
                      })
                  }
                  onChange={(v) => {
                      setData({
                          ...data,
                          probability: v?.value
                      });
                  }}
              />
          </div>
          {/* {id == 1 && (
              <Fragment>
                  <div className="grid gap-4 mx-1">
                      <Label
                          htmlFor="no_invoice"
                          className="required"
                      >
                          Invoice Number
                      </Label>
                      <Input
                          id="no_invoice"
                          name="no_invoice"
                          placeholder="Enter invoice number"
                          value={data?.no_invoice || ""}
                          onChange={handleChange}
                      />
                  </div>
                  <div className="grid gap-4 mx-1">
                      <Label
                          htmlFor="invoice_price"
                          className="required"
                      >
                          Invoice Price
                      </Label>
                      <Input
                          id="invoice_price"
                          name="invoice_price"
                          placeholder="Enter invoice price"
                          value={data?.no_invoice || ""}
                          onChange={handleChange}
                      />
                  </div>
              </Fragment>
          )}
          {data.lead_status_id == 5 && (
              <div className="grid gap-4 mx-1">
                  <Label
                      htmlFor="deal_price"
                      className="required"
                  >
                      Deal Price
                  </Label>
                  <Input
                      id="deal_price"
                      name="deal_price"
                      placeholder="Enter invoice number"
                      value={data?.no_invoice || ""}
                      onChange={handleChange}
                  />
              </div>
          )} */}
          <div className="flex justify-end gap-4">
              <Button
                  onClick={handleSubmit}
                  disabled={postLoading}
              >
                  {postLoading 
                      ? <Loader className="animate-spin w-5 h-5" /> 
                      : "Submit"}
              </Button>
          </div>
      </div>
  );
}