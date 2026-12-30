'use client'

import { useState } from 'react'
import type { ChangeEvent, HTMLInputTypeAttribute } from 'react'
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline'

type AuthFormFieldProps = {
  id: string
  name: string
  label: string
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  type?: HTMLInputTypeAttribute
  autoComplete?: string
  placeholder?: string
  errors?: string[] | undefined
}

export default function AuthFormField({
  id,
  name,
  label,
  value,
  onChange,
  type = 'text',
  autoComplete,
  placeholder,
  errors,
}: AuthFormFieldProps) {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword && passwordVisible ? 'text' : type

  return (
    <div className="flex w-full flex-col gap-1.5 text-left">
      <label htmlFor={id} className="text-[13px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={inputType}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full rounded-xl border border-[#d2d2d7] bg-white px-4 py-3 text-[15px] text-[#1d1d1f] outline-none transition placeholder:text-[#86868b] focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/25 dark:border-[#424245] dark:bg-[#1d1d1f] dark:text-[#f5f5f7] dark:placeholder:text-[#98989d] ${isPassword ? 'pr-12' : ''}`}
          aria-invalid={errors?.length ? true : undefined}
          aria-describedby={errors?.length ? `${id}-error` : undefined}
        />
        {isPassword ? (
          <button
            type="button"
            className="absolute inset-y-0 right-0 flex cursor-pointer items-center justify-center px-3 text-[#6e6e73] transition-colors hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:text-[#f5f5f7]"
            onClick={() => setPasswordVisible((visible) => !visible)}
            aria-label={passwordVisible ? 'Hide password' : 'Show password'}
            aria-controls={id}
            aria-pressed={passwordVisible}
          >
            {passwordVisible ? (
              <EyeSlashIcon className="size-5 shrink-0" aria-hidden />
            ) : (
              <EyeIcon className="size-5 shrink-0" aria-hidden />
            )}
          </button>
        ) : null}
      </div>
      {errors?.[0] ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-[13px] leading-snug text-[#b42318] dark:text-[#f5c4bf]"
        >
          {errors[0]}
        </p>
      ) : null}
    </div>
  )
}