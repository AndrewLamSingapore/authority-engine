"""Compatibility import for the offline experimental leaf kernel."""
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from authority_core.policy import *  # noqa: F401,F403
