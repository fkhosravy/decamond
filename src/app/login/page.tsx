'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { isValidIranianPhone } from '@/lib/validation'

export default function LoginPage() {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
    if (!phone) {
      setError('ورود شماره الزامی است')
      return
    }
    if (!isValidIranianPhone(phone)) {
      setError('شماره معتبر نیست')
      return
    }

    setLoading(true)
    const res = await fetch('https://randomuser.me/api/?results=1&nat=us')
    const data = await res.json()
    const user = data.results[0]

    localStorage.setItem('user', JSON.stringify({
      name: `${user.name.first} ${user.name.last}`,
      email: user.email,
      picture: user.picture.medium
    }))

    router.push('/dashboard')
  }

  return (
    <div className="max-w-sm mx-auto mt-20 space-y-4 font-serif">
      <label htmlFor="phone" className="block text-sm font-medium">شماره موبایل</label>
      <Input
        id="phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="مثال: 09123456789"
        aria-invalid={!!error}
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <Button onClick={handleLogin} disabled={loading}>
        {loading ? 'در حال ورود...' : 'ورود'}
      </Button>
    </div>
  )
}
