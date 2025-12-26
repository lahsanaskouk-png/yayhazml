import { useState } from 'react'
import { supabase } from '../supabase'

export default function Login() {
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  // تسجيل حساب جديد
  const signUp = async () => {
    setLoading(true)
    const { error } = await supabase.auth.signUp({
      phone,
      password,
    })
    setLoading(false)

    if (error) {
      alert(error.message)
    } else {
      alert('تم التسجيل بنجاح ✅')
    }
  }

  // تسجيل الدخول
  const signIn = async () => {
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({
      phone,
      password,
    })
    setLoading(false)

    if (error) {
      alert(error.message)
    } else {
      alert('تم تسجيل الدخول ✅')
    }
  }

  return (
    <div style={{ padding: 30 }}>
      <h2>تسجيل الدخول / التسجيل</h2>

      <input
        type="tel"
        placeholder="رقم الهاتف مثال: +2126xxxxxxx"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="كلمة المرور"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={signUp} disabled={loading}>
        تسجيل حساب
      </button>

      <br /><br />

      <button onClick={signIn} disabled={loading}>
        تسجيل الدخول
      </button>
    </div>
  )
}
