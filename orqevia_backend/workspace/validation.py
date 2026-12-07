import re

TEMPLATES = {
    "inventory": [("name","text"),("quantity","integer"),("minimum","integer")],
    "tasks": [("name","text"),("owner","text"),("done","boolean")],
    "contacts": [("name","text"),("company","text"),("email","text")],
}

def string(value, limit):
    if not isinstance(value, str) or not value.strip() or len(value.encode("utf-16-le")) // 2 > limit:
        raise ValueError("invalid text")
    return value.strip()

def validate(value):
    if not isinstance(value, dict):
        raise ValueError("invalid application")
    spec, records = value.get("spec"), value.get("records")
    if not isinstance(spec, dict) or type(spec.get("version")) is not int or spec["version"] != 1:
        raise ValueError("invalid specification")
    template = spec.get("template")
    if not isinstance(template, str) or template not in TEMPLATES:
        raise ValueError("invalid template")
    fields = spec.get("fields")
    expected = TEMPLATES[template]
    if not isinstance(fields, list) or len(fields) != len(expected):
        raise ValueError("invalid fields")
    clean_fields = []
    for field, (key, kind) in zip(fields, expected):
        if not isinstance(field, dict) or field.get("id") != key or field.get("type") != kind:
            raise ValueError("invalid field")
        clean_fields.append({"id":key,"type":kind,"label":string(field.get("label"),40)})
    if not isinstance(records, list) or len(records) > 100:
        raise ValueError("invalid records")
    clean_records, ids = [], set()
    for record in records:
        if not isinstance(record, dict):
            raise ValueError("invalid record")
        record_id = record.get("id")
        string(record_id,80)
        if record_id in ids:
            raise ValueError("duplicate record")
        ids.add(record_id)
        clean = {"id":record_id}
        for key, kind in expected:
            item = record.get(key)
            if kind == "text":
                item = string(item,200)
            elif kind == "integer" and (type(item) is not int or not 0 <= item <= 1000000000):
                raise ValueError("invalid integer")
            elif kind == "boolean" and type(item) is not bool:
                raise ValueError("invalid boolean")
            clean[key] = item
        clean_records.append(clean)
    return {"spec":{"version":1,"template":template,"title":string(spec.get("title"),80),
                    "record":string(spec.get("record"),40),"fields":clean_fields},"records":clean_records}
