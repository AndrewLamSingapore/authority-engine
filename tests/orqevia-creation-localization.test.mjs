import test from 'node:test';
import assert from 'node:assert/strict';
import {localizeCreationError,localizeStorageFailure} from '../src/lib/orqevia-creation-localization.mjs';
import {createAppSpec,validateRecord,importApplication} from '../src/lib/orqevia-creation-engine.mjs';
test('Chinese validation explains the actual domain constraint without changing the domain error',()=>{
  assert.throws(()=>validateRecord(createAppSpec('inventory'),{name:'A',quantity:-1,minimum:0}),err=>{
    assert.equal(err.message,'Quantity must be a whole number from 0 to 1 billion.');
    assert.equal(localizeCreationError(err.message,true),'数量须为 0 至 10 亿之间的整数。');
    assert.equal(localizeCreationError(err.message,false),err.message);
    return true;
  });
  assert.throws(()=>importApplication('{'),err=>{
    assert.equal(localizeCreationError(err.message,true),'应用文件不是有效 JSON。');
    return true;
  });
});
test('Storage failures retain the backup instruction and do not report success',()=>{
  const msg='Not saved on this device. Device save could not be verified. Export your current work.';
  assert.equal(localizeStorageFailure(msg,true),'尚未保存在此设备。无法验证设备保存结果。请导出当前工作。');
  assert.equal(localizeStorageFailure(msg,false),msg);
  assert.equal(localizeStorageFailure('Saved copy was not cleared. Device removal could not be verified.',true),'未清除保存副本。无法验证设备删除结果。');
});
test('User-defined field names and English messages are preserved',()=>{
  assert.equal(localizeCreationError('自定义字段 must contain 1–200 characters.',true),'自定义字段须包含 1 至 200 个字符。');
  assert.equal(localizeCreationError('unexpected technical error',false),'unexpected technical error');
});
