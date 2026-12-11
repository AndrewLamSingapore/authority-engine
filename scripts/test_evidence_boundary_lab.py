import unittest
from evidence_boundary_lab import STAGES, STATES, diagnose, scenarios


class EvidenceBoundaryTests(unittest.TestCase):
    def test_exhaustive_256_state_combinations(self):
        rows = list(scenarios())
        self.assertEqual(len(rows), 256)
        self.assertEqual(len({tuple(r["states"].values()) for r in rows}), 256)
        for row in rows:
            expected = [s for s in STAGES if row["states"][s] != "matching_pass"]
            self.assertEqual(row["unresolved_stages"], expected)
            self.assertEqual(row["next_gap"], expected[0] if expected else None)
            self.assertEqual(row["contiguous_prefix"], list(STAGES[:STAGES.index(expected[0])]) if expected else list(STAGES))
            self.assertTrue(row["synthetic_only"])

    def test_revision_mismatch_does_not_become_pass(self):
        row = diagnose(dict(zip(STAGES, ("matching_pass", "matching_pass", "other_revision", "matching_pass"))))
        self.assertEqual(row["next_gap"], "deployment")
        self.assertEqual(row["contiguous_prefix"], ["source", "ci"])

    def test_invalid_contract(self):
        for states in ({}, dict.fromkeys(STAGES, "verified"), dict.fromkeys(STAGES, True)):
            with self.assertRaises(ValueError):
                diagnose(states)
