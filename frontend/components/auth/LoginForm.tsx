'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import LoginButton from '@/components/auth/LoginButton'
import AuthFormField from '@/components/auth/AuthFormField'
import { loginAction, type AuthFormState } from '@/services/actions/actions'

const initialState: AuthFormState | undefined = undefined

export default function LoginForm() {
  const [state, formAction] = useActionState(loginAction, initialState)

  return (
    <form action={formAction} className="flex w-full flex-col gap-4">
      {state?.message ? (
        <p
          role="alert"
          className="w-full rounded-xl bg-[#fdecea] px-4 py-3 text-[14px] leading-snug text-[#611a15] sm:text-[15px] dark:bg-[#3d1f1c] dark:text-[#f5c4bf]"
        >
          {state.message}
        </p>
      ) : null}

      <AuthFormField
        id="login-email"
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        errors={state?.errors?.email}
      />

      <AuthFormField
        id="login-password"
        name="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        placeholder="Your password"
        errors={state?.errors?.password}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <label
          htmlFor="login-remember"
          className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7]"
        >
          <input
            id="login-remember"
            name="remember"
            type="checkbox"
            className="size-4 rounded border-[#d2d2d7] text-[#0071e3] focus:ring-[#0071e3] dark:border-[#424245]"
          />
          Remember me
        </label>
        <Link
          href="/forgot-password"
          className="text-[14px] font-medium text-[#0071e3] hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      <LoginButton />
    </form>
  )
}