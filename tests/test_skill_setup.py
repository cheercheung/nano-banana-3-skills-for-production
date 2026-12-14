"""Offline checks. Run with Python 3.10+ and the two Node pipelines' npm dependencies installed."""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SKILLS = Path(__file__).resolve().parents[1] / "skills"


class SkillSetup(unittest.TestCase):
    def test_connections(self):
        for slug in ("parallax", "live2d", "25d-poster", "relighting", "ecom-layers"):
            with self.subTest(skill=slug), tempfile.TemporaryDirectory() as work:
                self.check_skill(slug, Path(work))

    def check_skill(self, slug, work):
        folder = SKILLS / ("nano-banana-" + slug)
        scripts = folder / "scripts"
        args = ["--prompt", "A green chair", "--out", "chair.png"]
        if slug in ("parallax", "live2d"):
            stem = "layer" if slug == "parallax" else "live2d"
            entry = ["node", str(scripts / (stem + "_pipeline.mjs")), "generate"]
        elif slug == "ecom-layers":
            entry = [sys.executable, str(scripts / "nb3.py")]
            jobs = [{"id": "hero", "prompt": "A green chair", "out": "chair.png"},
                    {"id": "cut", "prompt": "Cut out", "out": "cut.png", "stage": 2, "refs": ["chair.png"]}]
            (work / "jobs.json").write_text(json.dumps(jobs))
            args = ["jobs.json"]
        else:
            entry = [sys.executable, str(scripts / "nb3_generate.py")]
            args = ["one", *args]

        def run(*flags):
            env = {"PATH": os.environ["PATH"], "EVOLINK_API_BASE": "http://127.0.0.1:1",
                   "EVOLINK_FILES_BASE": "http://127.0.0.1:1"}
            return subprocess.run([*entry, *flags, *args], env=env, cwd=work, timeout=15,
                                  capture_output=True, text=True)

        missing = run()
        self.assertNotEqual(missing.returncode, 0)
        self.assertIn("EVOLINK_API_KEY", missing.stderr)
        for text in (missing.stderr, (folder / "SKILL.md").read_text(), (folder / ".env.example").read_text()):
            for route, tag in (("dashboard/keys", "key"), ("mcp", "mcp")):
                self.assertIn("https://evolink.ai/" + route + "?", text)
                self.assertIn("utm_content=" + folder.name + "_" + tag, text)

        def plan():
            result = run("--mcp-plan")
            self.assertEqual(result.returncode, 0, result.stderr)
            return [json.loads(line) for line in result.stdout.splitlines()]

        first, = plan()
        self.assertEqual(first["model"], "gemini-nano-banana-3")
        self.assertEqual(first["input"]["prompt"], "A green chair")
        self.assertFalse((work / "chair.png").exists())
        self.assertFalse((work / first["ledger"]).exists())
        (work / "chair.png").touch()
        if slug == "ecom-layers":
            second, = plan()
            self.assertEqual(second["stage"], 2)
            self.assertEqual(Path(second["refs"][0]).name, "chair.png")
            (work / "cut.png").touch()
        self.assertEqual(plan(), [])


if __name__ == "__main__":
    unittest.main()
