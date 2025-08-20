'use client';
import { useState } from 'react';

export default function Repair() {
  const [desc, setDesc] = useState('');
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('報修工單已建立（示意）');
  };
  return (
    <form onSubmit={submit} className="max-w-xl space-y-4">
      <h1 className="text-2xl font-medium">維修報修</h1>
      <textarea className="input h-40" placeholder="請描述症狀…" value={desc} onChange={e=>setDesc(e.target.value)} />
      <button className="btn-primary" type="submit">送出</button>
    </form>
  )
}