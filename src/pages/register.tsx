
import { useState, type SyntheticEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../services/auth';

function Register() {

  const navigate = useNavigate();

  // Input states
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // UI states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function handleRegister(e: SyntheticEvent<HTMLFormElement>) {

    e.preventDefault();

    setError('');
    setMessage('');

    // Check empty fields
    if (
      !username.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError('Please fill in all fields');
      return;
    }

    // Check password length
    if (password.length < 6) {
      setError('Password must contain at least 6 characters');
      return;
    }

    // Check password match
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {

      setLoading(true);

      // Call registration API
      const data = await registerUser({
        username: username.trim(),
        email: email.trim(),
        password: password,
      });

      console.log('Registration successful:', data);

      setMessage('Account created successfully!');

      // Clear fields
      setUsername('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');

      // Navigate to login after registration
      setTimeout(() => {
        navigate('/');
      }, 1500);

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

    <div className="flex min-h-screen w-full items-center justify-center bg-gray-200 p-5 sm:p-8">

      <div className="w-full max-w-md">

        <form
          onSubmit={handleRegister}
          className="flex flex-col gap-4"
        >

          <h1 className="text-3xl font-bold text-black">
            Create Account
          </h1>

          <p className="text-gray-500">
            Join SMARTAI and get started
          </p>

          {/* Username */}
          <label className="text-sm font-medium">
            Username
          </label>

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            className="h-11 w-full rounded-full bg-white px-5 text-sm outline-none shadow-sm focus:ring-2 focus:ring-pink-400"
          />

          {/* Email */}
          <label className="text-sm font-medium">
            Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            className="h-11 w-full rounded-full bg-white px-5 text-sm outline-none shadow-sm focus:ring-2 focus:ring-pink-400"
          />

          {/* Password */}
          <label className="text-sm font-medium">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="h-11 w-full rounded-full bg-white px-5 text-sm outline-none shadow-sm focus:ring-2 focus:ring-pink-400"
          />

          {/* Confirm password */}
          <label className="text-sm font-medium">
            Confirm Password
          </label>

          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
            className="h-11 w-full rounded-full bg-white px-5 text-sm outline-none shadow-sm focus:ring-2 focus:ring-pink-400"
          />

          {/* Error */}
          {error && (
            <p className="text-sm text-red-500">
              {error}
            </p>
          )}

          {/* Success */}
          {message && (
            <p className="text-sm text-green-600">
              {message}
            </p>
          )}

          {/* Register button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full rounded-lg bg-pink-500 p-3 text-white transition hover:bg-pink-600 disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>

          {/* Login link */}
          <p className="mt-4 text-center text-sm text-gray-500">
            Already have an account?

            <button
              type="button"
              onClick={() => navigate('/')}
              className="ml-1 font-semibold text-black hover:text-pink-500"
            >
              Sign In
            </button>
          </p>

        </form>

      </div>

    </div>
  );
}

export default Register;
