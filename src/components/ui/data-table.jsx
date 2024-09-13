import {Search} from "lucide-react";
import {Input} from "@/components/ui/input";
import {Fragment, useEffect, useState} from "react";
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table";

export function Datatable({columns = [], data = []}) {
   const [displayData, setDisplayData] = useState(data);

   // subscribe to data changes
   useEffect(() => {
      setDisplayData(data);
   }, [data]);

   // search handler
   const handleSearch = (event) => {
      setDisplayData(() =>
         data.filter((article) =>
            Object.values(article).some((value) =>
               String(value).toLowerCase().includes(event.target.value.toLowerCase())
            )
         )
      );
   };

   return (
      <>
         <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
               type="search"
               placeholder="Search data..."
               onChange={handleSearch}
               className="w-full appearance-none bg-background pl-8 shadow-none md:w-2/3 lg:w-1/3"
            />
         </div>
         <div className="rounded-md border bg-white">
            <Table className="text-sm">
               <TableHeader>
                  <TableRow>
                     {columns.map((column, index) => (
                        <TableHead
                           className="p-5 whitespace-nowrap"
                           key={index}
                        >
                           {column.header}
                        </TableHead>
                     ))}
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {displayData && (
                     <Fragment>
                        {displayData.length == 0 ? (
                           <TableRow>
                              <TableCell
                                 colSpan={columns.length}
                                 className="text-center p-5"
                              >
                                 No data found
                              </TableCell>
                           </TableRow>
                        ) : (
                           <Fragment>
                              {displayData.map((article) => (
                                 <TableRow key={article.id}>
                                    {columns.map((column, index) => (
                                       <TableCell
                                          key={index}
                                          className="p-5"
                                       >
                                          {column?.cell
                                             ? column.cell(article)
                                             : article[column.accessor]}
                                       </TableCell>
                                    ))}
                                 </TableRow>
                              ))}
                           </Fragment>
                        )}
                     </Fragment>
                  )}
               </TableBody>
            </Table>
         </div>
      </>
   );
}
