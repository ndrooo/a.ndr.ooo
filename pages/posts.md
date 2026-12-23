---
title: Posts - a.ndr.ooo
layout: base.vto
---

# Posts

{{ for post of search.pages('post').reverse() }}
  - {{post.date |> niceDate}} - [{{post.title}}]({{post.url}})
{{ /for }}