"""Source-agnostic question ingestion engine.

Adapters (ingestion/adapters/*) turn one source (native PDF, legacy content JSON, ...) into canonical records
(ingestion/record.py). Everything after that - classification, validation, confidence, routing, dedup, benchmark -
only ever sees canonical records, so it cannot tell which adapter a question came from.

    python -m ingestion --help
"""
PIPELINE_VERSION = "0.1.0"
