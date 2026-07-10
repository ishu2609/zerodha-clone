import React from 'react';
import { useNavigate } from "react-router-dom";

function OPenAccount() {
  const navigate = useNavigate();
  return ( 
    <div className='container p-5 mb-5'>
        <div className='row text-center'>
          <h1 className='mt-5'> Open a Zerodha account </h1>
          <p>
            Modern plateform and apps, <i class="fa-solid fa-indian-rupee-sign fs-6"></i> 0 investments, and flat <i class="fa-solid fa-indian-rupee-sign fs-6"></i> 20 intraday and F&O trades
            </p>
          <button
           className='p-2 btn btn-primary fs-5 mb-5' 
           style={{width:"20%", margin:"0 auto"}} onClick={() => navigate("/Signup")}>
            Sign up Now
            </button>
        </div>
       </div>
   );
}

export default OPenAccount;