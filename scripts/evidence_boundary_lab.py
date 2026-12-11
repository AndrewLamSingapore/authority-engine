"""Synthetic evidence-boundary diagnostic. No live status or release authority."""
from itertools import product

STAGES = ("source", "ci", "deployment", "outcome")
STATES = ("missing", "matching_pass", "matching_fail", "other_revision")


def diagnose(states):
    if not isinstance(states, dict) or set(states) != set(STAGES):
        raise ValueError("Expected four explicit fictional evidence stages")
    if any(value not in STATES for value in states.values()):
        raise ValueError("Unknown evidence category")
    # Never silently infer a later stage from an earlier one, or vice versa.
    gaps = [stage for stage in STAGES if states[stage] != "matching_pass"]
    prefix = []
    for stage in STAGES:
        if stage in gaps:
            break
        prefix.append(stage)
    return {"synthetic_only": True, "states": dict(states),
            "matching_stages": [s for s in STAGES if s not in gaps],
            "unresolved_stages": gaps, "contiguous_prefix": prefix,
            "next_gap": gaps[0] if gaps else None,
            "limitations": "Fictional categories only. Even all matching assertions "
                           "do not authenticate evidence or authorize a release."}


def scenarios():
    for values in product(STATES, repeat=len(STAGES)):
        yield diagnose(dict(zip(STAGES, values)))
