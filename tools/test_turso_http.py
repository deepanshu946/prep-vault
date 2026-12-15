#!/usr/bin/env python3
"""Unit tests for tools/turso_http.py and tools/publish_db.py."""
import json, sys, unittest, zlib
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import publish_db
import turso_http


class TestTursoHttp(unittest.TestCase):
    def test_encode_decode_roundtrip(self):
        cases = [
            (None, {"type": "null"}, None),
            (True, {"type": "integer", "value": "1"}, 1),
            (False, {"type": "integer", "value": "0"}, 0),
            (42, {"type": "integer", "value": "42"}, 42),
            (3.5, {"type": "float", "value": 3.5}, 3.5),
            ("hello", {"type": "text", "value": "hello"}, "hello"),
            (b"abc\x00", {"type": "blob", "base64": "YWJjAA=="}, b"abc\x00"),
        ]
        for val, expected_arg, expected_decoded in cases:
            arg = turso_http.encode_arg(val)
            self.assertEqual(arg, expected_arg)
            self.assertEqual(turso_http.decode_cell(arg), expected_decoded)
        # Turso Hrana v2 returns unpadded base64 for BLOB cells
        self.assertEqual(turso_http.decode_cell({"type": "blob", "base64": "YWJjAA"}), b"abc\x00")

    def test_split_row_reconstructs_exact_doc(self):
        orig_doc = {
            "id": "jee_main-2024-q1",
            "number": 1,
            "stem": "Find $x$",
            "options": ["1", "2", "3", "4"],
            "answer": 0,
            "subtopic": "kinematics",
            "solution": "Use $v = u + at$.",
        }
        row = {
            "id": "jee_main-2024-q1",
            "file": "pyq/jee_main/2024.json",
            "seq": 10,
            "subject": "phy",
            "chapter": "mech",
            "exams": ["jee_main", "neet_ug"],
            "live": True,
            "free": True,
            "free_mock": False,
            "doc": orig_doc,
            "hash": "abc123",
        }
        q_tuple, sol_blob, exam_tuples = publish_db.split_row(row)
        self.assertEqual(q_tuple[0], "jee_main-2024-q1")
        self.assertEqual(q_tuple[5], "kinematics")
        self.assertEqual(q_tuple[6], "pyq")
        self.assertEqual(json.loads(q_tuple[7]), ["jee_main", "neet_ug"])
        self.assertEqual(q_tuple[8], 1)
        self.assertEqual(q_tuple[9], 1)
        self.assertEqual(q_tuple[10], 0)

        reconstructed = json.loads(q_tuple[11])
        self.assertNotIn("solution", reconstructed)
        reconstructed["solution"] = json.loads(zlib.decompress(sol_blob).decode("utf-8"))
        self.assertEqual(reconstructed, orig_doc)

        self.assertEqual(
            exam_tuples,
            [
                ("jee_main", "phy", "mech", "pyq", 10, "jee_main-2024-q1"),
                ("neet_ug", "phy", "mech", "pyq", 10, "jee_main-2024-q1"),
            ],
        )


if __name__ == "__main__":
    unittest.main()
