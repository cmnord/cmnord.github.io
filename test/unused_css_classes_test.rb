# frozen_string_literal: true

require_relative "test_helper"

require "crass"
require "kramdown"
require "kramdown-parser-gfm"
require "nokogiri"
require "yaml"

class UnusedCssClassesTest < Minitest::Test
  REPO_ROOT = File.expand_path("..", __dir__)
  # Rouge generates these entire stylesheets, including tokens no post uses.
  ROUGE_STYLES = %w[_includes/css/syntax.css _includes/css/syntax-dark.css].freeze

  JAVASCRIPT_CLASSES = Set[
    # assets/js/code-wrap.js
    "code-wrap-toggle",
    # _includes/the-rings-of-vim/demo.js
    "ring", "stop", "active",
  ].freeze

  def test_authored_css_classes_are_referenced
    paths = Dir.glob("**/*.{css,html,liquid,md}", base: REPO_ROOT)
    paths.reject! { |path| path.start_with?("_site/", "vendor/", "node_modules/", "test/") }
    sources = (paths - ROUGE_STYLES).to_h { |path| [path, File.read(File.join(REPO_ROOT, path))] }

    settings = YAML.safe_load_file(File.join(REPO_ROOT, "_data/settings.yml"))
    icons = settings.fetch("social", []).filter_map { |item| "fa-#{item["icon"]}" if item["icon"] }
    unused = unused_classes(sources, icons)
    assert_empty unused, "Unused CSS classes:\n#{unused.join("\n")}"
  end

  def test_class_references_in_post_includes
    unused = unused_classes(
      "_includes/post/demo.css" => <<~CSS,
        /* .comment */
        @media (max-width: 510px) {
          pre.poem:has(.unused) .ring.active { background: url(demo.png); }
        }
      CSS
      "_includes/post/demo.html" => <<~HTML,
        <style>.inline, .missing { content: ".text"; }</style>
        <pre class="poem{% if page.large %} large{% endif %}"></pre>
      HTML
      "_posts/post.md" => <<~MD
        Caption
        {: .inline}

        ```html
        <div class="missing"></div>
        ```
      MD
    )

    assert_equal ["_includes/post/demo.css: .unused", "_includes/post/demo.html: .missing"], unused
  end

  private

  # Scan source so drafts and both branches of conditional templates are covered
  # without a build. Compare class names across files, including inline demos.
  def unused_classes(sources, icons = [])
    declared = {}
    # jemoji and Rouge add these during the site build.
    referenced = Set["emoji", "highlight"].merge(icons).merge(JAVASCRIPT_CLASSES)

    sources.each do |path, source|
      if path.end_with?(".css")
        declared[path] = css_classes(source)
      else
        document = parse_markup(path, source)
        document.css("[class]").each { |node| referenced.merge(node["class"].split) }
        declared[path] = document.css("style").flat_map { |node| css_classes(node.text) }
      end
    end

    declared.flat_map do |path, classes|
      classes.uniq.sort.filter_map { |name| "#{path}: .#{name}" unless referenced.include?(name) }
    end
  end

  def parse_markup(path, source)
    markup = source.gsub(/\{%[- ]*comment\b.*?endcomment\s*-?%\}/m, "")
    markup.gsub!(/\{%.*?%\}|\{\{.*?\}\}/m, " ")
    if path.end_with?(".md")
      markup = Kramdown::Document.new(markup, input: "GFM", syntax_highlighter: nil).to_html
    end
    Nokogiri::HTML5.parse(markup)
  end

  # A class is a dot followed by a CSS identifier, including inside :is() and
  # :has(). Tokenizing keeps comments, URLs, strings and decimals out of the set.
  def css_classes(css)
    Crass::Tokenizer.tokenize(css).each_cons(2).filter_map do |dot, name|
      name[:value] if dot[:raw] == "." && name[:node] == :ident
    end
  end
end
