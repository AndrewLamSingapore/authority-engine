import { useState } from 'react';
import { APP_TEMPLATES, createAppSpec, emptyRecord, upsertRecord, removeRecord, appMetrics, exportApplication } from '../lib/orqevia-creation-engine.mjs';

const control = 'min-h-11 w-full rounded-xl border border-white/20 bg-[#07110f] px-3 py-2 text-base text-white focus-visible:outline-2 focus-visible:outline-emerald-200';
const button = 'min-h-11 rounded-xl border border-emerald-200/40 px-4 py-2 text-sm font-semibold text-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200';
const primary = 'min-h-11 rounded-xl bg-emerald-200 px-4 py-2 font-bold text-[#07110f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200';

function download(spec, rows) {
  const url=URL.createObjectURL(new Blob([exportApplication(spec,rows)],{type:'application/json'}));
  const a=document.createElement('a'); a.href=url; a.download='orqevia-application.json'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function GeneratedApp({spec}) {
  const [rows,setRows]=useState([]);
  const [draft,setDraft]=useState(()=>emptyRecord(spec));
  const [editing,setEditing]=useState(null);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const reset=()=>{setDraft(emptyRecord(spec));setEditing(null);setError('');};
  function submit(event) {
    event.preventDefault();
    try {
      const next=upsertRecord(spec,rows,editing ?? crypto.randomUUID(),draft);
      setRows(next);setNotice(editing?'Record updated.':'Record added.');reset();
    } catch(err) {setError(err.message);}
  }
  return <div className="mt-6 rounded-2xl border border-emerald-200/25 bg-[#07110f] p-4 sm:p-6">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><p className="text-xs uppercase tracking-widest text-emerald-200">Generated from specification · v1</p><h3 className="mt-2 break-words text-2xl font-bold text-white">{spec.title}</h3></div>
      <button className={button} type="button" onClick={()=>download(spec,rows)}>Export app + records (JSON)</button>
    </div>
    <div className="mt-5 grid gap-3 sm:grid-cols-3">{appMetrics(spec,rows).map(metric=><div key={metric.label} className="rounded-xl border border-white/10 bg-white/[.03] p-4"><p className="text-sm text-slate-300">{metric.label}</p><p className="mt-2 text-3xl font-bold tabular-nums text-white">{metric.value.toLocaleString()}</p></div>)}</div>
    <form onSubmit={submit} className="mt-6 rounded-xl border border-white/10 p-4">
      <h4 className="font-semibold text-white">{editing?'Edit':'Add'} {spec.record.toLowerCase()}</h4>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">{spec.fields.map(f=><label key={f.id} className="flex flex-col gap-2 text-sm font-medium text-slate-200">{f.label}{f.type==='boolean'?<input className="h-6 w-6 accent-emerald-200" type="checkbox" checked={draft[f.id]} onChange={e=>setDraft({...draft,[f.id]:e.target.checked})}/>:<input className={control} type={f.type==='integer'?'number':'text'} min={f.type==='integer'?0:undefined} max={f.type==='integer'?1000000000:undefined} step={f.type==='integer'?1:undefined} maxLength={f.type==='text'?200:undefined} required value={draft[f.id]} onChange={e=>setDraft({...draft,[f.id]:f.type==='integer'?(e.target.value===''?'':Number(e.target.value)):e.target.value})}/>}</label>)}</div>
      {error&&<p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
      <div className="mt-4 flex flex-wrap gap-2"><button type="submit" className={primary}>{editing?'Save changes':'Add record'}</button>{editing&&<button type="button" className={button} onClick={reset}>Cancel</button>}</div>
    </form>
    <p role="status" className="mt-3 text-sm text-emerald-200">{notice}</p>
    <div className="mt-4 overflow-x-auto">
      <table className="w-full text-left text-sm text-slate-200"><caption className="mb-3 text-left font-semibold text-white">Records ({rows.length})</caption><thead><tr className="border-b border-white/20">{spec.fields.map(f=><th key={f.id} scope="col" className="p-2">{f.label}</th>)}<th scope="col" className="p-2">Actions</th></tr></thead><tbody>{rows.map(r=><tr key={r.id} className="border-b border-white/10">{spec.fields.map(f=><td key={f.id} className="max-w-48 break-words p-2">{typeof r[f.id]==='boolean'?(r[f.id]?'Yes':'No'):r[f.id]}</td>)}<td className="p-2"><div className="flex flex-wrap gap-2"><button type="button" className={button} onClick={()=>{setEditing(r.id);setDraft(Object.fromEntries(spec.fields.map(f=>[f.id,r[f.id]])));setError('');}}>Edit</button><button type="button" className={button} onClick={()=>{setRows(removeRecord(rows,r.id));if(editing===r.id)reset();setNotice('Record deleted.');}}>Delete</button></div></td></tr>)}</tbody></table>
      {!rows.length&&<p className="mt-3 text-sm text-slate-400">No records yet. Add a sample record to test the application.</p>}
    </div>
    <details className="mt-5 rounded-xl border border-white/10 p-3"><summary className="cursor-pointer font-semibold text-emerald-200">Inspect generated application specification</summary><pre className="mt-3 max-h-64 overflow-auto text-xs text-slate-300">{JSON.stringify(spec,null,2)}</pre></details>
  </div>;
}

export default function OrqeviaCreationStudio() {
  const [template,setTemplate]=useState('inventory');
  const [title,setTitle]=useState('');
  const [instance,setInstance]=useState(null);
  const [error,setError]=useState('');
  const [replace,setReplace]=useState(false);
  function create(event) {
    event.preventDefault();
    if(instance&&!replace){setError('Confirm replacement to clear the current temporary application. Export any records first.');return;}
    try {setInstance({spec:createAppSpec(template,title.trim()||undefined),id:crypto.randomUUID()});setReplace(false);setError('');}
    catch(err){setError(err.message);}
  }
  return <section id="creation-engine" aria-labelledby="creation-engine-title" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 sm:px-8 sm:py-24">
    <p className="eyebrow">Creation Engine · Public prototype</p><h2 id="creation-engine-title" className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">Build a working app. No AI key required.</h2>
    <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">Choose an approved application type. ORQEVIA assembles a real browser-based form, record table and dashboard from a validated specification. No arbitrary code is executed.</p>
    <p className="mt-3 text-sm leading-relaxed text-slate-300">This is a local, temporary prototype. Records are held in this page only and disappear on refresh or replacement. Export before leaving. No customer account, AI call, backend database or public deployment is created. Use synthetic data only.</p>
    <form className="mt-7 rounded-2xl border border-white/10 bg-[#0d1b18] p-4 sm:p-6" onSubmit={create}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">Application type<select className={control} value={template} onChange={e=>setTemplate(e.target.value)}>{APP_TEMPLATES.map(t=><option key={t} value={t}>{createAppSpec(t).title}</option>)}</select></label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">Application name (optional)<input className={control} maxLength={80} value={title} onChange={e=>setTitle(e.target.value)} placeholder={createAppSpec(template).title}/></label>
      </div>
      {instance&&<label className="mt-4 flex items-center gap-2 text-sm text-slate-200"><input type="checkbox" checked={replace} onChange={e=>setReplace(e.target.checked)}/> Replace current application and discard temporary records</label>}
      {error&&<p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
      <button type="submit" className={primary+' mt-5'}>Generate working application</button>
    </form>
    {instance&&<GeneratedApp key={instance.id} spec={instance.spec}/>}
  </section>;
}
