"""Validate the planning register without network access."""
from pathlib import Path
import re
import hashlib
from urllib.parse import urlsplit

rows = [line.split('|') for line in Path('FEATURE_MATRIX.md').read_text().splitlines()
        if line.startswith('|CS-')]
ids = {row[1] for row in rows}
assert len(rows) == len(ids) == 353
assert all(len(row) == 11 for row in rows)
assert {int(key.split('-')[1]) for key in ids} == set(range(1, 25))
# Validate inline document and image links from their own directories.
ignored = {'.git', 'node_modules', 'target', 'dist', '.venv'}
count = 0
for doc in Path('.').rglob('*.md'):
    if ignored.intersection(doc.parts):
        continue
    for link in re.findall(r'\]\(([^)]+)\)', doc.read_text(encoding='utf-8')):
        url = urlsplit(link)
        if url.scheme in ('https', 'mailto') or not url.path:
            continue
        path = (doc.parent / url.path).resolve()
        assert path.is_relative_to(Path.cwd()) and path.is_file(), (doc, link)
        count += 1
print(f'{count} local document and image links resolved')

# Keep the reviewed GPL text and the complete upstream notices intact.
assert hashlib.sha256(Path('LICENSE').read_bytes()).hexdigest() == (
    '3972dc9744f6499f0f9b2dbf76696f2ae7ad8af9b23dde66d6af86c9dfb36986'
)
preview = Path('apps/desktop/code-spectre.html').read_bytes()
for name in ('lucide', 'feather'):
    notice = Path(f'docs/licensing/{name}.txt').read_bytes()
    assert notice.startswith((b'ISC License', b'The MIT License')) and notice in preview, name
assert 'Copyright (c) 2026 morluto' in Path('docs/research/rea-LICENSE.txt').read_text()
print('353 unique IDs across 24 sections, GPL and upstream notices checked')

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
