// Presentation-only translation. Domain errors, file formats and stored values remain canonical.
const errors = Object.freeze({
  "Unsupported application type.": "不支持此应用类型。",
  "Invalid application specification.": "应用规范无效。",
  "Invalid field definition.": "字段定义无效。",
  "Unsupported template fields.": "模板字段不受支持。",
  "Invalid record.": "记录无效。",
  "Invalid record identifier.": "记录标识无效。",
  "This prototype supports up to 100 records.": "此原型最多支持 100 条记录。",
  "Invalid application records.": "应用记录无效。",
  "Invalid or duplicate record ID.": "记录 ID 无效或重复。",
  "Application file exceeds the 512 KiB limit.": "应用文件超过 512 KiB 限制。",
  "Application file is not valid JSON.": "应用文件不是有效 JSON。",
  "Unsupported application file format.": "不支持此应用文件格式。",
  "Invalid checkpoint label.": "检查点名称无效。",
  "Invalid checkpoint timestamp.": "检查点时间戳无效。",
  "Invalid checkpoint application.": "检查点应用无效。",
  "Invalid application identity.": "应用标识无效。",
  "Invalid version history.": "版本历史无效。",
  "Invalid or duplicate checkpoint ID.": "检查点 ID 无效或重复。",
  "Checkpoint template mismatch.": "检查点模板不匹配。",
  "Version limit reached. Export history or explicitly delete a checkpoint first.": "已达到版本数量上限。请先导出版本历史或明确删除一个检查点。",
  "Checkpoint not found.": "未找到检查点。",
  "Version archive exceeds the 5 MiB limit.": "版本存档超过 5 MiB 限制。",
  "Version archive is not valid JSON.": "版本存档不是有效 JSON。",
  "Device copy exceeds its size limit.": "设备保存副本超过大小限制。",
  "Saved checkpoint template mismatch.": "已保存检查点的模板不匹配。",
  "Saved copy changed in another tab. Export your work and reload before saving again.": "保存副本已在另一标签页变更。请导出当前工作并重新加载后再保存。",
  "Device save could not be verified.": "无法验证设备保存结果。",
  "Device removal could not be verified.": "无法验证设备删除结果。"
});
const fields = Object.freeze({
  "Item name": "物品名称",
  "Quantity": "数量",
  "Low-stock threshold": "低库存阈值",
  "Task name": "任务名称",
  "Owner": "负责人",
  "Completed": "已完成",
  "Name": "姓名",
  "Company": "公司",
  "Email": "邮箱"
});
const rules = [
  [' must contain 1–200 characters.', '须包含 1 至 200 个字符。'],
  [' must be a whole number from 0 to 1 billion.', '须为 0 至 10 亿之间的整数。'],
  [' must be true or false.', '须为布尔值（是或否）。'],
];
export function localizeCreationError(message, zh) {
  if (!zh || !message) return message;
  if (Object.hasOwn(errors,message)) return errors[message];
  for (const [suffix,translation] of rules) {
    if (message.endsWith(suffix)) {
      const label = message.slice(0,-suffix.length);
      return (Object.hasOwn(fields,label) ? fields[label] : label) + translation;
    }
  }
  return '操作未完成。请检查输入或文件格式，必要时导出当前工作后重试。';
}
export function localizeStorageFailure(message, zh) {
  if (!zh || !message) return message;
  const savePrefix = 'Not saved on this device. ';
  const saveSuffix = ' Export your current work.';
  const clearPrefix = 'Saved copy was not cleared. ';
  if (message.startsWith(savePrefix) && message.endsWith(saveSuffix)) {
    return '尚未保存在此设备。' + localizeCreationError(message.slice(savePrefix.length,-saveSuffix.length),true) + '请导出当前工作。';
  }
  if (message.startsWith(clearPrefix)) {
    return '未清除保存副本。' + localizeCreationError(message.slice(clearPrefix.length),true);
  }
  return message;
}
