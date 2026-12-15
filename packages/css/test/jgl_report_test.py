"""
Unit tests for jgl-report.py. Requires `pnpm build` first.
Run with: python3 -B packages/css/test/jgl_report_test.py
"""
import importlib.util
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parent.parent / "reports" / "jgl-report.py"
spec = importlib.util.spec_from_file_location("jgl_report", SCRIPT)
report = importlib.util.module_from_spec(spec)
spec.loader.exec_module(report)


def md(text):
    return report.blocks(text.splitlines())


class TestJglReport(unittest.TestCase):
    def test_heading(self):
        result = md("## Two")
        self.assertEqual(result.strip(), "<h2>Two</h2>")

    def test_bold_italic_code(self):
        result = md("**b** *i* `c`")
        self.assertEqual(result.strip(), '<p><strong>b</strong> <em>i</em> <code>c</code></p>')

    def test_html_escaping(self):
        result = md("<script>x</script>")
        self.assertNotIn("<script>", result)
        self.assertIn("&lt;script&gt;", result)

    def test_markdown_link(self):
        result = md("[example](https://example.com)")
        self.assertIn('<a href="https://example.com">', result)
        # Test javascript link
        result = md("[js](javascript:alert(1))")
        self.assertNotIn("<a", result)
        self.assertIn("js", result)

    def test_fenced_code_block(self):
        result = md("```\na < b\n```")
        self.assertIn("<pre><code>a &lt; b</code></pre>", result)

    def test_nested_list(self):
        result = md("- a\n  - b\n- c")
        self.assertEqual(result.count("<ul>"), 2)
        self.assertEqual(result.count("<li>"), 3)

    def test_numbered_list(self):
        result = md("1. a\n2. b")
        self.assertIn("<ol>", result)
        result = md("3. a\n4. b")
        self.assertIn('<ol start="3">', result)

    def test_checkboxes(self):
        result = md("- [x] a\n- [ ] b")
        self.assertIn(" checked", result)
        self.assertEqual(result.count('type="checkbox"'), 2)

    def test_table(self):
        result = md("| A | B |\n|---|---|\n| `x|y` | 2 |")
        self.assertIn('<th scope="col">A</th>', result)
        self.assertIn("<code>x|y</code>", result)
        self.assertIn('class="jgl-report-table"', result)

    def test_quote(self):
        result = md("> hi")
        self.assertEqual(result.strip(), "<blockquote><p>hi</p></blockquote>")

    def test_from_markdown_title_theme(self):
        result = report.from_markdown("# My *report*", theme="jagel-light")
        self.assertIn("<title>My report</title>", result)
        self.assertIn('data-theme="jagel-light"', result)
        result = report.from_markdown("# My *report*", theme="jagel-dark")
        self.assertIn('data-theme="jagel-dark"', result)

    def test_command_line_markdown(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            r_md = Path(tmpdir) / "r.md"
            r_md.write_text("# Hi")
            subprocess.run([sys.executable, str(SCRIPT), str(r_md)], check=True, cwd=Path(__file__).parent.parent)
            r_html = Path(tmpdir) / "r.html"
            content = r_html.read_text()
            self.assertIn("<style>", content)
            self.assertIn("--jgl-bg", content)
            self.assertIn(".jgl-report", content)
            self.assertNotIn("../dist/", content)

    def test_command_line_html_template(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            template = Path(__file__).parent.parent / "reports" / "issues-found.html"
            output = Path(tmpdir) / "output.html"
            subprocess.run([sys.executable, str(SCRIPT), str(template), "-o", str(output)], check=True, cwd=Path(__file__).parent.parent)
            content = output.read_text()
            self.assertIn("<style>", content)
            self.assertNotIn('href="../dist/', content)

    def test_command_line_html_no_output(self):
        template = Path(__file__).parent.parent / "reports" / "issues-found.html"
        result = subprocess.run([sys.executable, str(SCRIPT), str(template)], cwd=Path(__file__).parent.parent, capture_output=True)
        self.assertEqual(result.returncode, 2)


if __name__ == "__main__":
    unittest.main()
