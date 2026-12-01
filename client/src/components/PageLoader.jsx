import { LoaderCircle } from "lucide-react";

function PageLoader({
    message = "Loading..."
}) {

    return (

        <div
            role="status"
            aria-live="polite"
            className="min-h-screen bg-slate-100 flex items-center justify-center px-4"
        >

            <div className="flex flex-col items-center gap-4">

                <LoaderCircle
                    size={44}
                    className="animate-spin text-blue-600"
                    aria-hidden="true"
                />

                <p className="text-sm font-medium text-slate-600">
                    {message}
                </p>

            </div>

        </div>

    );

}

export default PageLoader;