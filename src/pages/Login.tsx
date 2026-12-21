import Aisection from '../components/aisection';
import Loginform from '../components/loginform';

function Login () {
  return (
    <div className="flex min-h-screen ">
      <div className='flex-1'>

      <Aisection />
      </div>

      <div className="min-h-screen bg-white flex-1 items-center justify-center">
       <Loginform/>
      </div>

    </div>
  );
}

export default Login;