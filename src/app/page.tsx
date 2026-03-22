'use client'
import { useState } from 'react'
export default function Home() {
  const [campaignType, setCampaignType] = useState('welcome')
  const [trigger, setTrigger] = useState('')
  const [numEmails, setNumEmails] = useState('5')
  const [offer, setOffer] = useState('')
  const [output, setOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const generate = async () => {
    if (!trigger.trim()) { setError('Enter subscriber trigger/event'); return }
    setIsLoading(true); setError('')
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ campaignType, trigger, numEmails, offer }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setOutput(data.output)
    } catch (e: any) { setError(e.message) } finally { setIsLoading(false) }
  }
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-white/10"><div className="max-w-3xl mx-auto px-4 py-4"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center"><svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></div><div><h1 className="text-xl font-semibold text-white">AI Email Sequence Generator</h1><p className="text-xs text-slate-400">Welcome, abandoned cart, re-engagement sequences</p></div></div></div></header>
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-surface rounded-xl p-6 border border-white/5 space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Campaign Type</label>
            <select value={campaignType} onChange={e=>setCampaignType(e.target.value)} className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white">
              <option value="welcome">Welcome Series</option>
              <option value="abandoned-cart">Abandoned Cart</option>
              <option value="re-engagement">Re-Engagement</option>
              <option value="onboarding">Onboarding</option>
              <option value="newsletter">Newsletter</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Subscriber Trigger / Event</label>
            <input value={trigger} onChange={e=>setTrigger(e.target.value)} placeholder="e.g., User signs up, adds to cart but doesn't purchase" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Number of Emails</label>
            <input type="number" value={numEmails} onChange={e=>setNumEmails(e.target.value)} min="2" max="12" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white"/>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Offer / Promotion Details (optional)</label>
            <input value={offer} onChange={e=>setOffer(e.target.value)} placeholder="e.g., 20% off first order, free shipping" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/>
          </div>
          <button onClick={generate} disabled={isLoading} className="w-full py-3 bg-primary hover:bg-primary/90 disabled:opacity-50 text-white rounded-lg font-medium">{isLoading ? 'Generating...' : 'Generate Email Sequence'}</button>
          {error && <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400">{error}</div>}
        </div>
        {output && <div className="bg-surface rounded-xl p-6 border border-white/5"><h3 className="text-lg font-semibold text-white mb-4">Your Email Sequence</h3><pre className="whitespace-pre-wrap text-sm text-slate-300">{output}</pre></div>}
      </main>
      <footer className="border-t border-white/10 mt-12"><div className="max-w-3xl mx-auto px-4 py-6 text-center text-xs text-slate-500">AI Email Sequence Generator • Powered by DeepSeek</div></footer>
    </div>
  )
}
