---
layout: post
title: The Rings of Vim
date: 2026-12-30
published: false
image:
  path: /assets/img/the-rings-of-vim/rings-of-vim-preview.png
  alt: Concentric rings of Vim motions, with E highlighted on the right.
noscript_image:
  path: /assets/img/the-rings-of-vim/rings-of-vim.png
  alt: Concentric rings of Vim motions. From inside “looked”, E moves the cursor to the final “r” in “long-looked-for”.
description: Interactive Vim navigation visualization
---

I made an interactive map of Vim motions.

Try navigating this poem with [Vim][vim]'s key bindings.
{% unless site.buttondown_email -%}
Hover over or tap a command to see where it lands.
{% endunless -%}
The concentric rings group complementary ways to travel up, down, left, and
right through text.

{% if site.buttondown_email %}
{:rings-image: width="480" style="display: block; max-width: 100%; height: auto; background-color: white;"}

[![{{ page.noscript_image.alt }}]({{ page.noscript_image.path | relative_url }}){: rings-image}
Try the interactive version][demo]
{: .caption}
{% else %}
{:rings-image: .narrow .invert-in-dark}

{% include the-rings-of-vim/demo.html %}
{% endif %}

Randall Davies, _A Lyttel Booke of Nonsense_ (Macmillan, 1912), 120,
[Project Gutenberg][poem-damsels-of-spiers].
{: .caption}

## Why I made this

While exploring [dictation][how-i-found-my-voice], [Redline][redline],
[Skydive][skydive], and other ways to navigate my computer hands-free, I've
been drawn back to true ol' Vim.

**Vim was the original navigation superpower.**

In undergrad I practiced Vim with Michael Goerz's [Vim quick reference
card][vimqrc]:

![Vim quick reference card with three columns of commands and their descriptions][vimqrc-img]

It's functional but not very visual.
What I really want is something like the [CSS-Tricks flexbox guide][css-tricks].

![CSS Flexbox poster showing how containers set direction, wrapping, and
alignment, and how items change order, size, and individual alignment][flexbox-img]

Inspo: [CSS Flexbox Poster][flexbox-poster], CSS-Tricks · [Full size][flexbox-img]
{: .caption}

This diagram from [VS Code Vim Academy][academy] by Kaisun (Julio) Chou
attempts to do this.

![Vim motions radiating from the cursor with other commands arranged along the
diagonals][academy-img]{: .narrow}

It reads like a fever dream, but there's something here...

So I made my own!

![Vim motions in concentric rings around the cursor,
from h, j, k, and l to 0, $, gg, and G.][rings-img]{: rings-image}

## Learning from the rings

It's hard to learn more than like two new Vim commands at once.
Here are my handful of takeaways:

### word vs. WORD

"Long-looked-for" is _five_ Vim words but one Vim WORD.

`long` `-` `looked` `-` `for`

Per Vim's [`:help word`][vim-help]:

> A **word** consists of a sequence of letters, digits and underscores, or a
> sequence of other non-blank characters, separated with white space (spaces,
> tabs, `<EOL>`).
>
> A **WORD** consists of a sequence of non-blank characters, separated with white
> space.

So capitalized variants `B`, `E`, and `W` seem somewhat useful, but just
spamming the lowercase command on repeat might be easier...

```txt
At the long-looked-for hour
       x--------------->
               W

At the long-looked-for hour
       x--->>----->>--->
         w  w  w   w w
```

What's easier, `W` or `wwwww`? Honestly...

### Let's try `e`

As someone who uses `b` and `w` all the time I'm somewhat convinced to try `e`.
Today instead of `e` I just use `whh` to go forward a word, then left twice.

```txt
At the long-looked-for hour
              x------<<>
                 Whh

At the long-looked-for hour
              x------>
                 E
```

_`whh` is poor man's `e`_{: .caption}

## Side quest: the perfect poem

I wanted to demonstrate the Rings of Vim navigation on a real poetry or prose
excerpt.

