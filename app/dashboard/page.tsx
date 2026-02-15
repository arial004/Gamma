'use client'
import { LayoutDashboard, Search, Bell, LogOut, CheckCircle, User, FileCode } from 'lucide-react';
import { useEffect, useState } from 'react';

const Dashboard = ({user, onLogout}) => {
    user = {
        name: 'HC',
        role: 'admin',
        email: 'sunshine444@naver.com'
    } // temp code

    

    return(
        <div className='min-h-screen bg-gray-50 flex flex-col'>
            {/* Top Navigation */}
            <header className='bg-white border-b border-gray-200 sticky top-0 z-10'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='flex justify-between h-16'>
                        <div className='flex item-center gap-4'>
                            <div className='flex-shrink-0 flex items-center gap-2 cursor-pointer'>
                                <div className='bg-indigo-600 p-1.5 rounded-lg'>
                                    <LayoutDashboard className='h-5 w-5 text-white'/>
                                </div>
                                <span className='font-bold text-xl text-gray-900 tracking-tight'>Admin<span className='text-indigo-600'>Dash</span></span>
                            </div>

                            {/* Desktop Search Bar (hidden)*/}
                            <div className=' md:flex ml-10 flex items-center'>
                                <div className='relative'>
                                    <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                                        <Search className='h-4 w-4 text-gray-400'/>
                                    </div>
                                    <input
                                        type='text'
                                        className='block w-64 pl-10 pr-3 py-2 border border-gray-200 rounded-lg leading-5 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors'
                                        placeholder='Search'
                                    />
                                </div>
                            </div>
                        </div>

                        <div className='flex items-center gap-3'>
                            <button className='p-2 text-gray-400 hover:text-gray-500 relative'>
                                <Bell className='h-6 w-6'/>
                                <span className='absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white'></span>
                            </button>

                            {/* 우측 경계 */}
                            <div className='h-8 w-px bg-gray-200 mx-2 hidden sm:block'></div>

                            <div className='flex item-center gap-3'>
                                <div className='item-center gap-3 cursor-pointer relative group'>
                                    <span className='text-sm font-medium text-gray-900 mr-1'>{user.name}</span>
                                    <span className='text-xs text-gray-500'>{user.role}</span>
                                    {/* drop box */}
                                    <div className='absolute right-0 mt-2 w-48 bg-white rounded-md  shadow-lg py-1 ring-1 ring-gray-50 ring-opacity-5 hidden group-hover:block z-50'>
                                        <button 
                                            onClick={onLogout}
                                            className='w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 flex item-center'
                                        >
                                            <LogOut className='mr-2 h-4 w-4'/>
                                            Sign out
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* main area */}
            <main className='flex-1 max-w-7xl w-full mx-auto py-8 px-4 sm:px-6 lg:px-8'>
                {/* welcome section */}
                <div className='mb-8 bg-indigo-600 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden'>
                    <div className='relative z-10'>
                        <h1 className='text-3xl font-bold mb-2'>Hi</h1>
                        <p className='text-indigo-100 max-w-2xl'>
                            This is Main Page
                        </p>
                    </div>
                    <div className='absolute top-0 right-0 -mr-20 w-64 h-64 rounded-full bg-indigo-500 opacity-50 blur-3xl'></div>
                    <div className='absolute bottom-0 right-20 w-32 h-32 rounded-full bg-indigo-400 opacity-50 blur-2xl'></div>
                </div>

                {/* dashboard */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8'>

                    {/* card 1 */}
                    <div className='bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow'>
                        <div className='flex items-center justify-between mb-4'>
                            <h3 className='text-lg font-semibold text-gray-900'>Card 1</h3>
                            <div className='p-2 bg-green-50 rounded-lg'>
                                <CheckCircle className='h-5 w-5 text-green-600'/>
                            </div>
                        </div>
                        <div className='space-y-2'>
                            <div className='flex items-center text-sm text-gray-600'>
                                <span className='w-24 font-mideum text-gray-500'>A STATUS</span>
                                <span>OK</span>
                            </div>
                            <div className='flex items-center text-sm text-gray-600'>
                                <span className='w-24 font-mideum text-gray-500'>B STATUS</span>
                                <span>OK</span>
                            </div>
                            <div className='mt-4 pt-4 border-t border-gray-200'>
                                <span className='inline-flex items-center px-0.5 py-0.5 rounded-full text-xs font-mediem bg-green-100 text-green-800'>
                                    All Status OK
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className=' bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow'>
                        <div className='flex items-center justify-between mb-4'>
                            <h3 className='text-lg font-semibold text-gray-900'>My Status</h3>
                            <div className='p-2 bg-blue-50 rounded-lg'>
                                <User className='h-5 w-5 text-blue-600'/>
                            </div>
                        </div>
                        <div className='space-y-3'>
                            <div className='flex justify-between items-center p-2 bg-gray-50 rounded-lg'>
                                <span className='text-xs text-gray-500 uppercase font-bold'>Role</span>
                                <span className='text-sm font-medium text-gray-900'>{user.role}</span>
                            </div>
                             <div className='flex justify-between items-center p-2 bg-gray-50 rounded-lg'>
                                <span className='text-xs text-gray-500 uppercase font-bold'>Email</span>
                                <span className='text-sm font-medium text-gray-900'>{user.email}</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className='bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow'>
                        <div className='flex item-center justify-between mb-4'>
                            <h3 className='text-lg font-semibold text-gray-900'>Quick Menu</h3>
                            <div className='p-2 bg-purple-50 rounded-lg'>
                                <LayoutDashboard className='h-5 w-5 text-purple-600'/>
                            </div>
                        </div>
                        <div className='grid grid-cols-2 gap-3'>
                            <button className='flex flex-col items-center justify-center p-3 rounded-xl border border-gray-100 hover:bg-gray-50 hover:border-gray-300 transition-all text-sm font-medium text-gray-600'>
                                <User className='h-5 w-5 mb-1 text-gray-400' />
                                Profile
                            </button>
                            <button className='flex flex-col items-center justify-center p-3 rounded-xl border border-gray-100 hover:bg-gray-50 hover:border-gray-300 transition-all text-sm font-medium text-gray-600'>
                                <FileCode className='h-5 w-5 mb-1 text-gray-400'/>
                                Code
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Dashboard;