import {useState} from 'react';
import {localizeCreationError} from '../lib/orqevia-creation-localization.mjs';
import {addCheckpoint,deleteCheckpoint,exportHistory,importHistory,restoreCheckpoint,MAX_VERSIONS,MAX_HISTORY_BYTES} from '../lib/orqevia-version-history.mjs';

const button='min-h-11 rounded-xl border border-white/40 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50';
const field='min-h-11 min-w-0 rounded-xl border border-white/20 bg-[#0b0b0b] px-3 py-2 text-white';

const zhCopy = {
  "Version history": "版本历史",
  "Checkpoint name": "检查点名称",
  "Create checkpoint": "创建检查点",
  "Select checkpoint": "选择检查点",
  "Choose a checkpoint": "请选择检查点",
  "Confirm checkpoint restore, deletion or archive replacement": "确认恢复、删除检查点或替换版本存档",
  "Restore checkpoint": "恢复检查点",
  "Delete checkpoint": "删除检查点",
  "Export version archive": "导出版本存档",
  "Import version archive": "导入版本存档",
  "Validating archive…": "正在验证存档…",
  "Checkpoint created.": "已创建检查点。",
  "Checkpoint restored. Earlier checkpoints are unchanged.": "已恢复检查点，较早的检查点保持不变。",
  "Checkpoint deleted.": "已删除检查点。",
  "Version archive exported.": "已导出版本存档。",
  "Version archive exceeds the 5 MiB limit.": "版本存档超过 5 MiB 限制。",
  "Checkpoint template mismatch.": "检查点模板不匹配。",
  "Version archive imported. Current records unchanged.": "已导入版本存档，当前记录保持不变。"
};
export default function OrqeviaVersionHistory({instance,apply,disabled,onBusy,zh=false}) {
  const tr = value => zh && Object.hasOwn(zhCopy,value) ? zhCopy[value] : value;
  const [label,setLabel]=useState('');
  const [selected,setSelected]=useState('');
  const [confirm,setConfirm]=useState(false);
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState('');
  const [error,setError]=useState('');
  const {history,spec,records}=instance;
  const selectedVersion=history.versions.find(v=>v.id===selected);
  function act(operation,message){
    setError('');setNotice('');
    try{operation();setNotice(message);setConfirm(false);}
    catch(err){setError(err.message);}
  }
  function checkpoint(){
    act(()=>{
      const id=crypto.randomUUID();
      const next=addCheckpoint(history,{id,label:label.trim()||'Version '+(history.versions.length+1),createdAt:new Date().toISOString(),spec,records});
      apply({...instance,history:next});setSelected(id);setLabel('');
    },'Checkpoint created.');
  }
  function restore(){
    if(!confirm||!selectedVersion)return;
    act(()=>{
      const recovered=restoreCheckpoint(history,selected);
      apply({...instance,...recovered,renderId:crypto.randomUUID()});
    },'Checkpoint restored. Earlier checkpoints are unchanged.');
  }
  function remove(){
    if(!confirm||!selectedVersion)return;
    act(()=>{apply({...instance,history:deleteCheckpoint(history,selected)});setSelected('');},'Checkpoint deleted.');
  }
  function download(){
    act(()=>{
      const url=URL.createObjectURL(new Blob([exportHistory(history)],{type:'application/json'}));
      const link=document.createElement('a');link.href=url;link.download='orqevia-version-history.json';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    },'Version archive exported.');
  }
  async function importArchive(event){
    const file=event.target.files?.[0];event.target.value='';
    if(!file||!confirm||busy||disabled)return;
    setError('');setNotice('');setBusy(true);onBusy(true);setConfirm(false);
    try{
      if(file.size>MAX_HISTORY_BYTES)throw Error('Version archive exceeds the 5 MiB limit.');
      const recovered=importHistory(await file.text());
      if(recovered.versions.some(v=>v.application.spec.template!==spec.template))throw Error('Checkpoint template mismatch.');
      apply({...instance,history:{...recovered,applicationId:history.applicationId}});
      setSelected('');setNotice('Version archive imported. Current records unchanged.');
    }catch(err){setError(err.message);}
    finally{setBusy(false);onBusy(false);}
  }
  return <fieldset disabled={disabled||busy} className="mt-5 min-w-0 rounded-2xl border border-white/20 bg-[#0b0b0b] p-4 sm:p-6">
    <legend className="px-2 text-lg font-semibold text-white">{tr("Version history")}</legend>
    <p className="text-sm text-neutral-300">{zh ? `保存已提交记录的命名快照。已保存 ${history.versions.length}/${MAX_VERSIONS} 个检查点。本地设备保存也会保留检查点，否则离开前请导出存档。存档未经加密，请仅使用合成数据。` : `Save named snapshots of committed records. ${history.versions.length} of ${MAX_VERSIONS} checkpoints. Device saving also retains checkpoints; otherwise export the archive before leaving. Archives are unencrypted. Use synthetic data only.`}</p>
    <div className="mt-4 flex flex-wrap items-end gap-3">
      <label className="flex min-w-0 flex-1 flex-col gap-2 text-sm text-neutral-300">{tr("Checkpoint name")}<input className={field} value={label} maxLength={80} onChange={e=>setLabel(e.target.value)}/></label>
      <button type="button" className={button} disabled={history.versions.length>=MAX_VERSIONS} onClick={checkpoint}>{tr("Create checkpoint")}</button>
    </div>
    <div className="mt-4 flex flex-col gap-2">
      <label className="flex flex-col gap-2 text-sm text-neutral-300">{tr("Select checkpoint")}<select className={field} value={selected} onChange={e=>{setSelected(e.target.value);setConfirm(false);}}>
        <option value="">{tr("Choose a checkpoint")}</option>{history.versions.map((v,i)=><option key={v.id} value={v.id}>{i+1}. {v.label} · {v.application.records.length} {zh?'条记录':'records'}</option>)}
      </select></label>
      {selectedVersion&&<p className="break-words text-sm text-neutral-300">{zh?'保存时间':'Saved'} {selectedVersion.createdAt} · {selectedVersion.application.spec.title}</p>}
      <label className="flex items-center gap-2 text-sm text-neutral-300"><input type="checkbox" checked={confirm} onChange={e=>setConfirm(e.target.checked)}/> {tr("Confirm checkpoint restore, deletion or archive replacement")}</label>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={button} disabled={!confirm||!selectedVersion} onClick={restore}>{tr("Restore checkpoint")}</button>
        <button type="button" className={button} disabled={!confirm||!selectedVersion} onClick={remove}>{tr("Delete checkpoint")}</button>
        <button type="button" className={button} disabled={!history.versions.length} onClick={download}>{tr("Export version archive")}</button>
      </div>
      <label className="mt-2 flex flex-col gap-2 text-sm text-neutral-300">{tr("Import version archive")}<input type="file" accept=".json,application/json" disabled={!confirm} onChange={importArchive} className="max-w-full text-sm text-neutral-300"/></label>
    </div>
    <p role="status" className="mt-3 text-sm text-white">{tr(busy?'Validating archive…':notice)}</p>
    {error&&<p role="alert" className="mt-2 text-sm text-white">{zh && tr(error) === error ? localizeCreationError(error,zh) : tr(error)}</p>}
  </fieldset>;
}
