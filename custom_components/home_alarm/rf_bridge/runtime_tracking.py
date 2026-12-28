"""Compatibility import for standalone RF model consumers."""
try:
    from ..rf_runtime_tracking import *
except ImportError:
    from rf_runtime_tracking import *
