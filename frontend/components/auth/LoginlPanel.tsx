'use client'

import { Activity, useState } from 'react'
import LoginForm from '@/components/auth/LoginForm'
import SignUpForm from '@/components/auth/SignUpForm'

type Tab = 'login' | 'register'

export default function LoginPanel() {
  const [activeTab, setActiveTab] = useState<Tab>('login')

  const tabClass = (tab: Tab) =>
    [
      'flex-1 cursor-pointer rounded-full px-4 py-2 text-[14px] font-medium transition-colors sm:text-[15px]',
      activeTab === tab
        ? 'bg-white text-[#1d1d1f] shadow-sm dark:bg-[#2d2d2f] dark:text-[#f5f5f7]'
        : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:text-[#f5f5f7]',
    ].join(' ')

  return (
    <div className="flex w-full max-w-md flex-col gap-6 sm:max-w-lg">
      <div className="text-center sm:text-left">
        <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.022em] text-[#1d1d1f] sm:text-[32px] dark:text-[#f5f5f7]">
          {activeTab === 'login' ? 'Welcome back' : 'Create your account'}
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-[#6e6e73] sm:text-[17px] dark:text-[#a1a1a6]">
          {activeTab === 'login'
            ? 'Sign in to AppMarket with your email and password.'
            : 'Register to save preferences and verify your email for a full account.'}
        </p>
      </div>

      <div
        className="flex w-full rounded-full bg-[#f5f5f7] p-1 dark:bg-[#1d1d1f]"
        role="tablist"
        aria-label="Sign in or register"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'login'}
          className={tabClass('login')}
          onClick={() => setActiveTab('login')}
        >
          Log in
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'register'}
          className={tabClass('register')}
          onClick={() => setActiveTab('register')}
        >
          Register
        </button>
      </div>

      <div className="w-full rounded-2xl border border-[#e8e8ed] bg-white p-5 shadow-sm sm:p-7 dark:border-[#424245] dark:bg-[#161617]">
        <Activity mode={activeTab === 'login' ? 'visible' : 'hidden'}>
          <LoginForm />
        </Activity>
        <Activity mode={activeTab === 'register' ? 'visible' : 'hidden'}>
          <SignUpForm />
        </Activity>
      </div>
    </div>
  )
}