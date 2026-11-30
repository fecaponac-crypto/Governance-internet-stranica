import unittest
from datetime import date
from unittest import mock

import indexnow

TODAY = date(2026, 11, 30)


def fm(d):
    return mock.patch.object(indexnow, "front_matter", return_value=d)


class PlanTest(unittest.TestCase):
    def test_new_changed_and_removed_stories(self):
        changes = [("A", "src/content/articles/new-story.md"), ("M", "src/content/columns/2026-11-30.md"),
                   ("D", "src/content/articles/gone.md"), ("M", "data/state/ai.json")]
        with fm({"date": "2026-11-29"}):
            p = indexnow.plan(changes, TODAY)
        self.assertEqual(p["new"], ["https://datagovernancesignal.com/news/new-story/"])
        self.assertEqual(p["removed"], ["https://datagovernancesignal.com/news/gone/"])
        self.assertIn("https://datagovernancesignal.com/monday-signal/2026-11-30/", p["changed"])
        self.assertIn("https://datagovernancesignal.com/", p["changed"])

    def test_future_dated_and_draft_stories_wait(self):
        with fm({"date": "2026-12-05"}):
            self.assertEqual(indexnow.plan([("A", "src/content/articles/later.md")], TODAY),
                             {"new": [], "changed": [], "removed": []})
        with fm({"date": "2026-11-29", "draft": True}):
            self.assertEqual(indexnow.plan([("A", "src/content/opinion/x.md")], TODAY)["new"], [])

    def test_tracker_change_announces_legislation_page(self):
        p = indexnow.plan([("M", "data/legislation.yaml")], TODAY)
        self.assertIn("https://datagovernancesignal.com/legislation/", p["changed"])

    def test_nothing_published_sends_nothing(self):
        self.assertEqual(indexnow.plan([("M", "pipeline/draft.py")], TODAY), {"new": [], "changed": [], "removed": []})

    def test_first_push_of_a_branch_is_skipped(self):
        self.assertEqual(indexnow.run("0000000000000000000000000000000000000000", "HEAD")["sent"], 0)

    def test_key_file_is_published(self):
        key_file = indexnow.ROOT / "public" / f"{indexnow.KEY}.txt"
        self.assertEqual(key_file.read_text(), indexnow.KEY)


if __name__ == "__main__":
    unittest.main()
