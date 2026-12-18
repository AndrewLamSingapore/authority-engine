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


# The public page is generated only from these fixed fictional examples.
EXAMPLES = [["Source and CI only",["matching_pass","matching_pass","missing","missing"]],["Older deployment",["matching_pass","matching_pass","other_revision","missing"]],["Failed outcome",["matching_pass","matching_pass","matching_pass","matching_fail"]],["All fictional stages match",["matching_pass","matching_pass","matching_pass","matching_pass"]]]
HEADER = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Evidence boundary lab | Authority Engine</title><meta name=\"description\" content=\"Fictional teaching examples distinguish source, tests, deployment and independently observed outcomes.\"><link rel=\"canonical\" href=\"https://authority-engine-app.vercel.app/evidence-boundary-lab.html\"><link rel=\"stylesheet\" href=\"/trust-fabric.css\"></head><body><main><nav aria-label=\"Portfolio navigation\"><a href=\"/verification-centre.html\">Verification Centre</a></nav><header><p class=\"eyebrow\">Fictional teaching examples</p><h1>What does the evidence actually establish?</h1><p>Choose an example. Source, tests, deployment and independently observed outcomes are separate evidence stages. Matching means a stipulated matching revision, not authenticated evidence.</p></header>"
FOOTER = "<p>All examples are fictional. No live release, status, independently validated outcome, authorization or safety claim is made. No inputs are collected by this exercise.</p></main></body></html>\n"


def render():
    sections = []
    for title, values in EXAMPLES:
        row = diagnose(dict(zip(STAGES, values)))
        items = "".join(f"<div><dt>{stage}</dt><dd>{row['states'][stage].replace('_', ' ')}</dd></div>" for stage in STAGES)
        gap = row["next_gap"] or "none in this fictional example"
        sections.append(f"<details><summary>{title}</summary><dl>{items}</dl><p>First unresolved stage: {gap}.</p></details>")
    return HEADER + "".join(sections) + FOOTER


if __name__ == "__main__":
    import argparse
    from pathlib import Path
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    output = Path(__file__).resolve().parents[1] / "public/evidence-boundary-lab.html"
    if args.check:
        if output.read_text(encoding="utf-8") != render():
            parser.exit(1, "Generated evidence teaching page differs\\n")
    else:
        output.write_text(render(), encoding="utf-8")
