'use client';
import { useState } from 'react';

export default function Register() {
  const [serial, setSerial] = useState('');
  const [file, setFile] = useState<File|null>(null);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`序號 ${serial} 已送出（示意）`);
  };
  return (
    <form onSubmit={submit} className="max-w-xl space-y-4">
      <h1 className="text-2xl font-medium">產品服務註冊</h1>
      <input className="input" placeholder="序號（可掃描）" value={serial} onChange={e=>setSerial(e.target.value)} />
      <input type="file" accept="image/*,application/pdf" onChange={e=>setFile(e.target.files?.[0]||null)} />
      <button className="btn-primary" type="submit">送出</button>
    </form>
  )
}