"""Experimental Python leaf verdict; not a production authorization policy."""

from enum import IntEnum

STATE_COUNT = 1 << 18


class Verdict(IntEnum):
    REJECTED = 0
    QUARANTINED = 1
    PENDING_REVIEW = 2


def assert_state(state: int) -> None:
    if type(state) is not int or not 0 <= state < STATE_COUNT:
        raise ValueError("Expected an unsigned 18-bit integer state")


def branch_verdict(state: int) -> Verdict:
    assert_state(state)
    maturity = state & 7
    if state >> 7 or maturity > 5 or not state & 64 or state & 8 or state & 32:
        return Verdict.REJECTED
    if maturity >= 2 and not state & 16:
        return Verdict.REJECTED
    return Verdict.PENDING_REVIEW if maturity >= 2 else Verdict.QUARANTINED


def compile_table(bits: int = 18) -> bytes:
    if type(bits) is not int or bits not in (7, 18):
        raise ValueError("Only the explicit 7-bit and 18-bit domains are supported")
    table = bytearray((1 << bits) // 4)
    for state in range(1 << bits):
        table[state >> 2] |= branch_verdict(state) << ((state & 3) * 2)
    return bytes(table)


def packed_verdict(table: bytes, state: int) -> Verdict:
    assert_state(state)
    if not isinstance(table, bytes) or len(table) != STATE_COUNT // 4:
        raise TypeError("Expected the complete 64 KiB table")
    return Verdict((table[state >> 2] >> ((state & 3) * 2)) & 3)


def compact_verdict(table: bytes, state: int) -> Verdict:
    assert_state(state)
    if not isinstance(table, bytes) or len(table) != 32:
        raise TypeError("Expected the explicit 32-byte table")
    if state >> 7:
        return Verdict.REJECTED
    return Verdict((table[state >> 2] >> ((state & 3) * 2)) & 3)


def validate_table(table: bytes, bits: int = 18) -> bool:
    """Compare every entry with the explicit branch specification."""
    if type(bits) is not int or bits not in (7, 18):
        raise ValueError("Unsupported table domain")
    if not isinstance(table, bytes) or len(table) != (1 << bits) // 4:
        raise TypeError("Invalid table layout")
    for state in range(1 << bits):
        verdict = (table[state >> 2] >> ((state & 3) * 2)) & 3
        if verdict != branch_verdict(state):
            raise ValueError("Policy table differs from branch specification")
    return True
