import VerifyEmailPanel, { VerifyEmailInvalidLink } from '@/components/auth/VerifyEmailPanel'

type Props = {
  searchParams: Promise<{
    id?: string
    hash?: string
    expires?: string
    signature?: string
  }>
}

export default async function VerifyEmailContent({ searchParams }: Props) {
  const params = await searchParams

  if (!params.id || !params.hash || !params.expires || !params.signature) {
    return <VerifyEmailInvalidLink />
  }

  return (
    <VerifyEmailPanel
      id={params.id}
      hash={params.hash}
      expires={params.expires}
      signature={params.signature}
    />
  )
}