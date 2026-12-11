"""Compile and independently verify bounded experimental policy tables."""
import argparse
import hashlib
import json
from pathlib import Path

from . import branch_verdict, compile_table, validate_table


def receipt(table, bits):
    validate_table(table, bits)
    return {"schema":"authority.experimental-policy.v1", "bits":bits,
            "bytes":len(table), "sha256":hashlib.sha256(table).hexdigest(),
            "experimental_only":True, "authoritative":False,
            "publication_authorized":False}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="operation", required=True)
    for operation in ("compile", "verify"):
        command = commands.add_parser(operation)
        command.add_argument("--bits", type=int, choices=(7,18), required=True)
        command.add_argument("--table", type=Path, required=True)
    verdict = commands.add_parser("verdict")
    verdict.add_argument("--state", type=int, required=True)
    args = parser.parse_args()
    try:
        if args.operation == "verdict":
            result = {"schema":"authority.experimental-policy.v1",
                      "state":args.state, "verdict":branch_verdict(args.state).name,
                      "experimental_only":True,"authoritative":False,
                      "publication_authorized":False}
        elif args.operation == "compile":
            table = compile_table(args.bits)
            result = receipt(table, args.bits)
            # Never overwrite a prior table or follow an existing symlink.
            with args.table.open("xb") as stream:
                stream.write(table)
        else:
            if args.table.is_symlink() or not args.table.is_file():
                raise ValueError("Expected ordinary table file")
            with args.table.open("rb") as stream:
                table = stream.read((1 << args.bits)//4 + 1)
            result = receipt(table, args.bits)
    except (ValueError, TypeError, OSError) as exc:
        parser.error(str(exc))
    print(json.dumps(result, sort_keys=True))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
