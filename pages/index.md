---
title: a.ndr.ooo
description: Andrew Sherman's website
---

# Andrew Sherman

I'm **Andrew**, a software developer, gardener, and curious person in New York City. Learn more [about me](/about/#human), or contact me at [a@ndr.ooo](mailto:a@ndr.ooo). I sometimes collect things on [Are.na](https://www.are.na/andrew-sherman) too.

{% assign latestPost = collections.post.last %}

<section-card>
    <h2>
        Latest:
        <a href="{{latestPost.url}}">
            {{latestPost.data.title}}
        </a>
    </h2>
    <p class="subtitle">{{latestPost.date | niceDate}}</p>
</section-card>

<section-card title="Making websites" src="/website-stuff.svg" alt="Pixelated doodle of a paintbrush on a globe inside a web browser." href="/web/">

My collection of inspiration, tools, and assets for making nice websites.

</section-card>

<section-card title="Web accessibility" src="/a11y.svg" alt="Pixelated doodle of a person surrounded by assistive technologies and representations of web browsing." href="/accessibility/">

Articles and other resources about building websites which are accessible to everyone!

</section-card>

<section-card title="NYC ephemera" src="/nyc-ephemera.png" alt="Pixelated doodle of a collection of NYC-related things: the Keano eye-in-pyramid, the Chrysler building and AT&T long lines building, a Redbird train, the parks department logo, a pigeon and a rat." href="/nyc-ephemera/">

Links to odd or unique things I've learned about New York City

</section-card>

<main-footer />
