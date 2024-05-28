import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogDescription,
} from "@/components/ui/dialog";

import { useUserBankAccount } from "@/store/user_bank_account";
import { Input } from "@/components/ui/input";
import { Combobox } from "@/components/ui/combobox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CircleDashed, Plus } from "lucide-react";
import { useState, Fragment } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { rupiah } from "@/lib/utils";
import { useCommisionPercentage } from "@/store/commission_percentage";
import { useWallet } from "@/store/wallet";
import { useLoading } from "@/store/global";

import toast from "react-hot-toast";

export const DashboardWithdrawModal = ({}) => {
    const userBankAccounts = useUserBankAccount((state) => state.data);
    const getUserBankAccounts = useUserBankAccount((state) => state.get);
    const commissionPercentage = useCommisionPercentage((state) => state.data);
    const getCommissionPercentage = useCommisionPercentage((state) => state.get);
    const postRequest = useWallet((state) => state.postRequest);
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const getWallet = useWallet((state) => state.get);

    const [data, setData] = useState(null);
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        getUserBankAccounts();
        getCommissionPercentage();
    }, []);

    return (
        <Dialog
            open={open}
            onOpenChange={setOpen}
        >
            <DialogTrigger asChild>
                <Button
                    className="mt-5 flex items-center"
                    variant="outline"
                >
                    Withdraw
                </Button>
            </DialogTrigger>
            <DialogContent className="">
                <DialogHeader>
                    <DialogTitle>Withdraw Request</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid items-center gap-4">
                        <Label>Amount</Label>
                        <Input
                            className="col-span-3"
                            placeholder="Enter balance"
                            type="number"
                            value={data?.amount || ""}
                            onChange={(e) => {
                                setData({
                                    ...data,
                                    amount: e.target.value,
                                });
                            }}
                        />
                    </div>
                    <div className="grid items-center gap-4">
                        <Label htmlFor="user_bank_account_id">Bank Account</Label>
                        {userBankAccounts ? (
                            <Fragment>
                                {userBankAccounts.length == 0 ? (
                                    <DialogDescription className="col-span-3 text-sm text-muted-foreground">
                                        <div className="mb-3">You have no bank account. Please add your bank account first.</div>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => {
                                                navigate("/supplier/user-bank-accounts");
                                            }}
                                        >
                                            <Plus className="h-4 w-4 mr-2" />
                                            Add Bank Account
                                        </Button>
                                    </DialogDescription>
                                ) : (
                                    <Combobox
                                        placeholder="Select Bank Account"
                                        value={data?.user_bank_account_id || ""}
                                        onChange={(value) => {
                                            setData({
                                                ...data,
                                                user_bank_account_id: value,
                                            });
                                        }}
                                        options={userBankAccounts?.map((a) => ({
                                            value: a.id,
                                            label: a.owner_name + " / " + a.account_no,
                                        })) || []}
                                    />
                                )}
                            </Fragment>
                        ) : (
                            <CircleDashed className="animate-spin h-[24px]" />
                        )}
                    </div>
                    <div className="grid items-center gap-4">
                        <Label>Platform Commission (%)</Label>
                        <div className="col-span-3 text-sm">{commissionPercentage}</div>
                    </div>
                    <div className="grid items-center gap-4">
                        <Label>Final</Label>
                        <div className="col-span-3 text-sm">
                            {rupiah(data?.amount ? data.amount - (data.amount * commissionPercentage) / 100 : 0)}
                        </div>
                    </div>
                </div>
                {userBankAccounts?.length != 0 && (
                    <DialogFooter>
                        <Button
                            disabled={postLoading}
                            type="submit"
                            onClick={async () => {
                                postLoadingSet();
                                const res = await postRequest(data);
                                postLoadingUnset();
                                if (res) setOpen(false);
                                await getWallet();
                                return toast.success(res.data.message);
                            }}
                        >
                            {postLoading ? <CircleDashed className="animate-spin" /> : "Submit Request"}
                        </Button>
                    </DialogFooter>
                )}
            </DialogContent>
        </Dialog>
    );
};
