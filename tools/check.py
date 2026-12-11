"""Validate the planning register without network access."""
from pathlib import Path
import re

rows = [line.split('|') for line in Path('FEATURE_MATRIX.md').read_text().splitlines()
        if line.startswith('|CS-')]
ids = {row[1] for row in rows}
assert len(rows) == len(ids) == 353
assert all(len(row) == 11 for row in rows)
assert {int(key.split('-')[1]) for key in ids} == set(range(1, 25))
for path in re.findall(r'\]\(([^)]+)\)', Path('README.md').read_text()):
    if not path.startswith('https://'):
        assert Path(path).is_file(), path
assert 'Copyright (c) 2026 morluto' in Path('docs/research/rea-LICENSE.txt').read_text()
print('353 unique IDs across 24 sections, local README links and REA notice checked')
