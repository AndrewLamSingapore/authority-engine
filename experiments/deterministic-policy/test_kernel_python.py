"""Exhaustive parity with the owning JavaScript experimental specification."""

import subprocess
import unittest
from pathlib import Path

from kernel import (
    STATE_COUNT, Verdict, branch_verdict, compact_verdict, compile_table,
    packed_verdict,
)


class KernelParity(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.full = compile_table()
        cls.compact = compile_table(7)

    def test_cross_language_tables_and_all_states(self):
        js = subprocess.run(
            ["node", "--input-type=module", "-e", """
import { compileTable, branchVerdict, STATE_COUNT } from './kernel.mjs';
const verdicts = Buffer.from(Array.from({length: STATE_COUNT}, (_, s) => branchVerdict(s)));
process.stdout.write(Buffer.concat([compileTable(), compileTable(7), verdicts]));
"""],
            cwd=Path(__file__).resolve().parent,
            check=True, capture_output=True, timeout=30,
        ).stdout
        self.assertEqual(len(js), 65536 + 32 + STATE_COUNT)
        self.assertEqual(self.full, js[:65536])
        self.assertEqual(self.compact, js[65536:65568])
        for state, expected in enumerate(js[65568:]):
            self.assertEqual(branch_verdict(state), expected)
            self.assertEqual(packed_verdict(self.full, state), expected)
            self.assertEqual(compact_verdict(self.compact, state), expected)

    def test_explicit_boundaries(self):
        self.assertEqual(branch_verdict(64), Verdict.QUARANTINED)
        self.assertEqual(branch_verdict(64 | 2), Verdict.REJECTED)
        self.assertEqual(branch_verdict(64 | 16 | 2), Verdict.PENDING_REVIEW)
        for state in (64 | 8, 64 | 32, 64 | 7, 128 | 64):
            self.assertEqual(branch_verdict(state), Verdict.REJECTED)

    def test_invalid_inputs(self):
        for state in (-1, STATE_COUNT, 0.5, float('nan'), float('inf'), '2', None, True, 2.0):
            with self.assertRaises(ValueError):
                branch_verdict(state)
            with self.assertRaises(ValueError):
                packed_verdict(self.full, state)
            with self.assertRaises(ValueError):
                compact_verdict(self.compact, state)
        for bits in (8, 7.0, True):
            with self.assertRaises(ValueError):
                compile_table(bits)
        with self.assertRaises(TypeError):
            packed_verdict(b'\x00', 0)
        with self.assertRaises(TypeError):
            compact_verdict(b'\x00', 0)


if __name__ == '__main__':
    unittest.main()
