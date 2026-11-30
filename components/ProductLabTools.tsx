'use client';

import { useMemo, useState } from 'react';

const scenarios = [
  { name: 'Activation drop-off', brief: 'New users sign up but few complete their first meaningful action.', prompt: 'How would you improve first-session activation without adding friction?', metric: 'Activation rate', guardrail: 'Time to first value' },
  { name: 'Payment failure spike', brief: 'A payment flow sees a sudden increase in failed transactions.', prompt: 'How would you isolate the cause and restore successful payments?', metric: 'Payment success rate', guardrail: 'Fraud / chargeback rate' },
  { name: 'KYC completion', brief: 'Users begin verification but abandon before approval.', prompt: 'How would you reduce KYC abandonment while preserving compliance?', metric: 'KYC completion rate', guardrail: 'Risk and compliance exceptions' }
];

export default function ProductLabTools(){
  const [scenario,setScenario]=useState(0);
  const [user,setUser]=useState('First-time users');
  const [hypothesis,setHypothesis]=useState('');
  const [solution,setSolution]=useState('');
  const [metric,setMetric]=useState(scenarios[0].metric);
  const [impact,setImpact]=useState(4);
  const [confidence,setConfidence]=useState(3);
  const [effort,setEffort]=useState(2);
  const [decision,setDecision]=useState('');
  const [reason,setReason]=useState('');
  const score=useMemo(()=>((impact*confidence)/Math.max(effort,1)),[impact,confidence,effort]);
  const tier=score>=8?'Prioritise now':score>=4?'Validate next':'Defer or rethink';
  const selectScenario=(i:number)=>{setScenario(i);setMetric(scenarios[i].metric);setHypothesis('');setSolution('');};
  return <div className="lab-interactives">
    <section className="lab-tool" id="product-challenge">
      <div className="lab-tool-heading"><span>01 / PRODUCT CHALLENGE</span><h3>Think in systems.<br/><em>Design with intent.</em></h3><p>Choose a product situation, shape a hypothesis and turn it into a measurable experiment.</p></div>
      <div className="lab-tool-body">
        <label>Choose a scenario</label>
        <div className="lab-scenario-tabs">{scenarios.map((s,i)=><button key={s.name} className={scenario===i?'active':''} onClick={()=>selectScenario(i)}>{String(i+1).padStart(2,'0')} · {s.name}</button>)}</div>
        <div className="lab-scenario-brief"><small>THE SITUATION</small><p>{scenarios[scenario].brief}</p><b>{scenarios[scenario].prompt}</b></div>
        <div className="lab-form-grid"><label>Target user<input value={user} onChange={e=>setUser(e.target.value)} placeholder="Who are you solving for?"/></label><label>Success metric<input value={metric} onChange={e=>setMetric(e.target.value)} placeholder="What should improve?"/></label><label className="wide">Your hypothesis<textarea value={hypothesis} onChange={e=>setHypothesis(e.target.value)} placeholder="We believe that... because..." rows={3}/></label><label className="wide">Proposed experiment<textarea value={solution} onChange={e=>setSolution(e.target.value)} placeholder="What is the smallest useful test?" rows={3}/></label></div>
        <div className="lab-output"><small>EXPERIMENT BRIEF</small><h4>{hypothesis.trim()?'Your working hypothesis':'Your experiment, in one view'}</h4><p><b>Audience:</b> {user||'Not defined'}</p><p><b>Hypothesis:</b> {hypothesis||'Add a hypothesis to make the assumption explicit.'}</p><p><b>Test:</b> {solution||'Describe the smallest experiment that could validate the idea.'}</p><p><b>Primary metric:</b> {metric||'Not defined'} <span>· Guardrail: {scenarios[scenario].guardrail}</span></p></div>
      </div>
    </section>
    <section className="lab-tool" id="decision-studio">
      <div className="lab-tool-heading"><span>02 / DECISION STUDIO</span><h3>Make the trade-off.<br/><em>Show your reasoning.</em></h3><p>Score an initiative by impact, confidence and effort. Use the result as a conversation starter, not an autopilot decision.</p></div>
      <div className="lab-tool-body">
        <label>Decision / initiative<input className="lab-full-input" value={decision} onChange={e=>setDecision(e.target.value)} placeholder="e.g. Simplify the KYC onboarding flow"/></label>
        <div className="lab-score-controls">{[['Impact',impact,setImpact],['Confidence',confidence,setConfidence],['Effort',effort,setEffort]].map(([label,value,setter]:any)=><label key={label}>{label}<strong>{value}<small> / 5</small></strong><input type="range" min="1" max="5" step="1" value={value} onChange={e=>setter(Number(e.target.value))}/><span>{label==='Impact'?'Expected user or business value':label==='Confidence'?'Evidence behind the estimate':'Relative delivery complexity'}</span></label>)}</div>
        <label>Why this score?<textarea className="lab-full-input" rows={3} value={reason} onChange={e=>setReason(e.target.value)} placeholder="Add evidence, assumptions, dependencies or risks..."/></label>
        <div className="lab-decision-result"><div><small>PRIORITY SIGNAL</small><h4>{tier}</h4><p>{decision||'Your initiative will appear here'}</p></div><div className="lab-score-number"><strong>{score.toFixed(1)}</strong><small>IMPACT × CONFIDENCE ÷ EFFORT</small></div></div>
        <div className="lab-score-note"><b>How to read this:</b> 8+ suggests a strong candidate, 4–7.9 merits validation, below 4 may need a smaller scope or stronger evidence. Always consider strategic fit, dependencies and risk alongside the score.</div>
        {reason&&<p className="lab-reason-preview"><b>Your rationale:</b> {reason}</p>}
      </div>
    </section>
  </div>;
}
