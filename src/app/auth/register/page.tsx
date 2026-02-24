'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'

type AuthMode = 'email' | 'phone'

export default function RegisterPage() {
  const router = useRouter()
  const [mode, setMode] = useState<AuthMode>('email')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    setSuccess(null)

    if (!identifier || !password || !confirmPassword) {
      setError('请完整填写所有字段')
      return
    }

    if (password !== confirmPassword) {
      setError('两次输入的密码不一致')
      return
    }

    setLoading(true)
    const supabase = createClient()

    try {
      const { error: signUpError } = await supabase.auth.signUp(
        mode === 'email'
          ? { email: identifier, password }
          : { phone: identifier, password }
      )

      if (signUpError) {
        setError(signUpError.message)
        return
      }

      if (mode === 'email') {
        setSuccess('注册成功，请前往邮箱完成验证后再登录')
      } else {
        setSuccess('注册成功，如需短信验证请根据 Supabase 配置完成后再登录')
      }

      setTimeout(() => {
        router.push('/auth/login')
      }, 1500)
    } catch {
      setError('注册失败，请稍后重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4">
      <div className="w-full max-w-md space-y-8 bg-white rounded-2xl shadow-xl px-6 py-8 sm:px-8">
        <div className="text-center space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            创建你的 OverseasWeb 账户
          </h1>
          <p className="text-sm text-gray-500">
            支持邮箱注册或手机号注册，体验全球出海服务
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
            邮箱注册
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
            手机号注册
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
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="至少 6 位密码"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              确认密码
            </label>
            <input
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="再次输入密码"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex justify-center items-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? '注册中…' : '注册'}
          </button>
        </form>

        <p className="text-center text-xs sm:text-sm text-gray-500">
          已有账号？{' '}
          <Link
            href="/auth/login"
            className="font-medium text-blue-600 hover:text-blue-700"
          >
            去登录
          </Link>
        </p>
      </div>
    </div>
  )
}
