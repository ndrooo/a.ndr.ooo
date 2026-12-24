---
title: a.ndr.ooo
description: Andrew Sherman's website
layout: base.vto
---

# Andrew Sherman

I'm **Andrew**, a software developer, gardener, and curious person in New York City. Learn more [about me](/about/#human), or contact me at [a@ndr.ooo](mailto:a@ndr.ooo). I sometimes collect things on [Are.na](https://www.are.na/andrew-sherman) too.

{{ set latestPost = search.pages("post").reverse()[0] }}

{{ comp link_card }}
## Latest: [{{ latestPost.title }}]({{ latestPost.url }})

{{ latestPost.date |> niceDate }}
{.subtitle}
{{ /comp }}

{{ comp link_card }}
{{ slot media }}
<img src="/doodles/website-stuff.webp" alt="Doodle of a paintbrush on a globe inside a web browser." width="256" height="256" viewBox="0 0 128 128" inline />
{{ /slot }}
## [Making websites](/web/)

My collection of inspiration, tools, and assets for making nice websites.
{{ /comp }}

{{ comp link_card }}
{{ slot media }}
<img src="/doodles/a11y.webp" alt="Doodle of a person surrounded by assistive technologies and representations of web browsing." width="256" height="256" inline />
{{ /slot }}
## [Web accessibility](/accessibility/)

Articles and other resources about building websites which are accessible to everyone!
{{ /comp }}

{{ comp link_card }}
{{ slot media }}
<img src="/doodles/nyc-ephemera.webp" alt="Doodle of a collection of NYC-related places and images." width="256" height="256" inline />
{{ /slot }}
## [NYC ephemera](/nyc-ephemera/)

Links to odd or unique things I've learned about New York City
{{ /comp }}

{{ comp main_footer { badges } / }}
