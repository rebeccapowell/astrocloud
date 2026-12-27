---
title: "Always Zoom Out: The Changing Economics of Personal Software"
author: Rebecca Powell
pubDatetime: 2026-12-27T12:37:00+01:00
featured: false
draft: false
tags:
  - AI
  - Software
  - Economics
  - Paradigm Shift
  - Dotcom
description: "The proliferation of personal software is not an economic failure. It is an experiment in what happens when the cost of creating software falls, and a reminder that value and power move during technological paradigm shifts."
---

This morning I came across a rather interesting discussion on Hacker News: [Tell HN: Everyone is building something and no one is using anything](https://news.ycombinator.com/item?id=51061881).

The author raises a genuine problem. People are producing an extraordinary amount of software with AI. Even useful projects struggle to attract users because the people who might have used them are busy building their own.

I think the observation is correct. I am less convinced that it is a problem in quite the way the author suggests.

I have an old adage: **always zoom out.**

If we restrict our view to the current moment, the proliferation of software looks like a serious imbalance between supply and demand. If we zoom out, we can see a familiar feature of technological paradigm shifts: a period of intense experimentation before new patterns of use, business models and institutions emerge.

There is, however, an important difference this time. The economics that made it necessary to sell software to other people are themselves changing.

## Software with one user is not a failed product

One participant in the discussion describes writing a file manager, a music practice tool, a sprint viewer for Jira and an organisational chart application. They use these applications regularly. Another describes writing a local media player with exactly the features they want.

These people are solving problems. They are not necessarily looking for customers.

Why should we judge the success of their software by the number of people who download it?

Consider a small business with an unusual reporting requirement. Historically, it could buy an application and adapt its process to the application, pay someone to develop a specific solution, or make do with Excel. The decision was seldom about which solution best met the requirement. It was about which solution was economically realistic.

AI makes a fourth option increasingly viable: describe the requirement and create or adapt a small application that does exactly what is needed.

The same applies to the individual. A piece of software that saves me an hour a week can be a worthwhile investment even if I am its only user. A program that solves a problem I have today does not have to become a product that somebody else buys tomorrow.

Perhaps computing is finally becoming genuinely personal.

## The economics of the first copy are changing

In 1998, Carl Shapiro and Hal Varian published [*Information Rules: A Strategic Guide to the Network Economy*](https://store.hbr.org/product/information-rules-a-strategic-guide-to-the-network-economy/863X). Their analysis starts from an important characteristic of information goods. They typically cost a great deal to produce the first time, but very little to reproduce.

Software is a classic example. Writing and testing an application can require years of investment. Distributing another copy of the completed application is relatively cheap. A software company can recover those initial costs by selling the same product to many customers.

The Internet reduced the cost of distribution. AI is reducing the cost of creating the first copy, and of creating a competing implementation.

That second change is important. It alters the economics of competition. A vendor cannot assume that a customer who has a particular need must either accept the available commercial products or undertake a prohibitively expensive development project.

This does not mean that software development is free. Nor does it mean that maintaining software is free. It means that the threshold at which building or adapting software makes economic sense is moving.

In October 2026, Brandon Thomas used AI to create ArtCraft, a suite of seven open-source applications modelled on Adobe products. [PhotoCraft](https://github.com/storytold/photocraft), for example, is a photo editor written in Rust.

It is tempting to see this as proof that anybody can now replicate Adobe. That would be premature. An [analysis by Software Improvement Group](https://www.softwareimprovementgroup.com/blog/artcraft-adobe-clone-ai-code-quality/) in November found significant weaknesses in the maintainability and architecture of the code. A familiar interface is not evidence that an application can replace years of work on compatibility, performance and reliability.

But the experiment is still significant. A development project that would previously have required a very different level of investment has become conceivable for a small team.

Nor would a company seeking an alternative to SAP have to recreate SAP in its entirety. Replacing the complete product remains an extraordinarily difficult undertaking. Replacing a specific workflow, or implementing the subset of capabilities that a particular company needs, is a different proposition.

The real question is whether the long-term cost of building, operating and assuring a replacement is lower than the cost of buying, adapting and depending on the existing product.

I explored that distinction earlier this year in [SaaS Was a Compromise](/posts/return-on-intelligence-04-saas-was-a-compromise). It applies just as much to personal computing as it does to enterprise software.

## We have been here before

Those of us who remember the early days of personal computing will recognise something of the shareware era in this.

People wrote small programs, often to solve their own problems, and shared them through computer user groups and bulletin board systems (BBSs). In the early 1980s, Andrew Fluegelman and Jim Knopf distributed their applications and asked users for voluntary payments. Some of these projects grew into successful businesses. The [Association of Shareware Professionals' historical archive](https://asp-software.org/history/the-history-of-shareware-psl/) describes that development.

As the volume of software grew, discovery itself became a business opportunity. Download sites offered a way to find software and gave developers access to a larger audience.

CNET [launched Download.com in 1996](https://www.washingtonpost.com/archive/business/2002/09/29/downloading-for-dollars/62034595-1030-4bb9-8b68-29327e96e902/). By the time of its [2005 annual report](https://www.sec.gov/Archives/edgar/data/1015577/000119312506056762/d10k.htm), CNET described a site used by tens of millions of people each month. Its business already included advertising revenue tied to user actions such as software downloads.

[CBS acquired CNET in 2008](https://ir.paramount.com/static-files/231b818b-7167-4d51-b807-1d37fcc03ece#page=7). In 2011, the developer of Nmap [documented how Download.com bundled unwanted third-party software with legitimate downloads](https://insecure.org/news/download-com-fiasco.html). A service that had helped people find and obtain useful software was now using the software to distribute other products.

It is a particularly good historical example of what Cory Doctorow would later call [enshittification](https://pluralistic.net/2023/01/21/potemkin-ai/).

The lesson is not that every intermediary is bad. Download sites provided a genuinely useful service. The problem arises when an intermediary gains sufficient control over access to a market that it can extract increasing value from the people it originally helped.

That is a pattern we should recognise when considering the future of personal software.

## What the dotcom era can teach us

I wrote earlier this year in [Echoes](/posts/return-on-intelligence-01-echoes) about the business cards I still have from the people I met in San Francisco during the dotcom bubble. Most of the companies represented by those cards no longer exist. The Internet, of course, does.

There was a book that seemed to follow people around the startup scene at the time: [*Net Gain: Expanding Markets Through Virtual Communities*](https://www.johnhagel.com/books/), by John Hagel III and Arthur Armstrong, published by Harvard Business School Press in 1997.

![A copy of Net Gain from my earlier essay](/assets/posts/ai-series/netgain.jpg)

The authors had already explored the subject in their 1996 Harvard Business Review article, [The Real Value of On-Line Communities](https://hbr.org/1996/05/the-real-value-of-on-line-communities).

What they recognised was that the commercial potential of the Internet was not simply in providing access to information or distributing products more efficiently. People would come together around shared interests. They would exchange knowledge, develop relationships and influence each other's decisions. Commerce would emerge around those communities.

In that sense, the BBS was an early expression of something that would later become social media. The book did not predict Facebook by name. It did identify the economic potential of the relationships that Facebook and others would eventually monetise.

The dotcom crash did not invalidate that idea. It demonstrated that recognising a technological shift and identifying the companies that will capture its value are two very different things.

There is also a lesson in the fate of America Online (AOL). AOL initially offered millions of users a managed environment containing much of what they wanted from online services. It wanted to be the Internet for those users. But the Internet was becoming something much broader than any one company could control. AOL [had to adapt to the open web](https://www.computerhistory.org/revolution/the-web/20/387). Its original position as a gateway did not guarantee permanent ownership of the emerging market.

What I find interesting is that the open Internet reduced the power of some intermediaries, only for new intermediaries to acquire enormous power as the market matured.

That is not a contradiction. It is part of the history of the paradigm shift.

## The narrow viewport of a paradigm shift

Carlota Perez gives us a useful framework for understanding such transitions in her 2002 book, [*Technological Revolutions and Financial Capital: The Dynamics of Bubbles and Golden Ages*](https://carlotaperez.org/books/).

In [Chapter 3, page 27](https://carlotaperez.org/wp-content/downloads/books/btr-en/PEREZ_TRFC_Ch%203.pdf#page=6), she describes why technological revolutions attract bursts of entrepreneurial activity:

> the great clusters of talent come forth after the revolution is visible and because it is visible.

A new technology opens possibilities that did not previously exist, or that were previously too expensive to pursue. The sudden proliferation of experiments is a consequence of that change.

Perez distinguishes an installation period from a deployment period. During installation, the new technology spreads, entrepreneurs experiment, investment flows into infrastructure and speculative expectations can grow beyond what the economy can sustain. During deployment, society and its institutions adapt, and the technology becomes more deeply integrated into everyday economic activity.

Consolidation is part of that process. In [Chapter 7, page 76](https://carlotaperez.org/wp-content/downloads/books/btr-en/PEREZ_TRFC_Ch%207.pdf#page=6), she describes how the competition of the frenzy phase has:

> led production capital to form oligopolies

This does not mean that AI will follow precisely the same timetable as the railways or the Internet. Perez offers an interpretation of historical patterns, not a calendar with which to predict the future.

It does suggest that we should be wary of interpreting the current phase of AI as a permanent condition.

We are in the process of discovering which things we can now make that we could not make economically before. We are also discovering which things we should not bother making. Some of this software will disappear. Some will become conventional products. Some will become reusable components of much more ambitious systems. Much of it may remain personal software, and that is perfectly legitimate.

## Where will the value move?

The economics of supply and demand have not ceased to apply. The underlying conditions have changed.

As the cost of a competing implementation falls, the scarcity of packaged software becomes a less reliable basis for a business. Some value will move towards things that remain difficult to create or reproduce.

For example:

- The knowledge of what people actually need.
- Access to authoritative data and reliable services.
- Long-term maintenance, security, independent assurance and accountability.
- The relationships and trust that make communities and organisations work.
- The infrastructure that allows many independently created capabilities to work together.

There is an important distinction here between software and the service that software enables. I may be able to write my own banking application. That does not give me a bank, a regulated financial service or access to the payment networks. I may be able to write my own messaging application. That does not give me the relationships I have with other people.

This is why I am not convinced that the future is simply one of increasingly isolated individuals, each generating their own software in a private cocoon. Humans are social beings. The Internet did not eliminate that characteristic. AI will not eliminate it either.

What might change is the way we express our needs through software and the way that software connects us.

I suspect we will see much more consolidation of the underlying capabilities and infrastructure than of the application itself. Common protocols, reliable services, adaptable components and portable data could support a vast diversity of personal applications.

But there is an obvious danger. If the agent that creates my software also controls my knowledge, my access to services, which suppliers I discover and which tools it recommends, it could become the new AOL or Download.com.

We should be able to change our agent without losing our history, our data or the ability to use the capabilities we have acquired. Local execution, open protocols and portable memory matter for economic reasons as well as technical ones. They preserve the option to leave.

## Always zoom out

In the long run, the question is not whether everyone will write their own software. Nor is it whether software companies will cease to exist. Neither is the question that interests me most.

What interests me is how the falling cost of expressing an idea in software will change what we consider economically viable, how we organise work, how people form communities and where power accumulates.

The early shareware authors could not have predicted the App Store. The founders of bulletin board systems could not have predicted the full business model of Facebook. The people building dotcom companies could see the significance of the Internet but not necessarily the shape of the mature Internet economy.

We are in a similar position today. We can see that the cost of creating software and the cost of replacing it are changing. We cannot yet see all the consequences.

The Hacker News discussion is therefore interesting to me for a rather different reason than the one the original poster intended. It is evidence that the economic assumptions on which we built an entire industry are starting to change.

The present is a very useful place from which to observe a paradigm shift. It is a rather poor place from which to extrapolate its ultimate destination.
