import { FastBackwardFilled } from "@ant-design/icons";
import { useEffect, useState, type ReactNode } from "react";

export default function Card({icon,text,title,increase}:{icon:ReactNode,text:string,title:string,increase:boolean}){
    
   
    return(
      <div className="card flex-col">
        <div className="flex-row space-around gap fullwidth" >
            <div className="icon-black">`{icon}`</div>
            <p className="whitetext" style={{whiteSpace:'nowrap'}}>{title}</p>
        </div>
        <div className="flex-row  space-between fullwidth" >
            <p className="selfstart margin whitetext bigsize2">{text}</p>
            <span className="icon-colored " style={{alignItems:'center'}}>
                {increase?(
 <i className="fi fi-sc-arrow-trend-up "></i>
                ):(
                    <i className="fi fi-sc-arrow-trend-down "></i>
                )}
               </span>
        </div>
      </div>
    );
}