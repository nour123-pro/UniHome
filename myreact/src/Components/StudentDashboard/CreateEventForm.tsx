import { useRef } from "react";
import * as React from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { Descriptions } from "antd";
import { SaveEvent } from "../../Services/AuthServices";
import Swal from "sweetalert2";

export default function CreateEventForm({
    show,
    setcancel,
    handleupdate
    
}: {
    show: boolean;
    setcancel: () => void;
    handleupdate:()=>void;
    
}) {
    const formRef = useRef<HTMLFormElement>(null);
    const [value, setValue] = React.useState<Dayjs | null>(dayjs('2022-04-17T15:30'));

    if (!show) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formRef.current) return;
        const formData = new FormData(formRef.current);
        const ui=localStorage.getItem("ui");
        console.log("ui",ui);
        const payload={
            UI: ui,
            Description:formData.get("description") as string,
            Date:formData.get("Date") as string,
          Title:formData.get("title") as string
            
        }
        console.log("payload",payload);
       
        const response=await SaveEvent(payload);
        console.log("response",response);
        if(response?.status==200){
            Swal.fire({
                title:'Event Created Successfully',
                icon:'success',
                timer:2000,

            }).then(()=>{
                setcancel();
                handleupdate();
            });
        }else{
            Swal.fire({
                title:'Event Creation Failed',
                icon:'error',
                cancelButtonText:'Cancel',


            })
        }
        
       
       
    };

    return (
        <div className="modal-overlay">
            <div className="modal-container centered">
                <span className="Title graytext normalfont flex-row fullwidth  centered gap"> 
                    <span>New Event</span>
                <i className="fi fi-tr-calendar"></i>
                </span>
                <span onClick={() => setcancel()} className="close-button">✕</span>

                <form ref={formRef} onSubmit={handleSubmit} className="form-layout flex-col centered">
                    <LocalizationProvider dateAdapter={AdapterDayjs} >
                        <DateTimePicker
                            label="Date & Time"
                            value={value}
                            onChange={(newValue) => setValue(newValue)}
                            name="Date"
                            className="border-purple"
                            
                        />
                    </LocalizationProvider>

                    <div className="input-with-icon">
  <input name="title" placeholder="Title" className="graytext normalfont border-purple" required />
 
  <i className="fi fi-bs-align-left"></i>
</div>
<div className="input-with-icon">
<input name="description" placeholder="Description"  className="graytext normalfont  border-purple" required/>
 
  <i className="fi fi-bs-align-left"></i>
</div>



                    
                    <button type="submit"  className="button border-purple blackcolor ">Create Event</button>
                </form>
            </div>
        </div>
    );
}
