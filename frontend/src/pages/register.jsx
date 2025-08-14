import React from 'react';
import { useForm } from 'react-hook-form';
import registerImg from '../assets/register.webp';
import { Input } from '../components';
import { Link } from 'react-router';
import config from '../config/env.config';
import { ROUTES } from '../routes/routes';
const Register = () => {
  // const [email, setEmail] = useState('');
  // const [password, setPassword] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: config.registerDefault
  });

  const registerFunc = getData => {
    console.log(getData);
  };

  return (
    <div className='flex '>
      {/* Left Part */}
      <div className='w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12'>
        <form
          onSubmit={handleSubmit(registerFunc)}
          className='w-full max-w-md bg-white  p-8 rounded-lg border shadow-sm'
        >
          <div className='flex justify-center mb-6'>
            <h2 className='text-xl font-medium'>Rabbit</h2>
          </div>
          <h2 className='text-2xl font-bold text-center mb-6'>Hey there! 👋</h2>
          <p className='text-center mb-6'>
            Create your account by entering your name, email, and password
          </p>
          <div className='mb-4'>
            <Input
              label={'Name'}
              labelColor={'text-black'}
              labelClassName='block text-sm font-semibold mb-2'
              type='text'
              placeholder='Enter your full name'
              borderColor='text-black'
              className='w-full p-2 border bg-white rounded'
              error={errors.name?.message}
              {...register('name', {
                required: 'Name is required',
                minLength: {
                  value: 2,
                  message: 'Name must be at least 2 characters'
                },
                validate: {
                  noNumbers: value =>
                    /^[A-Za-z\s]+$/.test(value) ||
                    'Name must not contain numbers or special characters'
                }
              })}
            />
          </div>
          <div className='mb-4'>
            <Input
              label={'Email'}
              labelColor={'text-black'}
              labelClassName={`block text-sm font-semibold mb-2`}
              type='email'
              placeholder='Enter your email address'
              borderColor='text-black'
              className={`w-full p-2 border bg-white rounded`}
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                validate: {
                  matchPattern: value =>
                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    'Email address must be a valid address'
                }
              })}
            />

            {/* <label htmlFor='' className='block text-sm font-semibold mb-2'>
              Email
            </label>
            <input
              type='email'
              placeholder='Enter your email address'
              value={email}
              onChange={e => setEmail(e.target.value)}
              className='w-full p-2 border rounded'
            /> */}
          </div>
          <div className='mb-4'>
            <Input
              label={'Password'}
              labelColor={'text-black'}
              labelClassName={`block text-sm font-semibold mb-2`}
              type='password'
              placeholder='Enter your password'
              borderColor='text-black'
              className={`w-full p-2 border bg-white rounded`}
              error={errors.password?.message}
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 8,
                  message: 'Password must be at least 8 characters'
                },
                validate: {
                  hasUpperCase: value =>
                    /[A-Z]/.test(value) ||
                    'Must contain at least one uppercase letter',
                  hasLowerCase: value =>
                    /[a-z]/.test(value) ||
                    'Must contain at least one lowercase letter',
                  hasNumber: value =>
                    /[0-9]/.test(value) || 'Must contain at least one number',
                  hasSpecialChar: value =>
                    /[^A-Za-z0-9]/.test(value) ||
                    'Must contain at least one special character'
                }
              })}
            />

            {/* <label htmlFor='' className='block text-sm font-semibold mb-2'>
              Password
            </label>
            <input
              type='password'
              placeholder='Enter your password'
              value={password}
              onChange={e => setPassword(e.target.value)}
              className='w-full p-2 border rounded'
            /> */}
          </div>
          <button
            type='submit'
            className='w-full bg-black text-white p-2 rounded-lg font-semibold hover:bg-gray-800 transition-all'
          >
            Sign Up
          </button>
          <p className='mt-6 text-center text-sm'>
            Already have an account?{' '}
            <Link to={ROUTES.AUTH.LOGIN} className='text-blue-500 '>
              Sign in
            </Link>
          </p>
        </form>
      </div>

      {/* Right Part */}
      <div className='hidden md:block w-1/2 bg-gray-800'>
        <div className='h-full flex flex-col justify-center items-center'>
          <img
            src={registerImg}
            alt='Login Image'
            className='h-[750px] w-full object-cover'
          />
        </div>
      </div>
    </div>
  );
};

export default Register;
