import { Suspense } from 'react'
export const dynamic = 'force-dynamic'
export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
    </Suspense>
  )
}

