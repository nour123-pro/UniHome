import { useRef, type FormEventHandler, type ReactEventHandler } from "react"
import { SaveFaculty } from "../Services/AuthServices";
import Swal from "sweetalert2";
import type { Faculty } from "./FacultyPage";

export default function FacultyForm({show,onCancel,element}:{show:boolean,onCancel:()=>void,element?:Faculty} ){
    const formref=useRef<HTMLFormElement>(null);
    const handleSubmit=async (e:React.FormEvent)=>{
      e.preventDefault();
      if(formref.current){
        const formdata=new FormData(formref.current);
         
        let payload=null;
        if(element!=null && element.facultyId!=null){
            payload={
                Id:element.facultyId,
                FacultyName	: formdata.get("FacultyName"),
                Title	: formdata.get("Title"),
                Email: formdata.get("Email"),
                PhoneNumber: formdata.get("PhoneNumber"),
                
            }
        }else{
            payload={
                FacultyName	: formdata.get("FacultyName"),
                Title	: formdata.get("Title"),
                Email: formdata.get("Email"),
                PhoneNumber: formdata.get("PhoneNumber"),
                
            } 
        }
        const response=await SaveFaculty(payload);
        if(response?.status==200){
             Swal.fire({
                            title: 'Successful',
              text: 'successfully Saved Faculty Data',
              icon: 'success',
              confirmButtonText: 'OK'
              
                         }).then(()=>{
                            onCancel();
                         })
        }else{
            Swal.fire({
                title: 'Failed',
  text: 'Failed Saving Faculty Data',
  icon: 'error',
  confirmButtonText: 'OK'
             })
        }
      }

      

    };
    return(

        show?(
            <div className="modal-overlay">
            <div className="modal-container">
             { element?(
                <span className="Title">Edit Faculty Info</span>
              ):(
                <span className="Title">Create New  Faculty</span>
              )}
              <span onClick={onCancel} className="close-button">✕</span>
              <form ref={formref} onSubmit={handleSubmit} className="form-layout" >
                <input type="text" name="FacultyName" required className="form-input" placeholder="Faculty Name"  defaultValue={element?.facultyName}/>
                <input type="text" name="Title" required className="form-input" placeholder="Title" defaultValue={element?.title} />
                <input type="email" name="Email" required className="form-input" placeholder="Email" defaultValue={element?.email}/>
                <input type="number" name="PhoneNumber" required className="form-input" placeholder="Phone Number" defaultValue={element?Number.parseInt(element?.phoneNumber):''} />
                <button type="submit" className="form-button">Save</button>
              </form>
            </div>
          </div>
          
          
          
        ):(
           <></>
        )
    )
}