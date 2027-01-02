# [clairenord.com](http://clairenord.com)

- Original theme: [Lagrange][lagrange]
- Design input: [Noah][noah]
- Design principles: [1][mfsite], [2][bettermfsite]
- Medium blog posts imported by [`medium-to-jekyll`][m2j]

## Style guide

Our typography follows [Substack’s default theme][substack].
We use Spectral for prose (`19px` on desktop, `17px` at widths up to `768px`),
`1.6` line height, `20px` paragraph spacing, and bold system sans-serif
headings.
[Post and page titles](_includes/css/post.css) stay at `32px` on all screens.

Our one departure is [H3](_includes/css/base.css).
We use **10/8** of the body font size (`1.25em`) instead of 11/8 so subsections
are easier to distinguish from sections.

Google Fonts supplies Spectral and Source Code Pro.

## Setup

This project uses [mise][mise] to install and run the tools pinned in
`mise.toml`. Install and activate mise once, then run the setup script to
install Ruby, Bundler, [Oxfmt and Oxlint][oxc], and the project's gems:

```sh
./scripts/setup.sh
```

Conductor workspaces bootstrap mise automatically when it is not already
installed. If your shell cannot find `mise` after setup, add its default install
location to `PATH` for the current shell:

```sh
export PATH="$HOME/.local/bin:$PATH"
```

## Development

Run `./scripts/serve.sh` and open <http://localhost:4000>.

To format, run `mise exec -- oxfmt .`. Oxlint checks JavaScript files with its
default rules, and CI fails on warnings. These checks work without a site build.

```sh
mise exec -- oxfmt --check .
mise exec -- oxlint --deny-warnings .
mise exec -- bundle exec ruby test/run.rb
```

To verify a production build, run:

```sh
JEKYLL_ENV=production mise exec -- bundle exec jekyll build --strict_front_matter
mise exec -- ./scripts/check-html.sh
```

## Newsletter publishing

After deploying to `main`, GitHub Actions sends newly published posts to Buttondown.
Create `BUTTONDOWN_API_KEY` with **Emails** and **Sending** write access.

Preview the email with:

```sh
mise exec -- bundle exec ruby scripts/publish-to-buttondown.rb \
  --output html _posts/your-post.md > /tmp/newsletter-preview.html
open /tmp/newsletter-preview.html
```

Use `--output json` to print the API payload. Jekyll posts with `published: false`
are not sent. Workflow retries are safe because Buttondown deduplicates each
request using a SHA-256 idempotency key derived from the post's canonical URL.

## License

Open sourced under the [MIT license][license].

[bettermfsite]: http://bettermotherfuckingwebsite.com/
[lagrange]: https://github.com/LeNPaul/Lagrange
[license]: https://github.com/cmnord/cmnord.github.io/blob/main/LICENSE.md
[m2j]: https://github.com/Donohue/medium-to-jekyll
[mfsite]: http://motherfuckingwebsite.com/
[mise]: https://mise.jdx.dev/
[noah]: http://noahmoroze.com
[oxc]: https://github.com/oxc-project/oxc
[substack]: https://data4democracy.substack.com/p/parties-are-electable-not-candidates
