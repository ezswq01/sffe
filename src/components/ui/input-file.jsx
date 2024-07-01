import {Plus, Upload} from "lucide-react";
import {Fragment, useEffect, useState} from "react";

export const InputFile = ({
    placeholder = "Click to upload file",
    defaultValue = null,
    ...props
}) => {
    const [filename, setFilename] = useState(defaultValue);
    const [preview, setPreview] = useState(defaultValue);

    useEffect(() => {
        setFilename(defaultValue);
        setPreview(defaultValue);
    }, [defaultValue]);

    return (
        <div className="flex flex-col gap-3 overflow-hidden w-full">
            <label
                className={`
                    flex h-9 items-center w-fit max-w-[250px] rounded-md border border-input 
                    bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:cursor-pointer 
                    file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground 
                    focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring ${
                    props.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
                }`}
            >
                <input
                    {...props}
                    type="file"
                    className="hidden"
                    onChange={(e) => {
                        props.onChange && props.onChange(e);
                        setFilename(e.target?.files[0]?.name || "");
                        setPreview(URL.createObjectURL(e.target?.files[0]));
                    }}
                />
                <Plus className={`h-3 w-3 min-w-3 mr-2`} />
                <span className="truncate">{filename || placeholder}</span>
            </label>
            {preview && (
                <Fragment>
                    {
                        filename?.includes("png") ||
                        filename?.includes("jpg") ||
                        filename?.includes("jpeg") ? (
                            <img
                                src={preview}
                                alt={filename}
                                className="w-[100px] aspect-square object-contain rounded-md shadow-sm"
                                onError={(e) => {
                                    e.target.src = "https://via.placeholder.com/400x400";
                                }}
                            />
                        ) : (
                            <span className="text-muted-foreground text-[12px]">
                                Preview is not supported for this file format.
                            </span>
                        )
                    }
                </Fragment>
            )}
        </div>
    );
};
