'use client'

import { useActionState } from 'react'
import SignUpButton from '@/components/auth/SignUpButton'
import AuthFormField from '@/components/auth/AuthFormField'
import { registerAction, type AuthFormState } from '@/services/actions/actions'

const initialState: AuthFormState | undefined = undefined

export default function SignUpForm() {
  const [state, formAction] = useActionState(registerAction, initialState)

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
        id="register-name"
        name="name"
        label="Name"
        type="text"
        autoComplete="name"
        placeholder="Your name"
        errors={state?.errors?.name}
      />

      <AuthFormField
        id="register-email"
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        errors={state?.errors?.email}
      />

      <AuthFormField
        id="register-password"
        name="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        placeholder="At least 8 characters"
        errors={state?.errors?.password}
      />

      <AuthFormField
        id="register-password-confirmation"
        name="password_confirmation"
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        placeholder="Repeat your password"
        errors={state?.errors?.password_confirmation}
      />

      <p className="text-[13px] leading-relaxed text-[#86868b] dark:text-[#98989d]">
        We will send a verification link to your inbox after you register.
      </p>

      <SignUpButton />
    </form>
  )
}