The excerpt needs to have a **unique landing point** for every navigation command,
which introduces some fun constraints.

### words within a WORD

The cursor has to start inside a word with punctuation on both sides of it, like
a double-hyphenated or hyphenated-and-possessive word.
The middle word needs to be at least 5 characters for `h` and
`l` to move 1 character over and `b` and `e` to move at least 2 characters over.

Like "mill-**wh<u>e</u>el**’s":

> Love planted a rose,
>   And the world turned sweet.
> Where the wheat-field blows
> Love planted a rose.
> Up the mill-**wh*e*el**'s prose
>   Ran a music-beat.
> Love planted a rose,
>   And the world turned sweet.
{: .monospace-quote}

Katharine Lee Bates, “Love Planted a Rose,” in _The Melody of Earth_, ed. Mrs.
Waldo Richards (Houghton Mifflin, 1918), 123, [Project Gutenberg][poem-love-planted-a-rose].
{: .caption}

I also liked:

- First strikes the new-**aw<u>a</u>ken**’d sense— ([The Second Birth][poem-the-second-birth])
- The storm is over—**th<u>e</u>re**’s the sun. ([Snow Bird][poem-snow-bird])
- Waves the seed-**cl<u>o</u>ud**’s gleaming gray ([A Song of Spring][poem-a-song-of-spring])
- You stand song-**fi<u>l</u>led**—and free! ([Envy][poem-envy])

### WORD in the ~middle of a line

