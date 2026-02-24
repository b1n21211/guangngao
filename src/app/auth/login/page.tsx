'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'

type AuthMode = 'email' | 'phone'

export default function LoginPage() {
  const router = useRouter()
  const [mode, setMode] = useState<AuthMode>('email')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)

    if (!identifier || !password) {
      setError('请输入账号和密码')
      return
    }

    setLoading(true)
    const supabase = createClient()

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword(
        mode === 'email'
          ? { email: identifier, password }
          : { phone: identifier, password }
      )

      if (signInError) {
        setError(signInError.message)
        return
      }

      router.push('/profile')
    } catch {
      setError('登录失败，请稍后重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4">
      <div className="w-full max-w-md space-y-8 bg-white rounded-2xl shadow-xl px-6 py-8 sm:px-8">
        <div className="text-center space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            欢迎登录 OverseasWeb
          </h1>
          <p className="text-sm text-gray-500">
            使用邮箱或手机号登录你的全球出海账户
          </p>
        </div>

        <div className="flex rounded-full bg-gray-100 p-1 text-sm">
          <button
            type="button"
            onClick={() => setMode('email')}
            className={`flex-1 py-2 rounded-full transition ${
              mode === 'email'
                ? 'bg-blue-600 text-white shadow'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            邮箱登录
          </button>
          <button
            type="button"
            onClick={() => setMode('phone')}
            className={`flex-1 py-2 rounded-full transition ${
              mode === 'phone'
                ? 'bg-blue-600 text-white shadow'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            手机号登录
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {mode === 'email' ? '邮箱' : '手机号'}
            </label>
            <input
              type={mode === 'email' ? 'email' : 'tel'}
              autoComplete={mode === 'email' ? 'email' : 'tel'}
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              placeholder={
                mode === 'email'
                  ? 'you@example.com'
                  : '输入带区号的手机号，如 +86 138xxxxxx'
              }
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              密码
            </label>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="至少 6 位密码"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex justify-center items-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? '登录中…' : '登录'}
          </button>
        </form>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-gray-500 mt-2">
          <Link
            href="/auth/forgot-password"
            className="font-medium text-blue-600 hover:text-blue-700"
          >
            忘记密码？
          </Link>
          <p>
            还没有账号？{' '}
            <Link
              href="/auth/register"
              className="font-medium text-blue-600 hover:text-blue-700"
            >
              立即注册
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
