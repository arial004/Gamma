'use client'
import {useState} from 'react'
import { Lock, Mail, Key, Shield, Loader2 } from 'lucide-react';

const LoginPage = ({onLogin}) => {
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('1234');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      })
      const data = await res.json();
      onLogin(data.user, data.token);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-cyan-50 py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-md w-full space-y-8 bg-white/80 backdrop-blur-sm p-10 rounded-2xl shadow-x1 border border-white/50'>
        <div className='text-center'>
          <div className='mx-auto h-16 w-16 bg-indigo-600 rounded-2xl flex items-center justify-center transform rotate-3 shadow-lg mb-6'>
            <Lock className='h-8 w-8 text-white'/>
          </div>
          <h2 className='text-3xl font-extrabold text-gray-900 tracking-tight'>SIGN IN</h2>
          <p className='mt-1 text-sm text-gray-500'>test sign in page</p>
        </div>
          <form className='mt-8 space-y-6' onSubmit={handleSubmit}>
            <div className='space-y-4'>
              <div>
                <label htmlFor='email' className='block text-sm font-medium text-gray-700 ml-1 mb-1'>
                  E-MAIL
                </label>
                <div className='relative'>
                  <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                    <Mail className='h-5 w-5 text-gray-400'/>
                  </div>
                  <input
                    id='email'
                    name='email'
                    type='email'
                    required
                    className='block w-full pl-10 px-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent trasition-all bg-gray-50 focus:bg-white hover:bg-white'
                    placeholder='address@company.com'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label htmlFor='password' className='block text-sm font-medium text-gray-700 ml-1 mb-1'>
                  PASSWORD
                </label>
                <div className='relative'>
                  <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                    <Key className='h-5 w-5 text-gray-400'/>
                  </div>
                  <input
                    id='password'
                    name='password'
                    type='password'
                    required
                    className='block w-full pl-10 px-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white hover:bg-white'
                    placeholder='••••••••'
                    value={password}
                    onChange={(e)=> setPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className='flex items-center justify-between'>
              <div className='flex items-center'>
                <input
                  id='remember-me'
                  name='remember-me'
                  type='checkbox'
                  className='h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded cursor-pointer'
                />
                <label htmlFor='remember-me' className='ml-2 block text-sm text-gray-900 cursor-pointer select-none'>
                  keep signin
                </label>
              </div>

              <div className='text-sm'>
                <a href='#' className='font-medium text-indigo-600 hocer:text-indigo-500 transition-colors'>
                  forgot password
                </a>
              </div>
            </div>
              
            {error && (
              <div className='rounded-lg bg-red-50 p-4 border border-red-100 aminate-pulse'>
                <div className='flex'>
                  <div className='flex-shrink-0'>
                    <Shield className='h-5 w-5 text-red-400' aria-hidden='true'/>
                  </div>
                  <div className='ml-3'>
                    <h3 className='text-sm font-medium text-red-800'>{error}</h3>
                  </div>
                </div>
              </div>
            )}

            <button
              type='submit'
              disabled={isLoading}
              className='group relative w-full flex justify-center py-3.5 px-4 border-transparent text-sm font-bold rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all shadow-lg hover:shadow-indigo-500/30 disabled:opacity-70 disabled:cursor-not-allowed'
            >
              {isLoading ? (
                <span className='flex items-center'>
                  <Loader2 className='animate-spin -ml-1 mr-2 h-4 w-4'/>
                  SIGNING...
                </span>
              ) : (
                'SIGN IN'
              )}
            </button>

          </form>
        
      </div>
    </div>
  )
}

export default LoginPage;