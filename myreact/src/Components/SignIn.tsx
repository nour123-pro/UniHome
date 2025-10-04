import { useState } from "react";
import "../css/Signin.css";
import SignUpService from '../Services/AuthServices';
import Swal from 'sweetalert2';
export default function SignIn({show,onCancel,showLogin}:{show:boolean,onCancel:()=>void,showLogin:()=>void}){
    const[FirstName,setFirstName]=useState<string>();
    const[LastName,setLastName]=useState<string>();
    const[Username,setUsername]=useState<string>();
    const[Password,setpassword]=useState<string>();
    const[DateOfBirth,setDateOfBirth]=useState<string>();
    const[Email,setEmail]=useState<string>();
    const[PhoneNumber,setPhonenumber]=useState<string>();


    const handleSubmit=async ()=>{

        const payload = {
            FirstName: FirstName,
            LastName: LastName,
            Username: Username||"",
            Password: Password,
            DateOfBirth: DateOfBirth,
            Email: Email,
            PhoneNumber: PhoneNumber
          };
    console.log("payload"+payload);
          
          try {
            const result=await SignUpService(payload,Username||"");
            

Swal.fire({
  title: 'Success!',
  text: 'You have registered successfully.',
  icon: 'success',
  confirmButtonText: 'OK'
});

          } catch (error:unknown) {
             Swal.fire({
                title: 'Failed!',
  text: 'You have failed registion',
  icon: 'error',
  confirmButtonText: 'OK'
             })
          }
    };
    return(
        show?(

        
        <form autoComplete='off' className='form' onSubmit={handleSubmit}>
         <p style={{textAlign:'right',cursor:'pointer'}} onClick={onCancel} >X</p>
        <div className='control'>
          <h1>
            Sign In  
          </h1>
         
        </div>
       
        <div className='control block-cube block-input'>
          <input name='username' placeholder='Username' type='text'  required onChange={(e) => setUsername(e.target.value)}/>
          <div className='bg-top'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg-right'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg'>
            <div className='bg-inner'></div>
          </div>
        </div>
        <div className='control block-cube block-input'>
          <input name='email' placeholder='Email' type='email' required  onChange={(e) => setEmail(e.target.value)}/>
          <div className='bg-top'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg-right'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg'>
            <div className='bg-inner'></div>
          </div>
        </div>
        
        <div className='control block-cube block-input'>
          
          <input name="phonenumber" type="number" placeholder="Phone Number" required onChange={(e) => setPhonenumber(e.target.value)}></input>
          <div className='bg-top'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg-right'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg'>
            <div className='bg-inner'></div>
          </div>
        </div>
        <div className='control block-cube block-input'>
          <input name='password' placeholder='Password' type='password'  required onChange={(e)=>setpassword(e.target.value)}/>
          <div className='bg-top'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg-right'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg'>
            <div className='bg-inner'></div>
          </div>
        </div>
        <div className='control block-cube block-input'>
          <input name='FirstName' placeholder='FirstName' type='text'  required onChange={(e)=>setFirstName(e.target.value)}/>
          <div className='bg-top'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg-right'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg'>
            <div className='bg-inner'></div>
          </div>
        </div>
        <div className='control block-cube block-input'>
          <input name='LastName' placeholder='LastName' type='text'  required  onChange={(e)=>setLastName(e.target.value)}/>
          <div className='bg-top'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg-right'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg'>
            <div className='bg-inner'></div>
          </div>
        </div>
        <div className='control block-cube block-input'>
          <input name='DateOfBirth' placeholder='DateOfBirth' type='date'  required onChange={(e)=>setDateOfBirth(e.target.value)}/>
          <div className='bg-top'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg-right'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg'>
            <div className='bg-inner'></div>
          </div>
        </div>

        
        <button className='btn block-cube block-cube-hover' type='button' onClick={()=>handleSubmit()} >
          <div className='bg-top'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg-right'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg'>
            <div className='bg-inner'></div>
          </div>
          <div className='text' >
            SignIn
          </div>
         
        </button>
        <p style={{borderBottom:'1px solid gray'}} onClick={showLogin}>Already has a account?</p>
       
      </form>
        ):(
            <></>
        )
    );
}