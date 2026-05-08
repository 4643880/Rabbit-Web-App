import { Input } from '../components/index.js';
import React from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import loginImg from '../assets/login.webp';
import config from '../config/env.config.js';
import { ROUTES } from '../routes/routes.js';
import { TEXTS } from '../constants/texts.js';
import { useAuthHook } from '../hooks/use-auth-hook.js';

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: config.loginDefault
  });

  const { loginFunc, loading, error, redirect } = useAuthHook();

  return (
    <div className='flex '>
      {/* Left Part */}
      <div className='w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12'>
        <form
          onSubmit={handleSubmit(loginFunc)}
          className='w-full max-w-md bg-white  p-8 rounded-lg border shadow-sm'
        >
          <div className='flex justify-center mb-6'>
            <h2 className='text-xl font-medium'>
              {TEXTS.AUTH.LOGIN.BRAND_NAME}
            </h2>
          </div>
          <h2 className='text-2xl font-bold text-center mb-6'>
            {TEXTS.AUTH.LOGIN.GREETING}
          </h2>
          <p className='text-center mb-6'>{TEXTS.AUTH.LOGIN.SUBTITLE}</p>
          <div className='mb-4'>
            <Input
              label={TEXTS.AUTH.LOGIN.EMAIL_LABEL}
              labelColor={'text-black'}
              labelClassName={`block text-sm font-semibold mb-2`}
              type='email'
              placeholder={TEXTS.AUTH.LOGIN.EMAIL_PLACEHOLDER}
              borderColor='text-black'
              className={`w-full p-2 border bg-white rounded`}
              error={errors.email?.message}
              {...register('email', {
                required: TEXTS.AUTH.LOGIN.VALIDATION.EMAIL_REQUIRED,
                validate: {
                  matchPattern: value =>
                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    TEXTS.AUTH.LOGIN.VALIDATION.EMAIL_INVALID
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
              label={TEXTS.AUTH.LOGIN.PASSWORD_LABEL}
              labelColor={'text-black'}
              labelClassName={`block text-sm font-semibold mb-2`}
              type='password'
              placeholder={TEXTS.AUTH.LOGIN.PASSWORD_PLACEHOLDER}
              borderColor='text-black'
              className={`w-full p-2 border bg-white rounded`}
              error={errors.password?.message}
              {...register('password', {
                required: TEXTS.AUTH.LOGIN.VALIDATION.PASSWORD_REQUIRED,
                minLength: {
                  value: 8,
                  message: TEXTS.AUTH.LOGIN.VALIDATION.PASSWORD_MIN
                },
                validate: {
                  hasUpperCase: value =>
                    /[A-Z]/.test(value) ||
                    TEXTS.AUTH.LOGIN.VALIDATION.PASSWORD_UPPER,
                  hasLowerCase: value =>
                    /[a-z]/.test(value) ||
                    TEXTS.AUTH.LOGIN.VALIDATION.PASSWORD_LOWER,
                  hasNumber: value =>
                    /[0-9]/.test(value) ||
                    TEXTS.AUTH.LOGIN.VALIDATION.PASSWORD_NUMBER,
                  hasSpecialChar: value =>
                    /[^A-Za-z0-9]/.test(value) ||
                    TEXTS.AUTH.LOGIN.VALIDATION.PASSWORD_SPECIAL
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

          {/* 🔴 Error feedback */}
          {error && (
            <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-3 text-sm'>
              {error}
            </div>
          )}

          <button
            type='submit'
            className='w-full bg-black text-white p-2 rounded-lg font-semibold hover:bg-gray-800 transition-all'
          >
            {loading ? 'Signing in...' : TEXTS.AUTH.LOGIN.SIGN_IN}
          </button>

          <p className='mt-6 text-center text-sm'>
            {TEXTS.AUTH.LOGIN.NO_ACCOUNT}{' '}
            <Link
              to={`${ROUTES.AUTH.REGISTER}?redirect=${encodeURIComponent(redirect)}`}
              className='text-blue-500 '
            >
              {TEXTS.AUTH.LOGIN.REGISTER_LINK}
            </Link>
          </p>
        </form>
      </div>

      {/* Right Part */}
      <div className='hidden md:block w-1/2 bg-gray-800'>
        <div className='h-full flex flex-col justify-center items-center'>
          <img
            src={loginImg}
            alt='Login Image'
            className='h-[750px] w-full object-cover'
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
