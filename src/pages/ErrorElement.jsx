import { useRouteError } from "react-router-dom";

export function ErrorElement() {
    const error = useRouteError();
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <p className="text-sm text-muted-foreground">{error.statusText || "Something went wrong."}</p>
        </div>
    );
}
