import type React from "react"

interface TablePar{
    data:string[][],
    tableheaders:string[],
    classname?:string
}
export const  MyTable:React.FC<TablePar>=({data,tableheaders,classname})=>{
    return(
       <table className={classname}>
        <thead> 
        <tr>
            {tableheaders.map((header)=>(
                <td key={header}>{header}</td>
            ))}
        </tr>
        </thead>
        <tbody>
     

{data.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td key={j}>{cell}</td>
            ))}
          </tr>
        ))}
        </tbody>
       </table>
    )
};