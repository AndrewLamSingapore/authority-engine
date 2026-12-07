// ORQEVIA keyless creation engine v1: declarative CRUD applications.
const templates = {
  inventory: {title:'Inventory manager', record:'Item', fields:[{id:'name',label:'Item name',type:'text'},{id:'quantity',label:'Quantity',type:'integer'},{id:'minimum',label:'Low-stock threshold',type:'integer'}]},
  tasks: {title:'Task tracker', record:'Task', fields:[{id:'name',label:'Task name',type:'text'},{id:'owner',label:'Owner',type:'text'},{id:'done',label:'Completed',type:'boolean'}]},
  contacts: {title:'Contact directory', record:'Contact', fields:[{id:'name',label:'Name',type:'text'},{id:'company',label:'Company',type:'text'},{id:'email',label:'Email',type:'text'}]},
};
export const APP_TEMPLATES = Object.freeze(Object.keys(templates));
const fail = message => { throw new RangeError(message); };
const plain = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = (value,max) => typeof value === 'string' && value.trim().length > 0 && value.length <= max && !/[\u0000\uD800-\uDFFF]/u.test(value);
export function createAppSpec(template, title) {
  if (!APP_TEMPLATES.includes(template)) fail('Unsupported application type.');
  const base = templates[template];
  return validateAppSpec({version:1,template,title:title === undefined ? base.title : title,record:base.record,fields:base.fields});
}
export function validateAppSpec(spec) {
  if (!plain(spec) || spec.version !== 1 || !APP_TEMPLATES.includes(spec.template) || !text(spec.title,80) || !text(spec.record,40) || !Array.isArray(spec.fields) || spec.fields.length < 1 || spec.fields.length > 8) fail('Invalid application specification.');
  const ids = new Set();
  const fields = spec.fields.map(f => {
    if (!plain(f) || !/^[a-z][a-z0-9_]{0,23}$/.test(f.id) || ['id','constructor','prototype','__proto__'].includes(f.id) || ids.has(f.id) || !text(f.label,40) || !['text','integer','boolean'].includes(f.type)) fail('Invalid field definition.');
    ids.add(f.id);
    return {id:f.id,label:f.label.trim(),type:f.type};
  });
  // This release supports fixed template contracts; arbitrary fields are not executed.
  const expected = templates[spec.template].fields;
  if (fields.length !== expected.length || fields.some((f,i)=>f.id!==expected[i].id || f.type!==expected[i].type)) fail('Unsupported template fields.');
  return {version:1,template:spec.template,title:spec.title.trim(),record:spec.record.trim(),fields};
}
export function emptyRecord(spec) {
  return Object.fromEntries(validateAppSpec(spec).fields.map(f=>[f.id,f.type==='boolean'?false:f.type==='integer'?0:'']));
}
export function validateRecord(spec, value) {
  if (!plain(value)) fail('Invalid record.');
  return Object.fromEntries(validateAppSpec(spec).fields.map(f=>{
    const v=value[f.id];
    if (f.type==='text' && !text(v,200)) fail(f.label+' must contain 1–200 characters.');
    if (f.type==='integer' && (!Number.isSafeInteger(v)||v<0||v>1000000000)) fail(f.label+' must be a whole number from 0 to 1 billion.');
    if (f.type==='boolean' && typeof v!=='boolean') fail(f.label+' must be true or false.');
    return [f.id,typeof v==='string'?v.trim():v];
  }));
}
export function upsertRecord(spec, rows, id, value) {
  if (!Array.isArray(rows) || !text(id,80)) fail('Invalid record identifier.');
  const clean=validateRecord(spec,value);
  if (!rows.some(r=>r.id===id) && rows.length>=100) fail('This prototype supports up to 100 records.');
  const next={id,...clean};
  return rows.some(r=>r.id===id)?rows.map(r=>r.id===id?next:r):[...rows,next];
}
export function removeRecord(rows,id) { return rows.filter(r=>r.id!==id); }
export function appMetrics(spec,rows) {
  const type=validateAppSpec(spec).template;
  if(type==='inventory') return [{label:'Items',value:rows.length},{label:'Units on hand',value:rows.reduce((n,r)=>n+r.quantity,0)},{label:'Low stock',value:rows.filter(r=>r.quantity<=r.minimum).length}];
  if(type==='tasks') return [{label:'Tasks',value:rows.length},{label:'Completed',value:rows.filter(r=>r.done).length},{label:'Open',value:rows.filter(r=>!r.done).length}];
  return [{label:'Contacts',value:rows.length},{label:'Companies',value:new Set(rows.map(r=>r.company.toLowerCase())).size}];
}
export function exportApplication(spec,rows) {
  const clean=validateAppSpec(spec);
  if (!Array.isArray(rows)||rows.length>100) fail('Invalid application records.');
  const ids=new Set();
  const records=rows.map(r=>{if(!plain(r)||!text(r.id,80)||ids.has(r.id))fail('Invalid or duplicate record ID.');ids.add(r.id);return {id:r.id,...validateRecord(clean,r)};});
  return JSON.stringify({schema:'orqevia.application.v1',spec:clean,records},null,2)+'\n';
}

export const MAX_APPLICATION_FILE_BYTES = 512 * 1024;

// Restore only a bounded declarative export, never executable content.
export function importApplication(raw) {
  if (typeof raw !== 'string' || new TextEncoder().encode(raw).length > MAX_APPLICATION_FILE_BYTES) fail('Application file exceeds the 512 KiB limit.');
  let parsed;
  try { parsed = JSON.parse(raw); } catch { fail('Application file is not valid JSON.'); }
  if (!plain(parsed)) fail('Unsupported application file format.');
  let payload;
  if (parsed.schema === 'orqevia.application.v1' && !Object.hasOwn(parsed,'format') && !Object.hasOwn(parsed,'application')) payload=parsed;
  else if (parsed.format === 'orqevia-application-v1' && !Object.hasOwn(parsed,'schema') && !Object.hasOwn(parsed,'spec') && !Object.hasOwn(parsed,'records') && plain(parsed.application)) payload=parsed.application;
  else fail('Unsupported application file format.');
  const clean = JSON.parse(exportApplication(payload.spec, payload.records));
  return {spec:clean.spec,records:clean.records};
}
