import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import logo from '~/assets/logo.svg';
import { getUsernameService } from "~/api/getUsernameService";
import { getAccessToken, setAccessToken, setRefreshToken } from "~/auth/auth";
import type { TokenPayload } from "~/types/TokenPayload";
import { loginUserService } from "~/api/loginUserService";




const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const checkLogin = async () => {
    const token = getAccessToken();
    if(token == "") return;

    const response = await getUsernameService();
    if(response.status == 200){
      navigate(`/`);
      return;
    }
  }

  useEffect(() => {
    checkLogin();
  }, [])

  const handleSubmit = async (e:any) => {
    e.preventDefault();

    try {
      const response = await loginUserService({email: email, password: password})
      if(response.ok){
        const token: TokenPayload = await response.json();
        setAccessToken(token.accessToken);
        setRefreshToken(token.refreshToken);
        navigate("/");
      }
      else {
        alert(`${response.statusText} at ${response.url}`);
      }
    }
    catch(error){
      console.log(error);
      alert((error as Error).message)
    }
  };

  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
          <form className="card-body" onSubmit={handleSubmit}>
            <div className="form-control">
              <div className="flex justify-around">
                <img src={logo} className="w-1/2"/>
              </div>
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="text"
                placeholder="email"
                className="input input-bordered"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                placeholder="password"
                className="input input-bordered"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label className="label">
                <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
              </label>
            </div>
            <div className="form-control mt-6">
              <button className="btn btn-primary">Login</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
