import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export default async function ProfilePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const displayName = user.email ?? user.phone ?? 'Global User'

  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl px-6 py-8 sm:px-10 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            个人中心
          </h1>
          <p className="text-sm text-gray-500">
            欢迎回来，感谢你使用 OverseasWeb 开拓全球市场。
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
            <p className="text-xs text-gray-500">账户标识</p>
            <p className="mt-1 text-sm font-medium text-gray-900 break-all">
              {displayName}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-gray-100 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-gray-400">
                用户ID
              </p>
              <p className="mt-1 text-xs text-gray-700 break-all">{user.id}</p>
            </div>
            <div className="rounded-xl border border-gray-100 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-gray-400">
                登录方式
              </p>
              <p className="mt-1 text-sm text-gray-700">
                {user.email ? '邮箱账户' : user.phone ? '手机号账户' : '其他方式'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

