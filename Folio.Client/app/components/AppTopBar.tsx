import { useNavigate } from 'react-router';
import logo from '~/assets/logo.svg';
import { removeTokens } from '~/auth/auth';

type TopBarProps = {
  email: string
}

const AppTopBar = (props: TopBarProps) => {

  const navigate = useNavigate();

  const logout = async() => {
    removeTokens();
    navigate("/login");
  }

  return (
    <div className='flex flex-row justify-between items-center py-2 px-3 bg-gray-100 w-full border-b border-red-500'>
      <a href="/" className="flex flex-row items-center">
          <img src={logo} width={"60px"}/>
        </a>
        <div className='flex flex-row items-center'>
        <h1 className='hidden md:block px-5 text-sm font-light'>{props.email}</h1>
            <button onClick={logout} className="btn btn-sm btn-ghost">Sign out</button>
        </div>
    </div>
  )
}

export default AppTopBar;
