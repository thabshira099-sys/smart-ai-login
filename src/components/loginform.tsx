import { useState, type SyntheticEvent } from "react";
import { useNavigate } from 'react-router-dom';
import { loginUser } from "../services/auth";

function Loginform() {

  const navigate = useNavigate();
  const [username,setUsername]=useState('');
   const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  async function handleLogin(e:SyntheticEvent<HTMLFormElement>){
    e.preventDefault();
    setError('');
    if(!username.trim()||!password.trim()){
      setError("pls enter username and password");
      return;
    }

    try {
      
      setLoading(true);

      const data = await loginUser({
        username,
        password,
      });
       localStorage.setItem('currentUser', JSON.stringify(data));
    navigate('/Dashboard');
      setUsername('');
      setPassword('');

      // localStorage.setItem('accessToken', data.accessToken);

      setMessage(`Welcome ${data.username}!`);

      console.log('Login successful:', data);

    } catch (err) {

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Something went wrong');
      }

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full min-h-screen p-4 sm:p-6 justify-center items-center overflow-x-hidden bg-gray-200 ">
      <div className="w-full">
        <form onSubmit={handleLogin} className="gap-4 flex flex-col bg-gray-200">
          <h1 className="text-black font-bold text-3xl">Welcome Back</h1>
          <p className="text-gray-500">Sign in to access your unified inbox</p>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            className="h-10 w-full rounded-full bg-white px-4 text-xs outline-none shadow-sm focus:ring-1 focus:ring-pink-400"
            placeholder="Enter username"
          ></input>
          <label>Password</label>
          <input
            type="text"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            className="text-[11px] font-medium text-gray-700 h-10 w-full rounded-full bg-white px-4 
                text-xs outline-none shadow-sm focus:ring-1 focus:ring-pink-400"
            placeholder="....."
          ></input>
          <div className="flex justify-between">
            <label className="flex items-center gap-1 text-[10px] text-gray-500">
              <input type="checkbox" className="accent-pink-500" />
              Remember me
            </label>
            <label className="gap-1 text-[14px] text-gray-900 font-bold">
              <input type="text" />
              forgot password?
            </label>
 </div>
             {error && (
            <p className="text-sm text-red-500">
              {error}
            </p>
          )}
          {message && (
            <p className="text-sm text-green-600">
              {message}
            </p>
          )}
         

          <button
  className="mt-7 w-full rounded-lg bg-pink-500 p-3 text-white"
  type="submit"
  disabled={loading}
>
  {loading ? 'Signing in...' : 'Sign In'}
</button>
          <p className="text-[18px] text-gray-500 text-center ">
            Or Continue With
          </p>
        </form>
         </div>
    

        <div className="bg-gray-200 flex flex-col gap-8">
          <button
            type="button"
            className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-white text-xs text-gray-700 shadow-sm hover:bg-gray-50"
          >
            <span className="font-bold text-blue-500">G</span>
            Google
          </button>
            <p className="text-center text-sm text-gray-500">
            Don't have an account?
            <button
              type="button"
              onClick={() => navigate('/register')}
              className="ml-1 font-semibold text-black"
            >
              Sign up
            </button>
          </p>
        </div>
        </div>
     
  );
}
export default Loginform;