The center WORD needs at least 2 characters to the left of it so `^` (first
nonblank character) and `gE` (previous WORD's end) land on different characters.

"A **kitchen-ga<u>r</u>den's** my delight" fails here:

> When skies are blue and days are bright
> A **kitchen-ga*r*den's** my delight,
> Set round with rows of decent box
> And blowsy girls of hollyhocks.
{: .monospace-quote}

Katharine Tynan, “The Choice,” in _The Melody of Earth_, ed. Mrs. Waldo Richards
(Houghton Mifflin, 1918), 223, [Project Gutenberg][poem-the-choice].
{: .caption}

```txt
A kitchen-garden's my delight,
<-----------x
      ^
A kitchen-garden's my delight,
<-----------x
     gE
```

The one-letter word "A" before the center WORD breaks the demo.

### Line in a paragraph, fudging indentation and spacing

The lines above and below have to be long enough for `k` and `j` to move just
one character up/down and stay in the same column.

"This poor **Black-Be<u>e</u>tle's** ill" fails here:

> &nbsp;   Oh, dear! Oh, dear!
>     I sadly fear
> This poor **Black-Be*e*tle's** ill;
>     And to him now
>     No use, I trow,
> Is the cleverest doctor's skill.
{: .monospace-quote}

F. A. S. Reid, “The Black-Beetle,” in _Comic Insects_
(Frederick Warne and Co., n.d.), 25, [Project Gutenberg][poem-black-beetle].
{: .caption}

```txt
    I sadly fear
               ^--x  k
This poor Black-Beetle's ill;
                 Vx  j
    And to him now
```

`k` moves 3 col to the left, `j` moves 1 col to the left. :/

And then finally to differentiate `0` / `^` and `g_` / `$` we need some
whitespace before/after the line.
I fudged this in _A Lyttel Booke of Nonsense_ -- the line has an indent in the
poem already, but I added one space at the end.

### A regex for the perfect poem

I asked AI to search [Project Gutenberg][catalog] for matching poems.
The script searches with a three-line rolling window and a regex:

| variable       | regex          | meaning                                                                                            | example  |
| -------------- | -------------- | -------------------------------------------------------------------------------------------------- | -------- |
| `WORD` (start) | `\S+?`         | non-blank text (`\S` = anything other than `\s`)<br/>consume as few characters as necessary (`+?`) | `long`   |
| `punctuation`  | `[^\w\s]`      | punctuation (anything other than a word character or whitespace)                                   | `-`      |
| `word`         | `[^\W\d_]{5,}` | five or more letters (`\w` without digits and underscores)                                         | `looked` |
| `punctuation`  | `[^\w\s]`      | punctuation (see above)                                                                            | `-`      |
| `WORD` (end)   | `\S+`          | non-blank text (see above)<br/>greedily consume as many characters as possible (just `+`)          | `for`    |

So all combined, the regex in Python is:

{% capture search_script %}{% include the-rings-of-vim/find_verse.py %}{% endcapture -%}

```python
import re

{{ search_script | split: "# %% Vim pattern" | last | split: "# %% Gutenberg search" | first | strip }}

match = re.fullmatch(WORD, "long-looked-for")
print(match.group(1))  # looked
```

The [full search script]({{ '/assets/the-rings-of-vim/find_verse.py' | relative_url }}) also
checks whether `k` and `j` can land in the same column on the neighboring lines.

Here's a run:

```console?prompt=%25&lang=zsh
% uv run find_verse.py
Reading the Project Gutenberg catalog...
Checking rights: 100% 4188/4188 [01:00]
Downloading books: 100% 4149/4149 [06:05]

...

https://www.gutenberg.org/ebooks/38438
  Love planted a rose.
  Up the mill-wheel's prose
    Ran a music-beat.

...

https://www.gutenberg.org/ebooks/75511
Await the return of their Squires;
    At the long-looked-for hour
    They wave from the tower,

...

Scanning books: 100% 4149/4149 [00:22]
34 candidates in 4149 books
```

The script downloads and caches 1 GB on the first run (takes ~15min).
Subsequent runs take <2 minutes.

So here's my contribution to the Vim cheat sheet world. Happy navigating!

{% if site.buttondown_email %}
[Try the interactive version][demo]
{% else %}
{% include the-rings-of-vim/demo.html repeat=true %}
{% endif %}

[academy]: https://kaisunc.github.io/vscodevimacademy/
[academy-img]: https://kaisunc.github.io/vscodevimacademy/data/images/cheatsheetLight.png
[catalog]: https://www.gutenberg.org/ebooks/offline_catalogs.html
[css-tricks]: https://css-tricks.com/snippets/css/a-guide-to-flexbox/#justify-content
[demo]: {{ page.url | relative_url }}#rings-of-vim
[flexbox-img]: /assets/img/the-rings-of-vim/css-tricks-flexbox.png
[flexbox-poster]: https://css-tricks.com/product/css-flexbox-poster-print-version/
[how-i-found-my-voice]: /how-i-found-my-voice.html
[poem-a-song-of-spring]: https://www.gutenberg.org/cache/epub/53732/pg53732-images.html#A_SONG_OF_SPRING
[poem-black-beetle]: https://www.gutenberg.org/cache/epub/43834/pg43834-images.html#Page_25
[poem-damsels-of-spiers]: https://www.gutenberg.org/cache/epub/75511/pg75511-images.html#Page_120
[poem-envy]: https://www.gutenberg.org/cache/epub/34001/pg34001-images.html#envy
[poem-love-planted-a-rose]: https://www.gutenberg.org/cache/epub/38438/pg38438-images.html#Page_123
[poem-snow-bird]: https://www.gutenberg.org/cache/epub/47293/pg47293-images.html#Page_90
[poem-the-choice]: https://www.gutenberg.org/cache/epub/38438/pg38438-images.html#Page_223
[poem-the-second-birth]: https://www.gutenberg.org/cache/epub/29090/pg29090-images.html#stcvol1_FNanchor_362_1_330
[redline]: https://echoecho.ai
[rings-img]: /assets/img/the-rings-of-vim/rings-of-vim-only.png
[skydive]: https://openai.com/index/meet-skydive/
[vim]: https://en.wikipedia.org/wiki/Vim_(text_editor)
[vim-help]: https://vimhelp.org/motion.txt.html#word
[vimqrc]: https://michaelgoerz.net/refcards/vimqrc.pdf
[vimqrc-img]: https://michaelgoerz.net/refcards/vimqrc_preview.webp
