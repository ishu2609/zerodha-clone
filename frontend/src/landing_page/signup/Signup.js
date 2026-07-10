import React, {useState} from "react";
import {useNavigate} from "react-router-dom";

function Signup() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
    e.preventDefault();

    console.log("User Registered:", { email, password });

    window.location.href = "http://localhost:3003";
};

  return (
    <div className="container">
      <div className="row mt-5 p-5 mb-5 text-center">
        <h1>Open a free demat and trading account online</h1>
        <p className="mt-3 fs-5">
          Start investing brokerage free and join a community of 1.6+ crore
          investors and traders
        </p>
      </div>

      <div className="row">
        <div className="col-6">
          <img
            src="media/images/account_open.svg"
            alt="Open Account"
            className="img-fluid"
          />
        </div>
        <div className="col-6 p-5 mb-5">
          <h1 className="fs-4">Signup now</h1>
          <p className="text-muted">Or track your existing application</p>

          <form onSubmit={handleSubmit}>
          <input
            name="email"
            id="email"
            placeholder="Enter Your Email id"
            type="email"
            className="form-control " style={{border:"solid black"}}
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="mt-3">

          <input
                 name="password" 
                 id="password"
                 placeholder="Create a Password"
                 type="password" 
                 className="form-control" style={{border:"solid black"}}
                 required
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 />
                 </div>
          <button className='p-2 btn btn-primary fs-5 mt-3'>Signup Now</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
