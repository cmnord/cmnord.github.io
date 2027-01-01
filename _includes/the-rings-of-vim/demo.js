// Visit each destination in turn, alternating vertical and horizontal sides.
// Round the corner between two centers without cutting across either one.
function outline([left, right, top, bottom], index, unit, height) {
  // Word motions can wrap onto a different line, reversing the endpoints.
  if (left[0] > right[0]) [left, right] = [right, left];
  const [x, y] = left;
  const [end, row] = right;
  let points = [left, top, right, bottom];
  if (!top) {
    if (x === end && y === row) return "";
    const mid = (x + end) / 2;
    // Space the two-key rings between the lines reached by j/k, { / } and gg/G.
    const reach = (y === row ? [0, 1.35, 1.66, 2.5, 0, 3.5][index] : 0.65) * unit;
    points = [
      left,
      [mid, Math.max(-unit / 2, Math.min(y, row) - reach)],
      right,
      [mid, Math.min(height + unit / 2, Math.max(y, row) + reach)],
    ];
  } else if (top[0] === bottom[0] && top[0] <= x) {
    // Paragraph and file jumps both land in column zero. Extend the outline
    // above and below them and bend the left edge in to meet gE.
    const edge = top[0];
    const above = Math.min(top[1], y, row) - unit / 2;
    const below = Math.max(bottom[1], y, row) + unit / 2;
    const center = (edge + end) / 2;
    points = [top, [center, above], right, [center, below], bottom];
    if (x > edge && x < end) {
      const inset = (x + edge) / 2;
      points.push([inset, bottom[1] - unit / 2], left, [inset, top[1] + unit / 2]);
    }
  }

  let path = `M${points[0]}`;
  points.forEach(([x, y], i) => {
    const [a, b] = points[(i + 1) % points.length];
    const radius = Math.min(Math.abs(a - x), Math.abs(b - y), unit) * 0.65;
    if (!radius) {
      path += ` L${a} ${b}`;
      return;
    }
    const dx = Math.sign(a - x) * radius;
    const dy = Math.sign(b - y) * radius;
    path +=
      i % 2 === 0
        ? ` V${b - dy} Q${x} ${b} ${x + dx} ${b} H${a}`
        : ` H${a - dx} Q${a} ${y} ${a} ${y + dy} V${b}`;
  });
  return path + " Z";
}

