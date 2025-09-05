'use client'
export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'

export default function DashboardPage() {
  const [user, setUser] = useState<{ name: string } | null>(null)
  const router = useRouter()

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (!stored) {
      router.push('/login')
    } else {
      setUser(JSON.parse(stored))
    }
  }, [router])

  const logout = () => {
    localStorage.clear()
    router.push('/login')
  }

  if (!user) return null

  return (
    <div className="max-w-md mx-auto mt-20 space-y-4 text-center">
      <h1 className="font-sans text-2xl font-bold">خوش آمدی، {user.name}!</h1>
      <Button onClick={logout}>خروج</Button> 
    </div>
  )
}
