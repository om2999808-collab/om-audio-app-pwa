'use client';
import { useState } from 'react';

export default function Booking() {
  const [form, setForm] = useState({ name: '', phone: '', topic: '', datetime: '' });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('已送出預約（示意）：我們將以簡訊/Email 與您確認');
  };
  return (
    <form onSubmit={submit} className="max-w-xl space-y-4">
      <h1 className="text-2xl font-medium">預約試聽</h1>
      <input className="input" placeholder="姓名" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
      <input className="input" placeholder="手機" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
      <select className="input" value={form.topic} onChange={e=>setForm({...form, topic:e.target.value})}>
        <option value="">選擇主題</option>
        <option value="stereo">兩聲道</option>
        <option value="theater">家庭劇院</option>
        <option value="brand">品牌專場</option>
      </select>
      <input className="input" type="datetime-local" value={form.datetime} onChange={e=>setForm({...form, datetime:e.target.value})} />
      <button className="btn-primary" type="submit">送出預約</button>
    </form>
  )
}