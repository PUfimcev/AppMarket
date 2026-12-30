'use client'

import { useActionState, useEffect, useLayoutEffect, useState } from 'react'
import SignUpButton from '@/components/auth/SignUpButton'
import AuthFormField from '@/components/auth/AuthFormField'
import { registerAction, type AuthFormState } from '@/services/actions/actions'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

const initialState: AuthFormState | undefined = undefined

const emptyRegisterFields = {
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
}

export default function SignUpForm() {
  const router = useRouter()
  const [state, formAction] = useActionState(registerAction, initialState)
  const [fields, setFields] = useState(emptyRegisterFields)

  useEffect(() => {
    if (state?.values) {
      setFields((prev) => ({
        name: state.values?.name ?? prev.name,
        email: state.values?.email ?? prev.email,
        password: state.values?.password ?? prev.password,
        password_confirmation: state.values?.password_confirmation ?? prev.password_confirmation,
      }))
    }
  }, [state])

  return (
    <form action={formAction} className="flex w-full flex-col gap-4">
      {state?.message && !state?.success ? (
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
        value={fields.name}
        onChange={(e) => setFields((prev) => ({ ...prev, name: e.target.value }))}
        errors={state?.errors?.name}
      />

      <AuthFormField
        id="register-email"
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={fields.email}
        onChange={(e) => setFields((prev) => ({ ...prev, email: e.target.value }))}
        errors={state?.errors?.email}
      />

      <AuthFormField
        id="register-password"
        name="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        placeholder="At least 8 characters"
        value={fields.password}
        onChange={(e) => setFields((prev) => ({ ...prev, password: e.target.value }))}
        errors={state?.errors?.password}
      />

      <AuthFormField
        id="register-password-confirmation"
        name="password_confirmation"
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        placeholder="Repeat your password"
        value={fields.password_confirmation}
        onChange={(e) => setFields((prev) => ({ ...prev, password_confirmation: e.target.value }))}
        errors={state?.errors?.password_confirmation}
      />

      <p className="text-[13px] leading-relaxed text-[#86868b] dark:text-[#98989d]">
        We will send a verification link to your inbox after you register.
      </p>

      <SignUpButton />
    </form>
  )
}