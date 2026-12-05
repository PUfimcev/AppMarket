import crypto from 'crypto'
import { revalidateTag } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET!

  if (!secret) {
    return NextResponse.json({ ok: false }, { status: 500 })
  }
  try {
    const signature = request.headers.get('x-revalidate-signature')
    const timestamp = request.headers.get('x-revalidate-timestamp')

    if (!signature || !timestamp) {
      return NextResponse.json({ ok: false }, { status: 401 })
    }

    const diffTime = Date.now() - Number(timestamp)

    if (diffTime > 5 * 60 * 1000) {
      return NextResponse.json({ ok: false, message: 'Expired timestamp' }, { status: 401 })
    }

    const tag = request.nextUrl.searchParams.get('tag')

    if (!tag) {
      return NextResponse.json({ ok: false }, { status: 500 })
    }
    const expected = crypto
      .createHmac('sha256', process.env.REVALIDATE_SECRET!)
      .update(tag)
      .digest('hex')

    const valid = crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))


    if (!valid) {
      return NextResponse.json({ ok: false }, { status: 401 })
    }

    revalidateTag(tag, { expire: 0 })
  } catch (error) {
    return NextResponse.json({ ok: false }, { status: 500 })
  }

  return NextResponse.json({ revalidated: true }, { status: 200 })
}
