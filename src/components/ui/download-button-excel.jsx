import { read, utils, writeFile } from 'xlsx';

import { Download } from "lucide-react";
import { Button } from "./button";

export const DownloadButtonExcel = ({ data, columns, fileName='data' }) => {
    const handleDownload = async () => {
        
        /* generate worksheet and workbook */
        const worksheet = utils.json_to_sheet(data);
        const workbook = utils.book_new();
        utils.book_append_sheet(workbook, worksheet, "Dates");

        /* fix headers */
        utils.sheet_add_aoa(worksheet, [ [...columns.map((c) => c.header)] ], { origin: "A1" });

        /* create an file and try to save to .xlsx */
        writeFile(workbook, fileName + ".xlsx", { compression: true });
    }
    return (
        <>
            <Button size="sm" onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Export
            </Button>
        </>
    );
};
