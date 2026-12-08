---
layout: post
title: "How I found my voice"
date: 2026-12-04
image:
  path: /assets/img/how-i-found-my-voice/tacit-demo-poster.jpg
  alt: Claire wearing Tacit headphones and looking down at a laptop.
  width: 960
  height: 540
shared:
  - name: Hacker News
    url: https://news.ycombinator.com/item?id=50813556
  - name: X
    url: https://x.com/cnord19/status/2128992066000847242
  - name: Bluesky
    url: https://bsky.app/profile/cnord19.bsky.social/post/3n3uwez44gc2x
---

I never thought I would be a person who dictates.

I'm annoyed by people talking on speakerphone on the train.
I have the typical millennial/Gen Z anxiety about placing phone calls.
And I never send voice memos.
All the Europeans send each other WhatsApp voice memos.
My friend was _broken up with_ via voice memo by a European.

I'm also comfortable writing -- I'm a decently competent writer.
I visualize spelled-out English captions in my head while other people talk,
and enjoy helping my friends revise tricky emails.

**And yet**, I love dictation now.
I changed as a person!
I want to explain and evangelize this change to other people.

- [Voice Town](#voice-town)
- [Humans deserve clear communication](#humans-deserve-clear-communication)
- [Can good writing and good thinking come out of voice?](#can-good-writing-and-good-thinking-come-out-of-voice)
- [Yapping flow state](#yapping-flow-state)
- [Silent speech](#silent-speech)
{: .table-of-contents}

## Voice Town

Dictation is useful because so much of my work now is **prompting**.

![The eight stages of Gas Town, from occasional code completion to running
parallel agents and building your own orchestrator.][gastown-figure]

_Figure 2 from Steve Yegge’s [“Welcome to Gas Town”][gastown]._
{: .caption}

Around stage 6/7 of Gas Town you're prompting more than looking at code.
When you're prompting instead of coding, you can use natural language, and
therefore dictate.
I don't need to prompt specific `camelCaseFunctionNames` dictation could never
get.

Here's Gas Town stage 7 for me: you have a bunch of agents, maybe 5-10, and your
task loop is to iterate over them to check which one needs you, then direct it.
There's a lot of waiting time between turns, so you fill the time to be more
productive with more agents.
You context-switch between more and more agents until you can't keep them in
your head or explain your intentions any more.

For example if I have 5 agents, I go through 1, 2, 3, 4, 5, 2, and then 4.
And then 5 is ready for me again.
It's like I'm working the phones all day.

{% include how-i-found-my-voice/working-the-phones.html %}
_Gas Town stage 7 for me_
{: .caption}

## Humans deserve clear communication

Dictation doesn't work for me when talking to other people.
I don't shoot off quick texts straight from the hip.
Humans deserve clear communication, as some dictation detractors
[note][wispr-nytimes].

When I text someone, I compose a message, type really slowly, half-type it,
retype it, edit the beginning, edit the middle, edit the end...
It goes through five revisions before sending.

{% include local-video.html
  src="/assets/video/how-i-found-my-voice/typing-example.mp4"
  poster="/assets/img/how-i-found-my-voice/typing-example-poster.jpg"
  title="Typing a text message, deleting it, and retyping it"
  caption="Type, delete, retype, reorder, send"
  autoplay=true
  loop=true
  muted=true
  controls=false
  max_width="360px"
%}

Dictation isn't helpful when you're precious about the output like this.

But when talking to AI, that's a non-issue. It might even be a positive.
The more context the agent has from you, the better.
And naturally, **I say a lot more than I just type**.

You don't need to be precious about the "um"s or the "uh"s or restating stuff.
I don't do minor edits.
**If I say the same thing twice, it just means it's twice as important.**

![Example dictation at 1:33pm where duplicate references of "directory location"
are highlighted in yellow three times and duplicate references to "new/different
policies" are highlighted in teal two times][dictation-example]

representative run-on dictation from today (not fit for human consumption)
{: .caption}

On a recent trip with my friend [Alex][alex], I was dictating some work in our
hotel room.
I thought, "Oh, I wish I could get him hooked on dictation!"
But not only does he _not_ have a desk job (he's a composer, music director, and
teacher), he has a talking-to-humans job, not a talking-to-agents job.

You owe people clarity.
But if you're talking to agents, you can be sloppy.

## Can good writing and good thinking come out of voice?

Though dictation is sloppy, I think good writing can absolutely come out of
voice -- it's helped me get ideas out and reference specific phrasings that feel
authentic.
It **breaks the dam of expression** for me.

Can dictation produce good thinking?
My dictation is more of a read-along-and-react flow than a read, digest, respond
flow.
Dictating while reading closes the gap between thinking and expression faster.

My friend said that the act of holding a pen and moving it side to side while
writing activates both sides of your brain.
That's a bit too woo-woo for me, but obviously the experience of writing vs.
dictating is different.
Dictating can be a helpful tool for thinking but you gotta reflect on the words
after.

## Yapping flow state

For my work now, I'm usually reading what the AI wrote or built, then critiquing
it in conversation.
Some of my best work with people at Apple or Samsara took place in a
conference room with a similar format!
Just not 5 meetings in parallel where I'm running between rooms.

The fewer "turns" it takes to get the goal across, the better.
Talking through my intent brings out hidden requirements and priorities that might
otherwise take another round to explain.

Voice Town naturally leads into Visual Town. Once I can say "this" or "that,"
I want to reference my screen so the agent knows what "this" is.
That's what we're trying with [Redline][redline] now
:slightly_smiling_face:

{% include local-video.html
  src="/assets/video/how-i-found-my-voice/redline-demo.mp4"
  poster="/assets/img/how-i-found-my-voice/redline-demo-poster.jpg"
  title="jynnie redlining a to-do app with a coding agent"
  autoplay=true
  loop=true
  muted=true
%}

"me redlining with my coding agent," from [jynnie on X][redline-tweet]
{: .caption}

## Silent speech

Once you naturally want to dictate because it's fast, you run into the problem
of dictating in front of other people.

Talking to agents is embarrassing in front of other people.
I'm not one of those crass people calling their loving family on speakerphone!
I have a kind of petit-bourgeois, WASP-y resistance to speaking _in front of_
other people but not _to_ them.
Dictation feels excessive because it consumes the shared resource of our
airspace.

So I still don't free-yap to the computer in a shared space.
Enter [silent speech][silent-speech]!
It hits the right point in the trade-off space of speed vs. bother to other
people.

{% include how-i-found-my-voice/expression-axes.html %}

I'm excited for consumer hardware like [Tacit][tacit] and [Subvocal][subvocal]
coming out in this space.

{% include local-video.html
  src="/assets/video/how-i-found-my-voice/tacit-demo.mp4"
  poster="/assets/img/how-i-found-my-voice/tacit-demo-poster.jpg"
  title="My first time trying silent speech with Tacit"
  autoplay=true
  loop=true
  muted=true
%}

"my first time trying Tacit was amazing! as a dictation lover this just makes sense 🗣️" from [Claire Nord on X][tacit-demo-tweet]
{: .caption}

In the meantime, I never thought that I would love dictation, and now I do.
I would encourage anyone similar to me to try it.
More people should be on this train!
Just wear noise-canceling headphones.&nbsp;♦

[alex]: https://www.alexngomusic.com
[dictation-example]: {{ site.baseurl }}/assets/img/how-i-found-my-voice/run-on-dictation.png
[gastown]: https://yegge.ai/essays/welcome-to-gas-town/#bbd4
[gastown-figure]: {{ site.baseurl }}/assets/img/how-i-found-my-voice/gastown-dev-evolution.png
[redline]: https://echoecho.ai/redline
[redline-tweet]: https://x.com/jynniit/status/2123519487257514205
[silent-speech]: https://en.wikipedia.org/wiki/Subvocal_recognition
[subvocal]: https://subvocal.company
[tacit]: https://www.tacit.ai/
[tacit-demo-tweet]: https://x.com/cnord19/status/2128206442079604797
[wispr-nytimes]: https://www.nytimes.com/2026/08/19/magazine/ai-dictation-app-wispr.html
