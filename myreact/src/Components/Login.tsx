import "../css/Signin.css";
export default function Login({showLogin,onCancel}:{showLogin:boolean,onCancel:()=>void}){
    return(
        showLogin?(

       
        <form autoComplete='off' className='form'>
             <p style={{textAlign:'right',cursor:'pointer'}} onClick={onCancel} >X</p>
        <div className='control'>
          <h1>
            Login IN
          </h1>
        </div>
        <div className='control block-cube block-input'>
          <input name='username' placeholder='Username' type='text' />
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
          <input name='password' placeholder='Password' type='password' />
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
        <button className='btn block-cube block-cube-hover' type='button'>
          <div className='bg-top'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg-right'>
            <div className='bg-inner'></div>
          </div>
          <div className='bg'>
            <div className='bg-inner'></div>
          </div>
          <div className='text'>
            Log In
          </div>
        </button>
        
      </form>
       ):(
        <></>
       )
      
    );
}