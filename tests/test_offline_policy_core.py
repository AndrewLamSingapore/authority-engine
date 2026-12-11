"""Verify the Python-owned offline compiler, including invalid artifacts."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from authority_core import compile_table, validate_table

ROOT = Path(__file__).resolve().parents[1]


def invoke(*args):
    return subprocess.run([sys.executable,"-m","authority_core",*args],cwd=ROOT,
                          capture_output=True,text=True,timeout=30)


class OfflinePolicyCoreTests(unittest.TestCase):
    def test_compile_verify_and_refuse_overwrite(self):
        with tempfile.TemporaryDirectory() as directory:
            for bits in (7,18):
                path = Path(directory)/str(bits)
                args = ("--bits",str(bits),"--table",str(path))
                build = invoke("compile",*args)
                self.assertEqual(build.returncode,0,build.stderr)
                report = json.loads(build.stdout)
                self.assertFalse(report["authoritative"])
                self.assertFalse(report["publication_authorized"])
                self.assertEqual(path.read_bytes(),compile_table(bits))
                check = invoke("verify",*args)
                self.assertEqual(check.returncode,0,check.stderr)
                self.assertEqual(json.loads(check.stdout),report)
                self.assertEqual(invoke("compile",*args).returncode,2)
                self.assertEqual(path.read_bytes(),compile_table(bits))

    def test_reject_same_length_tampering(self):
        for bits in (7,18):
            valid = compile_table(bits)
            self.assertTrue(validate_table(valid,bits))
            broken = bytearray(valid)
            broken[0] ^= 1
            with self.assertRaises(ValueError):
                validate_table(bytes(broken),bits)
            broken[0] = 3
            with self.assertRaises(ValueError):
                validate_table(bytes(broken),bits)
            with self.assertRaises(TypeError):
                validate_table(valid+b"x",bits)
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory)/"bad.bin"
            path.write_bytes(b"\x03"+compile_table(7)[1:])
            result = invoke("verify","--bits","7","--table",str(path))
            self.assertEqual(result.returncode,2)
            self.assertEqual(result.stdout,"")

    def test_verdict_does_not_authorize(self):
        result = invoke("verdict","--state","82")
        self.assertEqual(result.returncode,0,result.stderr)
        report=json.loads(result.stdout)
        self.assertEqual(report["verdict"],"PENDING_REVIEW")
        self.assertFalse(report["publication_authorized"])
        self.assertEqual(invoke("verdict","--state","262144").returncode,2)


if __name__ == "__main__":
    unittest.main()
