'use client'

import { BOXES, EXTRA_BOX_PRICES, MAX_EXTRA_BOXES, annualBoxPlan, type BoxKey, type Plan } from '@/lib/plans'

export default function BoxPlanPicker({ plan, onChange }: { plan: Plan; onChange: (planId: string) => void }) {
  // Keep previously placed legacy orders readable, but offer annual packages for new choices.
  const key = plan.boxKey || 'plus'
  const n = plan.connections
  const extraPlus = plan.extraPlus || 0
  const extraPro = plan.extraPro || 0
  const pick = (box: BoxKey, count: number, p: number, r: number) => {
    const next = annualBoxPlan(box, count, p, r)
    if (next && next.id !== plan.id) onChange(next.id)
  }
  const base = annualBoxPlan(key, n)
  const quantity = (model: BoxKey, value: number) => (
    <div>
      <label htmlFor={'extra-' + model} className="field-label">Additional ONN 4K {model === 'plus' ? 'Plus' : 'Pro'} (+${EXTRA_BOX_PRICES[model]} each)</label>
      <select id={'extra-' + model} value={value} onChange={e => pick(key, n, model === 'plus' ? Number(e.target.value) : extraPlus, model === 'pro' ? Number(e.target.value) : extraPro)}>
        {Array.from({length: MAX_EXTRA_BOXES + 1}, (_, i) => <option key={i} value={i}>{i}</option>)}
      </select>
    </div>
  )
  return (
    <div className="mt-4 space-y-4">
      <div>
        <label htmlFor="box-model" className="field-label">1 · Choose your ONN player</label>
        <select id="box-model" value={key} onChange={e => pick(e.target.value as BoxKey, n, extraPlus, extraPro)}>
          {BOXES.map(b => <option key={b.key} value={b.key}>{b.device}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="box-connections" className="field-label">2 · Choose simultaneous connections</label>
        <select id="box-connections" value={n} onChange={e => pick(key, Number(e.target.value), extraPlus, extraPro)}>
          {[1,2,3,4,5].map(c => <option key={c} value={c}>{c} connection{c > 1 ? 's' : ''} — ${annualBoxPlan(key,c)?.price}</option>)}
        </select>
        <p className="text-xs text-muted mt-2">Includes one streaming box, installation, setup and 12 months of service.</p>
      </div>
      <div>
        <p className="field-label">3 · Additional streaming boxes (optional)</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{quantity('plus',extraPlus)}{quantity('pro',extraPro)}</div>
        <p className="text-xs text-muted mt-2">Subject to stock availability. Additional hardware does not increase simultaneous connections. Contact support to confirm stock before paying.</p>
      </div>
      <div className="rounded-xl p-4" style={{ background: 'rgba(0,0,0,.3)', border: '1px solid rgba(255,255,255,.12)' }}>
        <div className="flex justify-between text-sm"><span className="text-muted">{plan.months === 12 ? 'Annual package' : 'Previous package'}</span><span>${plan.months === 12 ? base?.price : plan.price}</span></div>
        {extraPlus > 0 && <div className="flex justify-between text-sm mt-1"><span>Extra ONN 4K Plus × {extraPlus}</span><span>${extraPlus * EXTRA_BOX_PRICES.plus}</span></div>}
        {extraPro > 0 && <div className="flex justify-between text-sm mt-1"><span>Extra ONN 4K Pro × {extraPro}</span><span>${extraPro * EXTRA_BOX_PRICES.pro}</span></div>}
        <div className="flex justify-between font-bold mt-2 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,.12)' }}><span>Due today</span><span>${plan.price}</span></div>
        {plan.months === 12 && <p className="text-xs text-muted mt-2">After 12 months, renew service only.</p>}
      </div>
    </div>
  )
}
