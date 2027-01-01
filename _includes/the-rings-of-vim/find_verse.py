# /// script
# dependencies = ["tqdm"]
# ///
"""Search Project Gutenberg for a Vim demo with `uv run find_verse.py`."""

import csv
import gzip
import html
import re
import sys
import tarfile
from pathlib import Path
from textwrap import dedent, indent
from urllib.error import HTTPError
from urllib.request import urlopen

from tqdm import tqdm
from tqdm.contrib.concurrent import thread_map

MAX_WIDTH = 34
MAX_LINES = 30
CACHE_DIR = Path.home() / ".cache" / "find_verse"
FEEDS = "https://www.gutenberg.org/cache/epub/feeds"
# Gutenberg allows catalog feeds but restricts automated book downloads on its main site.
# https://www.gutenberg.org/policy/robot_access.html
MIRROR = "https://www.mirrorservice.org/sites/ftp.ibiblio.org/pub/docs/books/gutenberg"

# %% Vim pattern
WORD_start = r"\S+?"
punctuation = r"[^\w\s]"
word = r"[^\W\d_]{5,}"
WORD_end = r"\S+"

WORD = f"{WORD_start}{punctuation}({word}){punctuation}{WORD_end}"

# %% Gutenberg search
before = after = r"\S.*?\S"  # at least two non-space characters
pattern = re.compile(rf"\s*{before}\s+{WORD}\s+{after}")


def excerpt(lines):
    """Return the first three-line window that fits the diagram."""
    for above, line, below in zip(lines, lines[1:], lines[2:]):
        if len(line.strip()) > MAX_WIDTH:
            continue
        match = pattern.match(line)
        if not match:
            continue

        # Can k and j stay in the same column?
        start, end = match.span(1)
        cursor = (start + end - 1) // 2
        if cursor >= min(len(above), len(below)):
            continue

        # Reserve space for 0 vs. ^ and g_ vs. $.
        verse = dedent(f"{above}\n{line} \n{below}")
        if not verse.splitlines()[1].startswith(" "):
            verse = indent(verse, "  ")
        if all(len(s) <= MAX_WIDTH for s in verse.splitlines()):
            return verse


def poetry_ids():
    """Find English poetry in the live catalog."""
    print("Reading the Project Gutenberg catalog...", file=sys.stderr)
    titles = re.compile(r"\b(poems|poetry|sonnets|verses|ballads|rhymes|limericks)\b", re.I)
    ids = set()
    with urlopen(f"{FEEDS}/pg_catalog.csv.gz") as data:
        catalog = gzip.open(data, "rt", encoding="utf-8")
        for book in csv.DictReader(catalog):
            if book["Type"] != "Text" or "en" not in book["Language"].split("; "):
                continue
            shelf = "Category: Poetry" in book["Bookshelves"]
            subject = "poetry" in book["Subjects"].lower()
            if shelf or subject or titles.search(book["Title"]):
                ids.add(book["Text#"])
    return ids


def public_domain_books(ids):
    """Gutenberg lists rights and download filenames in a separate feed."""
    rights = tqdm(total=len(ids), desc="Checking rights")
    with rights, urlopen(f"{FEEDS}/rdf-files.tar.bz2") as data:
        archive = tarfile.open(fileobj=data, mode="r|bz2")
        for entry in archive:
            number = Path(entry.name).parent.name
            if number not in ids or not entry.name.endswith(".rdf"):
                continue
            rights.update()
            info = archive.extractfile(entry).read().decode()
            if "<dcterms:rights>Public domain in the USA.</dcterms:rights>" not in info:
                continue

            files = re.findall(fr'/files/{number}/([^"]+\.txt)"', info)
            name = f"{number}-0.txt"
            if files and name not in files:
                name = files[-1]
            yield number, name


def download(book):
    number, name = book
    path = CACHE_DIR / f"{number}.txt"
    if path.exists():
        return path

    folder = "/".join(number[:-1]) or "0"
    base = f"{MIRROR}/{folder}/{number}"
    try:
        data = urlopen(f"{base}/{name}", timeout=60).read()
        text = data.decode("utf-8-sig")
    except UnicodeDecodeError:
        text = data.decode("latin-1")
    except HTTPError as error:
        if error.code != 404:
            raise
        # A few editions only have HTML.
        page = urlopen(f"{base}/{number}-h/{number}-h.htm", timeout=60).read().decode()
        text = html.unescape(re.sub(r"<[^>]+>", "", page))
    path.write_text(text, encoding="utf-8")
    return path


def main():
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    books = list(public_domain_books(poetry_ids()))
    paths = thread_map(download, books, max_workers=6, desc="Downloading books")
    seen = set()
    for path in tqdm(paths, desc="Scanning books"):
        text = path.read_text(encoding="utf-8").expandtabs()
        text = "\n".join(line.rstrip() for line in text.splitlines())
        # Two or more blank lines usually separate poems.
        for poem in re.split(r"\n{3,}", text):
            lines = poem.splitlines()
            if poem in seen or sum(bool(line) for line in lines) > MAX_LINES:
                continue
            verse = excerpt(lines)
            if verse:
                seen.add(poem)
                tqdm.write(f"https://www.gutenberg.org/ebooks/{path.stem}\n{verse}\n")
    print(len(seen), "candidates in", len(books), "books")


if __name__ == "__main__":
    main()
