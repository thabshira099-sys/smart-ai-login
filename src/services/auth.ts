
import type {
  RegisterData,
  LoginData,
  User,
  AuthUser
} from '../types/auth.types';

const API_URL = 'http://localhost:3000/users';


// REGISTER USER
export async function registerUser(
  data: RegisterData
): Promise<User> {

  // GET: Fetch existing users
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Unable to fetch users');
  }

  const users: User[] = await response.json();

  // Check duplicate username
  const existingUser = users.find(
    (user) => user.username === data.username
  );

  if (existingUser) {
    throw new Error('Username already exists');
  }

  // POST: Create new user
  const registerResponse = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!registerResponse.ok) {
    throw new Error('Registration failed');
  }

  const newUser: User = await registerResponse.json();

  return newUser;
}


// LOGIN USER
export async function loginUser(
  data: LoginData
): Promise<AuthUser> {

  // GET: Fetch users
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Unable to fetch users');
  }

  const users: User[] = await response.json();

  // Find matching user
  const foundUser = users.find(
    (user) =>
      user.username === data.username &&
      user.password === data.password
  );

  if (!foundUser) {
    throw new Error('Invalid username or password');
  }

  // Remove password from returned object
  const { password, ...userWithoutPassword } = foundUser;

  return userWithoutPassword;
}