// Modules run after parsing, so both copies are ready to initialize.
document.querySelectorAll(".rings-of-vim").forEach((figure) => {
  const map = figure.querySelector(".motions");
  const poem = figure.querySelector("code");
  const caption = figure.querySelector(".caption");

  // Keep the blank lines for { and }, the indentation for ^ and the space after hour for $.
  const lines = [
    "A Lyttel Booke of Nonsense",
    "",
    "See here how the damsels of Spiers,",
    "Await the return of their Squires;",
    "    At the long-looked-for hour ",
    "    They wave from the tower,",
    "And light all the drawing-room fires.",
    "",
    "Randall Davies, 1912",
  ];
  poem.dataset.numbers = lines.map((_, i) => i + 1).join("\n");

  // Use offsets into the poem so word motions can cross line breaks.
  const text = lines.join("\n");
  const starts = Array.from(text.matchAll(/^/gm), (match) => match.index);
  const blanks = starts.filter((_, row) => !lines[row]);
  const characters = [];
  lines.forEach((line, row) => {
    if (row) poem.append("\n");
    // Give blank lines a visible cursor position.
    for (const [column, char] of Array.from(line || " ").entries()) {
      const node = document.createTextNode(char);
      characters[starts[row] + column] = node;
      poem.append(node);
    }
  });

  const origin = starts[4] + 18;
  let position, row, preferredColumn;
  const cursor = document.createElement("b");
  const mark = document.createElement("mark");
  const stops = Array.from({ length: 3 }, () => {
    const span = document.createElement("span");
    span.className = "stop";
    return span;
  });
  function clear(element) {
    if (element.firstChild) element.replaceWith(element.firstChild);
  }

  function clearPreview() {
    clear(mark);
    stops.forEach(clear);
  }

  function highlight(element, offset) {
    const node = characters[offset];
    node.replaceWith(element);
    element.append(node);
  }

  function moveTo(offset, key) {
    clear(cursor);
    position = offset;
    row = starts.findLastIndex((start) => start <= position);
    // j/k remember the intended column across shorter lines, including $.
    if (key !== "j" && key !== "k") {
      preferredColumn = key === "$" ? Infinity : position - starts[row];
    }
    highlight(cursor, position);
  }
  moveTo(origin);

  // Empty lines count as words except when moving forward with e or E.
  function words(pattern) {
    const matches = [...text.matchAll(pattern)];
    const end = (match) => match.index + Math.max(0, match[0].length - 1);
    return {
      starts: matches.map((match) => match.index),
      ends: matches.map(end),
      forwardEnds: matches.filter((match) => match[0]).map(end),
    };
  }
  const word = words(/\w+|[^\w\s]+|^$/gm);
  const WORD = words(/\S+|^$/gm);

  const lineEnd = (i) => starts[i] + Math.max(0, lines[i].length - 1);
  const previous = (stops) => stops.findLast((i) => i < position) ?? 0;
  const next = (stops) => stops.find((i) => i > position) ?? text.length - 1;
  function vertical(delta) {
    const i = row + delta;
    return lines[i] === undefined ? position : Math.min(starts[i] + preferredColumn, lineEnd(i));
  }

  // Each ring lists left, right, then (where applicable) up and down.
  const rings = [
    [
      ["h", () => Math.max(starts[row], position - 1), "Move one character left."],
      ["l", () => Math.min(lineEnd(row), position + 1), "Move one character right."],
      ["k", () => vertical(-1), "Move one line up."],
      ["j", () => vertical(1), "Move one line down."],
    ],
    [
      ["b", () => previous(word.starts), "Go back to a word’s start."],
      ["e", () => next(word.forwardEnds), "Go to the end of the word."],
    ],
    [
      ["ge", () => previous(word.ends), "Go to the previous word’s end."],
      ["w", () => next(word.starts), "Go to the next word’s start."],
    ],
    [
      ["B", () => previous(WORD.starts), "Go back to a WORD’s start."],
      ["E", () => next(WORD.forwardEnds), "Go to the end of the WORD."],
    ],
    [
      ["gE", () => previous(WORD.ends), "Go to the previous WORD’s end."],
      ["W", () => next(WORD.starts), "Go to the next WORD’s start."],
      ["{", () => previous(blanks), "Move back one paragraph."],
      ["}", () => next(blanks), "Move forward one paragraph."],
    ],
    [
      [
        "^",
        () => starts[row] + Math.max(0, lines[row].search(/\S/)),
        "Go to the first nonblank character.",
      ],
      [
        "g_",
        () => starts[row] + Math.max(0, lines[row].trimEnd().length - 1),
        "Go to the last nonblank character.",
      ],
    ],
    [
      ["0", () => starts[row], "Go to the start of the line."],
      ["$", () => lineEnd(row), "Go to the end of the line."],
      ["gg", () => 0, "Go to the first line."],
      ["G", () => starts.at(-1), "Go to the last line."],
    ],
  ];

  const colors = [
    "light-dark(#bc3547, #ff8497)",
    "light-dark(#aa4e0c, #ffa365)",
    "light-dark(#88670a, #eac353)",
    "light-dark(#227749, #72d49f)",
    "light-dark(#2266af, #82bbff)",
    "light-dark(#5945b8, #afa3ff)",
    "light-dark(#8c368f, #e3a0ea)",
  ];
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  poem.append(svg);
  const paths = rings.map(() =>
    svg.appendChild(document.createElementNS(svg.namespaceURI, "path")),
  );

  // Measure actual character centers, including spaces on blank lines.
  // Hovering changes only the active path. Moving the cursor changes all seven.
  function drawPaths() {
    const box = poem.getBoundingClientRect();
    const unit = parseFloat(getComputedStyle(poem).lineHeight);
    const range = new Range();
    rings.forEach((motions, index) => {
      const points = motions.map(([, destination]) => {
        range.selectNode(characters[destination()]);
        const rect = range.getBoundingClientRect();
        return [rect.left + rect.width / 2 - box.left, rect.top + rect.height / 2 - box.top];
      });
      paths[index].setAttribute("d", outline(points, index, unit, box.height));
    });
  }

  const byKey = new Map();
  let pulse;
  function deselect() {
    clearPreview();
    pulse?.cancel();
    map.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed", "false");
    caption.querySelector("[aria-current]")?.removeAttribute("aria-current");
    svg.querySelector(".active")?.classList.remove("active");
  }

  function select(key, move = false) {
    if (!key) {
      deselect();
      return;
    }
    const { button, pair, line, destination, index, direction } = byKey.get(key);
    if (!move && mark.firstChild && button.getAttribute("aria-pressed") === "true") return;
    deselect();
    button.setAttribute("aria-pressed", "true");
    const sweep = 360 / rings[index].length;
    figure.style.setProperty("--ink", colors[index]);
    map.style.setProperty("--start", direction - sweep / 2 + "deg");
    map.style.setProperty("--sweep", sweep + "deg");
    paths[index].classList.add("active");
    svg.append(paths[index]);

    // Switching between mirrors only moves the highlight.
    if (line.parentNode !== caption) caption.replaceChildren(...pair);
    line.setAttribute("aria-current", "true");

    const target = destination();
    if (move) {
      moveTo(target, key);
      drawPaths();
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        pulse = button.firstChild.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.42)", offset: 0.32 },
            { transform: "scale(1)" },
          ],
          { duration: 440, easing: "ease-out" },
        );
      }
    } else {
      if (target !== position) highlight(mark, target);
      let i = 0;
      for (const [, destination] of rings[index]) {
        const offset = destination();
        // Several motions can meet at the same character near a boundary.
        if (characters[offset].parentNode === poem) highlight(stops[i++], offset);
      }
    }
  }

  // A pin survives leaving the disk. A hover preview lasts only until exit.
  let pinned = null;
  let ignoreHoverUntilExit = false;
  function pin(key) {
    pinned = key;
    select(key);
  }

  function togglePin(key) {
    pin(pinned === key ? null : key);
  }

  rings.forEach((motions, index) => {
    const ring = document.createElement("div");
    ring.className = "ring";
    ring.style.setProperty("--ring", index + 1);
    map.append(ring);
    let pair;
    for (const [i, [key, destination, text]] of motions.entries()) {
      // Adjacent motions form a left/right or up/down pair.
      if (i % 2 === 0) pair = [];
      const line = document.createElement("div");
      line.appendChild(document.createElement("kbd")).textContent = key;
      line.appendChild(document.createElement("span")).textContent = text;
      pair.push(line);

      const button = document.createElement("button");
      button.type = "button";
      button.appendChild(document.createElement("kbd")).textContent = key;
      button.setAttribute("aria-label", key + " — " + text);
      button.setAttribute("aria-pressed", "false");
      ring.append(button);
      button.dataset.key = key;
      const direction = [270, 90, 0, 180][i];
      byKey.set(key, { button, pair, line, destination, index, direction });
      button.onfocus = () => select(key);
      button.onclick = (event) => {
        if (!event.detail) togglePin(key); // Keyboard and assistive technology.
      };
    }
  });
  select("E");

  let prefix = "";
  figure.addEventListener("focusout", (event) => {
    prefix = "";
    if (!figure.contains(event.relatedTarget)) select(pinned);
  });
  document.addEventListener("pointerdown", (event) => {
    if (!map.contains(event.target)) pin(null);
  });
  figure.onkeydown = (event) => {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.isComposing ||
      event.key === "Shift"
    )
      return;
    const key = prefix + event.key;
    prefix = "";
    if (event.key === "Escape") {
      pinned = null;
      clearPreview();
      moveTo(origin);
      select("E");
      drawPaths();
    } else if (key === "g") {
      prefix = "g";
    } else if (byKey.has(key)) {
      pinned = null;
      select(key, true);
    } else {
      return;
    }
    event.preventDefault();
  };

  function nearest(elements, distance) {
    return Array.from(elements).reduce((a, b) => (distance(a) <= distance(b) ? a : b));
  }

  function keyAt(event) {
    const key = document.elementFromPoint(event.clientX, event.clientY)?.closest("button");
    if (key && map.contains(key)) return key.dataset.key;

    // Split the disk halfway between rings, then split each ring by direction.
    // offsetWidth ignores rotation. Key positions include the mobile stagger.
    const distance = (element) => {
      const rect = element.getBoundingClientRect();
      return Math.hypot(
        event.clientX - rect.left - rect.width / 2,
        event.clientY - rect.top - rect.height / 2,
      );
    };
    const radius = distance(map);
    // The cursor owns the space halfway to the innermost ring.
    if (radius < map.firstElementChild.offsetWidth / 4) return null;
    const ring = nearest(map.children, (el) => Math.abs(radius - el.offsetWidth / 2));
    // Two-key rings still use left and right halves on the staggered layout.
    if (ring.children.length === 2) {
      const rect = map.getBoundingClientRect();
      return ring.children[event.clientX < rect.left + rect.width / 2 ? 0 : 1].dataset.key;
    }
    return nearest(ring.children, distance).dataset.key;
  }

  map.onpointerdown = (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    if (event.pointerType !== "mouse") map.setPointerCapture(event.pointerId);
    togglePin(keyAt(event));
    // Cross the other rings on the way out without changing the selection.
    ignoreHoverUntilExit = !!pinned;
  };
  map.onpointermove = (event) => {
    if (!event.isPrimary) return;
    const key = keyAt(event);
    if (map.hasPointerCapture(event.pointerId)) {
      pin(key);
    } else if (event.pointerType === "mouse") {
      if (!key) {
        ignoreHoverUntilExit = false;
        pin(null);
      } else if (!ignoreHoverUntilExit) {
        select(key);
      }
    }
  };
  map.onpointerleave = () => {
    ignoreHoverUntilExit = false;
    select(pinned);
  };
  figure.hidden = false;
  new ResizeObserver(drawPaths).observe(poem);
  document.fonts.ready.then(drawPaths);
});
