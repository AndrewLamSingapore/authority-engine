# Python offline experimental policy compiler

From the repository root, Python 3.10+ standard library only:

```sh
python -m authority_core compile --bits 7 --table policy.bin
python -m authority_core verify --bits 7 --table policy.bin
python -m authority_core verdict --state 82
```

The compiler supports exactly the reviewed 7-bit compact and 18-bit full domains, refuses to overwrite files, and emits a SHA-256 receipt. Verification checks every packed verdict against the explicit branch specification, not merely the checksum or byte length. The existing exhaustive JavaScript differential suite remains in place, with three new CLI and tamper test groups.

This is an offline experimental leaf policy, not a credential scrubber, production authorization engine, publisher, or authenticated backend. It never authorizes publication. Authority Engine remains the public portfolio; ORQEVIA owns authenticated intelligence and execution per the existing backend consolidation decision. No hosted route, data, authorization or release setting changes.
