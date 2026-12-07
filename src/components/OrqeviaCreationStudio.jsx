import { useEffect, useRef, useState } from 'react';
import { APP_TEMPLATES, createAppSpec, emptyRecord, upsertRecord, removeRecord, appMetrics, exportApplication, importApplication, MAX_APPLICATION_FILE_BYTES } from '../lib/orqevia-creation-engine.mjs';

const control = 'min-h-11 w-full rounded-xl border border-white/20 bg-[#07110f] px-3 py-2 text-base text-white focus-visible:outline-2 focus-visible:outline-emerald-200';
const button = 'min-h-11 rounded-xl border border-emerald-200/40 px-4 py-2 text-sm font-semibold text-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200';
const templateDetails = {
  inventory: {mark:'01', description:'Track stock quantities and low-stock thresholds.', sample:[{name:'Packing boxes',quantity:120,minimum:20},{name:'Packing tape',quantity:8,minimum:10},{name:'Shipping labels',quantity:250,minimum:50}]},
  tasks: {mark:'02', description:'Assign work, monitor progress and record completion.', sample:[{name:'Review shipment',owner:'Demo team',done:false},{name:'Verify stock',owner:'Demo team',done:true}]},
  contacts: {mark:'03', description:'Organise contacts and company information.', sample:[{name:'Demo contact A',company:'Example Logistics',email:'a@example.com'},{name:'Demo contact B',company:'Example Supply',email:'b@example.com'}]},
};
const primary = 'min-h-11 rounded-xl bg-emerald-200 px-4 py-2 font-bold text-[#07110f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200';

