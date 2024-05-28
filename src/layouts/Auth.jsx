import { Fragment } from "react";
import { Toaster } from "react-hot-toast";
import { Outlet } from "react-router-dom";

export function Auth() {
    return (
        <Fragment>
            <Outlet />
            <Toaster />
        </Fragment>
    );
}
