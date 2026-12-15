import { useEffect, useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { localizeCreationError, localizeStorageFailure } from '../lib/orqevia-creation-localization.mjs';
import { APP_TEMPLATES, createAppSpec, emptyRecord, upsertRecord, removeRecord, appMetrics, exportApplication, importApplication, MAX_APPLICATION_FILE_BYTES } from '../lib/orqevia-creation-engine.mjs';

import { DEVICE_APPLICATION_KEY, readDeviceApplication, saveDeviceApplication, clearDeviceApplication } from '../lib/orqevia-device-persistence.mjs';

import OrqeviaVersionHistory from './OrqeviaVersionHistory';
import {createHistory} from '../lib/orqevia-version-history.mjs';

function newInstance(application) {
  const id=application.history?.applicationId || crypto.randomUUID();
  return {...application,id,renderId:crypto.randomUUID(),history:application.history||createHistory(id)};
}

function initialDevice() {
  if (typeof window === 'undefined') return {raw:null, application:null, error:''};
  let raw=null;
  try { raw=window.localStorage.getItem(DEVICE_APPLICATION_KEY); return {...readDeviceApplication(window.localStorage),error:''}; }
  catch { return {raw,application:null,error:'Device storage could not be read. Clear the saved copy or export your work before leaving.'}; }
}

const control = 'min-h-11 w-full rounded-xl border border-white/20 bg-[#0b0b0b] px-3 py-2 text-base text-white focus-visible:outline-2 focus-visible:outline-white';
const button = 'min-h-11 rounded-xl border border-white/40 px-4 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
const templateDetails = {
  inventory: {mark:'01', description:'Track stock quantities and low-stock thresholds.', sample:[{name:'Packing boxes',quantity:120,minimum:20},{name:'Packing tape',quantity:8,minimum:10},{name:'Shipping labels',quantity:250,minimum:50}]},
  tasks: {mark:'02', description:'Assign work, monitor progress and record completion.', sample:[{name:'Review shipment',owner:'Demo team',done:false},{name:'Verify stock',owner:'Demo team',done:true}]},
  contacts: {mark:'03', description:'Organise contacts and company information.', sample:[{name:'Demo contact A',company:'Example Logistics',email:'a@example.com'},{name:'Demo contact B',company:'Example Supply',email:'b@example.com'}]},
};
const primary = 'min-h-11 rounded-xl bg-white px-4 py-2 font-bold text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

function download(spec, rows) {
  const url=URL.createObjectURL(new Blob([exportApplication(spec,rows)],{type:'application/json'}));
  const a=document.createElement('a'); a.href=url; a.download='orqevia-application.json'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

const zhCopy = {
  "Generated from specification · v1": "根据规范生成 · v1",
  "Export app + records (JSON)": "导出应用及记录（JSON）",
  "Edit": "编辑",
  "Add": "添加",
  "Item": "物品",
  "Task": "任务",
  "Contact": "联系人",
  "Item name": "物品名称",
  "Quantity": "数量",
  "Low-stock threshold": "低库存阈值",
  "Task name": "任务名称",
  "Owner": "负责人",
  "Completed": "已完成",
  "Name": "姓名",
  "Company": "公司",
  "Email": "邮箱",
  "Items": "物品",
  "Units on hand": "当前库存数量",
  "Low stock": "低库存",
  "Tasks": "任务",
  "Open": "待处理",
  "Contacts": "联系人",
  "Companies": "公司",
  "Inventory manager": "库存管理",
  "Task tracker": "任务跟踪",
  "Contact directory": "联系人目录",
  "Track stock quantities and low-stock thresholds.": "跟踪库存数量及低库存阈值。",
  "Assign work, monitor progress and record completion.": "分配任务、跟踪进度及记录完成情况。",
  "Organise contacts and company information.": "整理联系人及公司信息。",
  "Save changes": "保存修改",
  "Add record": "添加记录",
  "Cancel": "取消",
  "Search records": "搜索记录",
  "Find a record…": "查找记录…",
  "Load sample data": "加载示例数据",
  "Records": "记录",
  "Actions": "操作",
  "Yes": "是",
  "No": "否",
  "Delete": "删除",
  "No records yet. Add your first record or load synthetic sample data.": "暂无记录。添加首条记录或加载合成示例数据。",
  "No matching records. Try another search.": "没有匹配记录，请尝试其他关键词。",
  "No records yet. Add a record or load sample data.": "暂无记录。添加记录或加载示例数据。",
  "Inspect generated application specification": "查看生成的应用规范（JSON）",
  "Creation Engine · Public prototype": "应用创建引擎 · 公开原型",
  "Build a working app. No AI key required.": "创建可运行的应用，无需 AI 密钥。",
  "Choose an approved application type. ORQEVIA assembles a real browser-based form, record table and dashboard from a validated specification. No arbitrary code is executed.": "选择预设应用类型。ORQEVIA 根据经过验证的规范生成可在浏览器运行的表单、记录表与仪表板，不执行任意代码。",
  "This local prototype can save your application and committed record changes in this browser if you opt in. Otherwise records disappear on refresh. Device storage and JSON exports are unencrypted; use synthetic data only. Browser storage can be cleared and does not synchronize across devices. Export a backup. No customer account, AI call, backend database or hosted application is created.": "此本地原型可在您主动选择保存后，将应用及已提交记录保存在当前浏览器。否则刷新后记录将消失。本地存储和 JSON 导出未加密，请仅使用合成数据。浏览器存储可能被清除，且不会跨设备同步，请导出备份。本工具不创建客户账号、不调用 AI、不使用后端数据库或托管应用。",
  "01 · Choose an application type": "01 · 选择应用类型",
  "02 · Application name (optional)": "02 · 应用名称（选填）",
  "Replace current application and discard temporary records": "替换当前应用并丢弃临时记录",
  "Generate working application": "生成可运行应用",
  "Restore saved application": "恢复已保存应用",
  "Validating saved application…": "正在验证已保存应用…",
  "Device persistence": "本地设备保存",
  "One saved application in this browser. Use one editing tab. Only committed records and checkpoints are saved.": "当前浏览器仅保存一个应用。请使用单个编辑标签页，仅保存已提交记录及检查点。",
  "Save on this device": "保存在此设备",
  "Confirm removal of saved copy": "确认删除已保存副本",
  "Remove saved copy": "删除保存副本",
  "Current application": "当前应用",
  "Record deleted.": "记录已删除。",
  "Synthetic example records loaded.": "已加载合成示例记录。",
  "Record updated.": "记录已更新。",
  "Record added.": "记录已添加。",
  "Device storage could not be read. Clear the saved copy or export your work before leaving.": "无法读取设备存储。离开前请清除保存副本或导出当前工作。",
  "Saved application recovered from this browser.": "已从当前浏览器恢复保存的应用。",
  "Not saved on this device.": "尚未保存在此设备。",
  "Saved on this device. Committed changes will be saved automatically.": "已保存在此设备，后续提交的修改将自动保存。",
  "Saved copy removed from this browser. Current work remains open but is not saved.": "已删除浏览器中的保存副本，当前工作仍处于打开状态但未保存。",
  "Saved copy changed in another tab. Export your work and reload before saving again.": "保存副本已在其他标签页修改。请导出当前工作并重新加载后再保存。",
  "Confirm replacement and export your current records before restoring.": "恢复前请确认替换并导出当前记录。",
  "Application file exceeds the 512 KiB limit.": "应用文件超过 512 KiB 限制。",
  "Application and records restored from your local file.": "已从本地文件恢复应用及记录。",
  "Confirm replacement to clear the current temporary application. Export any records first.": "请确认替换当前临时应用，并先导出记录。",
  "New application created.": "已创建新应用。",
  "Device copy exceeds its size limit.": "设备保存副本超过大小限制。",
  "Saved checkpoint template mismatch.": "保存的检查点模板不匹配。",
  "Device save could not be verified.": "无法验证设备保存结果。",
  "Device removal could not be verified.": "无法验证设备删除结果。"
};
const translate = (zh,value) => zh ? (Object.hasOwn(zhCopy,value) ? zhCopy[value] : value) : value;

function GeneratedApp({spec,rows,setRows,zh}) {
  const tr = value => translate(zh,value);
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
  return <div className="mt-6 rounded-2xl border border-white/25 bg-[#0b0b0b] p-4 sm:p-6">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><p className="text-xs uppercase tracking-widest text-white">{tr("Generated from specification · v1")}</p><h3 ref={heading} tabIndex={-1} className="mt-2 break-words text-2xl font-bold text-white focus-visible:outline-2 focus-visible:outline-white">{spec.title === createAppSpec(spec.template).title ? tr(spec.title) : spec.title}</h3></div>
      <button className={button} type="button" onClick={()=>download(spec,rows)}>{tr("Export app + records (JSON)")}</button>
    </div>
    <div className="mt-5 grid gap-3 sm:grid-cols-3">{appMetrics(spec,rows).map(metric=><div key={tr(metric.label)} className="rounded-xl border border-white/10 bg-white/[.03] p-4"><p className="text-sm text-neutral-300">{metric.label}</p><p className="mt-2 text-3xl font-bold tabular-nums text-white">{metric.value.toLocaleString()}</p></div>)}</div>
    <form onSubmit={submit} className="mt-6 rounded-xl border border-white/10 p-4">
      <h4 ref={formHeading} tabIndex={-1} className="font-semibold text-white focus-visible:outline-2 focus-visible:outline-white">{zh ? tr(editing?'Edit':'Add')+tr(spec.record) : (editing?'Edit':'Add')+' '+spec.record.toLowerCase()}</h4>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">{spec.fields.map(f=><label key={f.id} className="flex flex-col gap-2 text-sm font-medium text-neutral-300">{tr(f.label)}{f.type==='boolean'?<input className="h-6 w-6 accent-white" type="checkbox" checked={draft[f.id]} onChange={e=>setDraft({...draft,[f.id]:e.target.checked})}/>:<input className={control} type={f.type==='integer'?'number':'text'} min={f.type==='integer'?0:undefined} max={f.type==='integer'?1000000000:undefined} step={f.type==='integer'?1:undefined} maxLength={f.type==='text'?200:undefined} required value={draft[f.id]} onChange={e=>setDraft({...draft,[f.id]:f.type==='integer'?(e.target.value===''?'':Number(e.target.value)):e.target.value})}/>}</label>)}</div>
      {error&&<p role="alert" className="mt-3 text-sm text-white">{zh && tr(error) === error ? localizeCreationError(error,zh) : tr(error)}</p>}
      <div className="mt-4 flex flex-wrap gap-2"><button type="submit" className={primary}>{tr(editing?'Save changes':'Add record')}</button>{editing&&<button type="button" className={button} onClick={reset}>{tr("Cancel")}</button>}</div>
    </form>
    <p role="status" className="mt-3 text-sm text-white">{tr(notice)}</p>
    <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-white/10 pt-5"><label className="flex min-w-0 flex-1 flex-col gap-2 text-sm font-medium text-neutral-300">{tr("Search records")}<input type="search" className={control} value={query} onChange={e=>setQuery(e.target.value)} placeholder={tr("Find a record…")}/></label>{!rows.length&&<button type="button" className={button} onClick={loadSamples}>{tr("Load sample data")}</button>}</div>
    <div className="mt-4 hidden overflow-x-auto sm:block">
      <table className="w-full text-left text-sm text-neutral-300"><caption className="mb-3 text-left font-semibold text-white">{zh ? `记录（${visibleRows.length}/${rows.length}）` : `Records (${visibleRows.length} of ${rows.length})`}</caption><thead><tr className="border-b border-white/20">{spec.fields.map(f=><th key={f.id} scope="col" className="p-2">{tr(f.label)}</th>)}<th scope="col" className="p-2">{tr("Actions")}</th></tr></thead><tbody>{visibleRows.map(r=><tr key={r.id} className="border-b border-white/10">{spec.fields.map(f=><td key={f.id} className="max-w-48 break-words p-2">{typeof r[f.id]==='boolean'?tr(r[f.id]?'Yes':'No'):r[f.id]}</td>)}<td className="p-2"><div className="flex flex-wrap gap-2"><button type="button" className={button} aria-label={tr('Edit')+' '+r[spec.fields[0].id]} onClick={()=>editRecord(r)}>{tr("Edit")}</button><button type="button" className={button} aria-label={tr('Delete')+' '+r[spec.fields[0].id]} onClick={()=>deleteRecord(r)}>{tr("Delete")}</button></div></td></tr>)}</tbody></table>
      {!rows.length&&<p className="mt-3 text-sm text-neutral-300">{tr("No records yet. Add your first record or load synthetic sample data.")}</p>}{rows.length>0&&visibleRows.length===0&&<p className="mt-3 text-sm text-neutral-300">{tr("No matching records. Try another search.")}</p>}
    </div>
    <div className="mt-4 space-y-3 sm:hidden" aria-label={tr("Records")}>
      <p className="text-sm font-semibold text-white">{zh ? `记录（${visibleRows.length}/${rows.length}）` : `Records (${visibleRows.length} of ${rows.length})`}</p>
      {visibleRows.map(r=><article key={r.id} className="min-w-0 rounded-xl border border-white/15 p-4">
        <h4 className="break-words font-bold text-white">{r[spec.fields[0].id]}</h4>
        <dl className="mt-3 space-y-2">{spec.fields.slice(1).map(f=><div key={f.id} className="flex flex-wrap justify-between gap-2 text-sm"><dt className="text-neutral-300">{tr(f.label)}</dt><dd className="min-w-0 break-all text-neutral-300">{typeof r[f.id]==='boolean'?tr(r[f.id]?'Yes':'No'):r[f.id]}</dd></div>)}</dl>
        <div className="mt-4 flex flex-wrap gap-2"><button type="button" className={button} aria-label={tr('Edit')+' '+r[spec.fields[0].id]} onClick={()=>editRecord(r)}>{tr("Edit")}</button><button type="button" className={button} aria-label={tr('Delete')+' '+r[spec.fields[0].id]} onClick={()=>deleteRecord(r)}>{tr("Delete")}</button></div>
      </article>)}
      {!rows.length&&<p className="text-sm text-neutral-300">{tr("No records yet. Add a record or load sample data.")}</p>}{rows.length>0&&!visibleRows.length&&<p className="text-sm text-neutral-300">{tr("No matching records. Try another search.")}</p>}
    </div>
    <details className="mt-5 rounded-xl border border-white/10 p-3"><summary className="cursor-pointer font-semibold text-white">{tr("Inspect generated application specification")}</summary><pre className="mt-3 max-h-64 overflow-auto text-xs text-neutral-300">{JSON.stringify(spec,null,2)}</pre></details>
  </div>;
}

export default function OrqeviaCreationStudio() {
  const {lang} = useOutletContext();
  const zh = lang === 'zh';
  const tr = value => translate(zh,value);
  const [device]=useState(initialDevice);
  const expected=useRef(device.raw);
  const [hasSavedCopy,setHasSavedCopy]=useState(device.raw!==null);
  const [autosave,setAutosave]=useState(Boolean(device.application));
  const [storageNotice,setStorageNotice]=useState(device.error || (device.application?'Saved application recovered from this browser.':'Not saved on this device.'));
  const [storageError,setStorageError]=useState(Boolean(device.error));
  const [confirmClear,setConfirmClear]=useState(false);
  const [template,setTemplate]=useState(device.application?.spec.template || 'inventory');
  const [title,setTitle]=useState(device.application?.spec.title || '');
  const [instance,setInstance]=useState(()=>device.application?newInstance(device.application):null);
  const [error,setError]=useState('');
  const [replace,setReplace]=useState(false);
  const [restoring,setRestoring]=useState(false);
  const [historyBusy,setHistoryBusy]=useState(false);
  const locked=restoring||historyBusy;
  const [notice,setNotice]=useState('');
  function persist(next) {
    try {
      expected.current=saveDeviceApplication(window.localStorage,expected.current,next.spec,next.records,next.history);
      setStorageNotice('Saved on this device. Committed changes will be saved automatically.');
      setHasSavedCopy(true);setStorageError(false);setAutosave(true);
    } catch (err) {
      setStorageError(true);setAutosave(false);
      setStorageNotice('Not saved on this device. '+err.message+' Export your current work.');
    }
  }
  function apply(next) {
    setInstance(next);
    if(autosave)persist(next);
  }
  function clearSaved() {
    if(!confirmClear)return;
    try {
      clearDeviceApplication(window.localStorage,expected.current);
      expected.current=null;setHasSavedCopy(false);setAutosave(false);setStorageError(false);setConfirmClear(false);
      setStorageNotice('Saved copy removed from this browser. Current work remains open but is not saved.');
    } catch(err) {setStorageError(true);setAutosave(false);setStorageNotice('Saved copy was not cleared. '+err.message);}
  }
  useEffect(()=>{
    function onStorage(event) {
      if((event.key===DEVICE_APPLICATION_KEY||event.key===null)&&event.newValue!==expected.current){
        setAutosave(false);setStorageError(true);
        setStorageNotice('Saved copy changed in another tab. Export your work and reload before saving again.');
      }
    }
    window.addEventListener('storage',onStorage);
    return ()=>window.removeEventListener('storage',onStorage);
  },[]);
  async function restore(event) {
    const file=event.target.files?.[0]; event.target.value='';
    if(!file||locked)return;
    if(instance&&!replace){setError('Confirm replacement and export your current records before restoring.');return;}
    if(file.size>MAX_APPLICATION_FILE_BYTES){setError('Application file exceeds the 512 KiB limit.');return;}
    setRestoring(true);setReplace(false);setError('');setNotice('');
    try {const recovered=importApplication(await file.text());apply(newInstance(recovered));setTemplate(recovered.spec.template);setTitle(recovered.spec.title);setReplace(false);setNotice('Application and records restored from your local file.');}
    catch(err){setError(err.message);}
    finally{setRestoring(false);}
  }
  function create(event) {
    event.preventDefault();
    if(locked)return;
    if(instance&&!replace){setError('Confirm replacement to clear the current temporary application. Export any records first.');return;}
    try {apply(newInstance({spec:createAppSpec(template,title.trim()||undefined),records:[]}));setReplace(false);setError('');setNotice('New application created.');}
    catch(err){setError(err.message);}
  }
  return <section id="creation-engine" aria-labelledby="creation-engine-title" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 sm:px-8 sm:py-24">
    <p className="eyebrow">{tr("Creation Engine · Public prototype")}</p><h2 id="creation-engine-title" className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">{tr("Build a working app. No AI key required.")}</h2>
    <p className="mt-4 max-w-3xl text-lg leading-relaxed text-neutral-300">{tr("Choose an approved application type. ORQEVIA assembles a real browser-based form, record table and dashboard from a validated specification. No arbitrary code is executed.")}</p>
    <p className="mt-3 text-sm leading-relaxed text-neutral-300">{tr("This local prototype can save your application and committed record changes in this browser if you opt in. Otherwise records disappear on refresh. Device storage and JSON exports are unencrypted; use synthetic data only. Browser storage can be cleared and does not synchronize across devices. Export a backup. No customer account, AI call, backend database or hosted application is created.")}</p>
    <form className="mt-7 rounded-2xl border border-white/10 bg-[#0b0b0b] p-4 sm:p-6" onSubmit={create}>
      <fieldset disabled={locked} className="grid gap-3 sm:grid-cols-3"><legend className="mb-3 text-sm font-semibold text-neutral-300">{tr("01 · Choose an application type")}</legend>{APP_TEMPLATES.map(t=><label key={t} className={`relative flex min-h-36 cursor-pointer flex-col gap-2 rounded-2xl border p-4 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-white ${template===t?'border-white bg-white/10':'border-white/15 bg-white/[.03] hover:border-white/60'}`}><span className="flex items-center justify-between text-sm font-bold tracking-wide text-white">{templateDetails[t].mark}<input type="radio" name="app-template" value={t} checked={template===t} onChange={()=>setTemplate(t)} className="h-5 w-5 accent-white"/></span><span className="text-lg font-bold text-white">{tr(createAppSpec(t).title)}</span><span className="text-sm leading-relaxed text-neutral-300">{tr(templateDetails[t].description)}</span></label>)}</fieldset>
      <div className="mt-5 max-w-lg">
        <label className="flex flex-col gap-2 text-sm font-medium text-neutral-300">{tr("02 · Application name (optional)")}<input disabled={locked} className={control} maxLength={80} value={title} onChange={e=>setTitle(e.target.value)} placeholder={tr(createAppSpec(template).title)}/></label>
      </div>
      {instance&&<label className="mt-4 flex items-center gap-2 text-sm text-neutral-300"><input type="checkbox" disabled={locked} checked={replace} onChange={e=>setReplace(e.target.checked)}/> {tr("Replace current application and discard temporary records")}</label>}
      {error&&<p role="alert" className="mt-3 text-sm text-white">{zh && tr(error) === error ? localizeCreationError(error,zh) : tr(error)}</p>}
      <div className="mt-5 flex flex-wrap items-center gap-3"><button type="submit" disabled={locked} className={primary+' disabled:opacity-50'}>{tr("Generate working application")}</button><label className="flex flex-col gap-1 text-sm font-semibold text-neutral-300">{tr("Restore saved application")}<input type="file" accept=".json,application/json" disabled={locked} onChange={restore} className="max-w-full text-sm text-neutral-300 file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:font-semibold file:text-white focus-visible:outline-2 focus-visible:outline-white"/></label></div><p role="status" className="mt-3 text-sm text-white">{tr(restoring?'Validating saved application…':notice)}</p>
    </form>
    <section aria-label={tr("Device persistence")} className="mt-5 rounded-2xl border border-white/20 bg-[#0b0b0b] p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h3 className="font-semibold text-white">{tr("Device persistence")}</h3><p className="mt-2 text-sm text-neutral-300">{tr("One saved application in this browser. Use one editing tab. Only committed records and checkpoints are saved.")}</p></div>
        <button type="button" className={button} disabled={!instance||locked||autosave||(storageError&&hasSavedCopy)} onClick={()=>persist(instance)}>{tr("Save on this device")}</button>
      </div>
      <p role={storageError?'alert':'status'} className="mt-3 break-words text-sm text-white">{localizeStorageFailure(tr(storageNotice),zh)}</p>
      {(autosave||hasSavedCopy||storageError)&&<div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-neutral-300"><input type="checkbox" checked={confirmClear} disabled={locked} onChange={e=>setConfirmClear(e.target.checked)}/> {tr("Confirm removal of saved copy")}</label>
        <button type="button" className={button} disabled={!confirmClear||locked} onClick={clearSaved}>{tr("Remove saved copy")}</button>
      </div>}
    </section>
    {instance&&<OrqeviaVersionHistory key={instance.id} instance={instance} apply={apply} disabled={restoring} onBusy={setHistoryBusy} zh={zh}/>}
    {instance&&<fieldset disabled={locked} className="min-w-0 border-0 p-0" aria-label={tr("Current application")} aria-busy={locked}><GeneratedApp key={instance.renderId} spec={instance.spec} rows={instance.records} zh={zh} setRows={records=>apply({...instance,records})}/></fieldset>}
  </section>;
}
