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

# Each documented module must be reachable from the architecture index.
index = Path('architecture/README.md')
targets = set()
for target in re.findall(r'\]\(([^)]+)\)', index.read_text(encoding='utf-8')):
    path = (index.parent / target).resolve()
    assert path.is_relative_to(Path.cwd()) and path.is_file(), target
    targets.add(path)
for folder in ('apps', 'packages', 'config', 'tests', 'tools', 'distribution', 'docs', 'features'):
    for doc in Path(folder).rglob('README.md'):
        if not {'node_modules', 'target', 'dist'}.intersection(doc.parts):
            assert doc.resolve() in targets, f'Missing architecture link for {doc}'
print('Architecture index and module coverage checked')
