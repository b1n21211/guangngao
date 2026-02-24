'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/utils/supabase/client'

type Mode = 'email' | 'phone'

export default function ForgotPasswordPage() {
  const [mode, setMode] = useState<Mode>('email')
  const [identifier, setIdentifier] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    setSuccess(null)

    if (!identifier) {
      setError(mode === 'email' ? '请输入邮箱地址' : '请输入手机号')
      return
    }

    const supabase = createClient()
    setLoading(true)

    try {
      if (mode === 'email') {
        const redirectTo =
          typeof window !== 'undefined'
            ? `${window.location.origin}/auth/reset-password`
            : undefined

        const { error: resetError } = await supabase.auth.resetPasswordForEmail(
          identifier,
          {
            redirectTo,
          }
        )

        if (resetError) {
          setError(resetError.message)
          return
        }

        setSuccess('重置密码邮件已发送，请前往邮箱查收并按提示操作')
      } else {
        setSuccess('暂时仅支持邮箱重置密码，手机号重置可在后续版本中开启')
      }
    } catch {
      setError('发送重置请求失败，请稍后重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4">
      <div className="w-full max-w-md space-y-8 bg-white rounded-2xl shadow-xl px-6 py-8 sm:px-8">
        <div className="text-center space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            忘记密码
          </h1>
          <p className="text-sm text-gray-500">
            通过邮箱重置密码，保证账户安全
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
            邮箱找回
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
            手机号
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {mode === 'email' ? '邮箱' : '手机号'}
            </label>
            <input
              type={mode === 'email' ? 'email' : 'tel'}
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              placeholder={
                mode === 'email'
                  ? 'you@example.com'
                  : '暂未开放手机号重置功能'
              }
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
            {loading ? '发送中…' : '发送重置链接'}
          </button>
        </form>

        <p className="text-center text-xs sm:text-sm text-gray-500">
          想起密码了？{' '}
          <Link
            href="/auth/login"
            className="font-medium text-blue-600 hover:text-blue-700"
          >
            返回登录
          </Link>
        </p>
      </div>
    </div>
  )
}