function download(spec, rows) {
  const url=URL.createObjectURL(new Blob([exportApplication(spec,rows)],{type:'application/json'}));
  const a=document.createElement('a'); a.href=url; a.download='orqevia-application.json'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function GeneratedApp({spec,initialRows}) {
  const [rows,setRows]=useState(()=>initialRows);
  const [draft,setDraft]=useState(()=>emptyRecord(spec));
  const [editing,setEditing]=useState(null);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [query,setQuery]=useState('');
  const heading=useRef(null);
  const formHeading=useRef(null);
  const visibleRows=rows.filter(row=>spec.fields.some(f=>String(row[f.id]).toLowerCase().includes(query.trim().toLowerCase())));
  useEffect(()=>{heading.current?.focus({preventScroll:true});},[]);
  function editRecord(row){setEditing(row.id);setDraft(Object.fromEntries(spec.fields.map(f=>[f.id,row[f.id]])));setError('');formHeading.current?.focus();}
  function deleteRecord(row){setRows(removeRecord(rows,row.id));if(editing===row.id)reset();setNotice('Record deleted.');}
  function loadSamples(){if(rows.length)return;try{const next=templateDetails[spec.template].sample.reduce((all,row)=>upsertRecord(spec,all,crypto.randomUUID(),row),[]);setRows(next);setQuery('');setNotice('Synthetic example records loaded.');}catch(err){setError(err.message);}}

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
      <div><p className="text-xs uppercase tracking-widest text-emerald-200">Generated from specification · v1</p><h3 ref={heading} tabIndex={-1} className="mt-2 break-words text-2xl font-bold text-white focus-visible:outline-2 focus-visible:outline-emerald-200">{spec.title}</h3></div>
      <button className={button} type="button" onClick={()=>download(spec,rows)}>Export app + records (JSON)</button>
    </div>
    <div className="mt-5 grid gap-3 sm:grid-cols-3">{appMetrics(spec,rows).map(metric=><div key={metric.label} className="rounded-xl border border-white/10 bg-white/[.03] p-4"><p className="text-sm text-slate-300">{metric.label}</p><p className="mt-2 text-3xl font-bold tabular-nums text-white">{metric.value.toLocaleString()}</p></div>)}</div>
    <form onSubmit={submit} className="mt-6 rounded-xl border border-white/10 p-4">
      <h4 ref={formHeading} tabIndex={-1} className="font-semibold text-white focus-visible:outline-2 focus-visible:outline-emerald-200">{editing?'Edit':'Add'} {spec.record.toLowerCase()}</h4>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">{spec.fields.map(f=><label key={f.id} className="flex flex-col gap-2 text-sm font-medium text-slate-200">{f.label}{f.type==='boolean'?<input className="h-6 w-6 accent-emerald-200" type="checkbox" checked={draft[f.id]} onChange={e=>setDraft({...draft,[f.id]:e.target.checked})}/>:<input className={control} type={f.type==='integer'?'number':'text'} min={f.type==='integer'?0:undefined} max={f.type==='integer'?1000000000:undefined} step={f.type==='integer'?1:undefined} maxLength={f.type==='text'?200:undefined} required value={draft[f.id]} onChange={e=>setDraft({...draft,[f.id]:f.type==='integer'?(e.target.value===''?'':Number(e.target.value)):e.target.value})}/>}</label>)}</div>
      {error&&<p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
      <div className="mt-4 flex flex-wrap gap-2"><button type="submit" className={primary}>{editing?'Save changes':'Add record'}</button>{editing&&<button type="button" className={button} onClick={reset}>Cancel</button>}</div>
    </form>
    <p role="status" className="mt-3 text-sm text-emerald-200">{notice}</p>
    <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-white/10 pt-5"><label className="flex min-w-0 flex-1 flex-col gap-2 text-sm font-medium text-slate-200">Search records<input type="search" className={control} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a record…"/></label>{!rows.length&&<button type="button" className={button} onClick={loadSamples}>Load sample data</button>}</div>
    <div className="mt-4 hidden overflow-x-auto sm:block">
      <table className="w-full text-left text-sm text-slate-200"><caption className="mb-3 text-left font-semibold text-white">Records ({visibleRows.length} of {rows.length})</caption><thead><tr className="border-b border-white/20">{spec.fields.map(f=><th key={f.id} scope="col" className="p-2">{f.label}</th>)}<th scope="col" className="p-2">Actions</th></tr></thead><tbody>{visibleRows.map(r=><tr key={r.id} className="border-b border-white/10">{spec.fields.map(f=><td key={f.id} className="max-w-48 break-words p-2">{typeof r[f.id]==='boolean'?(r[f.id]?'Yes':'No'):r[f.id]}</td>)}<td className="p-2"><div className="flex flex-wrap gap-2"><button type="button" className={button} aria-label={'Edit '+r[spec.fields[0].id]} onClick={()=>editRecord(r)}>Edit</button><button type="button" className={button} aria-label={'Delete '+r[spec.fields[0].id]} onClick={()=>deleteRecord(r)}>Delete</button></div></td></tr>)}</tbody></table>
      {!rows.length&&<p className="mt-3 text-sm text-slate-400">No records yet. Add your first record or load synthetic sample data.</p>}{rows.length>0&&visibleRows.length===0&&<p className="mt-3 text-sm text-slate-300">No matching records. Try another search.</p>}
    </div>
    <div className="mt-4 space-y-3 sm:hidden" aria-label="Records">
      <p className="text-sm font-semibold text-white">Records ({visibleRows.length} of {rows.length})</p>
      {visibleRows.map(r=><article key={r.id} className="min-w-0 rounded-xl border border-white/15 p-4">
        <h4 className="break-words font-bold text-white">{r[spec.fields[0].id]}</h4>
        <dl className="mt-3 space-y-2">{spec.fields.slice(1).map(f=><div key={f.id} className="flex flex-wrap justify-between gap-2 text-sm"><dt className="text-slate-400">{f.label}</dt><dd className="min-w-0 break-all text-slate-200">{typeof r[f.id]==='boolean'?(r[f.id]?'Yes':'No'):r[f.id]}</dd></div>)}</dl>
        <div className="mt-4 flex flex-wrap gap-2"><button type="button" className={button} aria-label={'Edit '+r[spec.fields[0].id]} onClick={()=>editRecord(r)}>Edit</button><button type="button" className={button} aria-label={'Delete '+r[spec.fields[0].id]} onClick={()=>deleteRecord(r)}>Delete</button></div>
      </article>)}
      {!rows.length&&<p className="text-sm text-slate-400">No records yet. Add a record or load sample data.</p>}{rows.length>0&&!visibleRows.length&&<p className="text-sm text-slate-300">No matching records. Try another search.</p>}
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
  const [restoring,setRestoring]=useState(false);
  const [notice,setNotice]=useState('');
  async function restore(event) {
    const file=event.target.files?.[0]; event.target.value='';
    if(!file||restoring)return;
    if(instance&&!replace){setError('Confirm replacement and export your current records before restoring.');return;}
    if(file.size>MAX_APPLICATION_FILE_BYTES){setError('Application file exceeds the 512 KiB limit.');return;}
    setRestoring(true);setReplace(false);setError('');setNotice('');
    try {const recovered=importApplication(await file.text());setInstance({...recovered,id:crypto.randomUUID()});setTemplate(recovered.spec.template);setTitle(recovered.spec.title);setReplace(false);setNotice('Application and records restored from your local file.');}
    catch(err){setError(err.message);}
    finally{setRestoring(false);}
  }
  function create(event) {
    event.preventDefault();
    if(restoring)return;
    if(instance&&!replace){setError('Confirm replacement to clear the current temporary application. Export any records first.');return;}
    try {setInstance({spec:createAppSpec(template,title.trim()||undefined),records:[],id:crypto.randomUUID()});setReplace(false);setError('');setNotice('New application created.');}
    catch(err){setError(err.message);}
  }
  return <section id="creation-engine" aria-labelledby="creation-engine-title" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 sm:px-8 sm:py-24">
    <p className="eyebrow">Creation Engine · Public prototype</p><h2 id="creation-engine-title" className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">Build a working app. No AI key required.</h2>
    <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">Choose an approved application type. ORQEVIA assembles a real browser-based form, record table and dashboard from a validated specification. No arbitrary code is executed.</p>
    <p className="mt-3 text-sm leading-relaxed text-slate-300">This is a local, temporary prototype. Records are held in this page only and disappear on refresh or replacement. Export before leaving, then restore the saved JSON file when you return. Saved JSON files are not encrypted. No customer account, AI call, backend database or public deployment is created. Use synthetic data only.</p>
    <form className="mt-7 rounded-2xl border border-white/10 bg-[#0d1b18] p-4 sm:p-6" onSubmit={create}>
      <fieldset disabled={restoring} className="grid gap-3 sm:grid-cols-3"><legend className="mb-3 text-sm font-semibold text-slate-200">01 · Choose an application type</legend>{APP_TEMPLATES.map(t=><label key={t} className={`relative flex min-h-36 cursor-pointer flex-col gap-2 rounded-2xl border p-4 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-emerald-200 ${template===t?'border-emerald-200 bg-emerald-200/10':'border-white/15 bg-white/[.03] hover:border-emerald-200/60'}`}><span className="flex items-center justify-between text-xs font-bold tracking-widest text-emerald-200">{templateDetails[t].mark}<input type="radio" name="app-template" value={t} checked={template===t} onChange={()=>setTemplate(t)} className="h-5 w-5 accent-emerald-200"/></span><span className="text-lg font-bold text-white">{createAppSpec(t).title}</span><span className="text-sm leading-relaxed text-slate-300">{templateDetails[t].description}</span></label>)}</fieldset>
      <div className="mt-5 max-w-lg">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">02 · Application name (optional)<input disabled={restoring} className={control} maxLength={80} value={title} onChange={e=>setTitle(e.target.value)} placeholder={createAppSpec(template).title}/></label>
      </div>
      {instance&&<label className="mt-4 flex items-center gap-2 text-sm text-slate-200"><input type="checkbox" disabled={restoring} checked={replace} onChange={e=>setReplace(e.target.checked)}/> Replace current application and discard temporary records</label>}
      {error&&<p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
      <div className="mt-5 flex flex-wrap items-center gap-3"><button type="submit" disabled={restoring} className={primary+' disabled:opacity-50'}>Generate working application</button><label className="flex flex-col gap-1 text-sm font-semibold text-slate-200">Restore saved application<input type="file" accept=".json,application/json" disabled={restoring} onChange={restore} className="max-w-full text-sm text-slate-300 file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:font-semibold file:text-white focus-visible:outline-2 focus-visible:outline-emerald-200"/></label></div><p role="status" className="mt-3 text-sm text-emerald-200">{restoring?'Validating saved application…':notice}</p>
    </form>
    {instance&&<fieldset disabled={restoring} className="min-w-0 border-0 p-0" aria-label="Current application" aria-busy={restoring}><GeneratedApp key={instance.id} spec={instance.spec} initialRows={instance.records}/></fieldset>}
  </section>;
}
