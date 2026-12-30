---
title: "Formatting guide: everything a post can hold"
description: "A draft for looking up syntax. It only appears on your own machine."
date: 2026-12-21
subtopics: [llms]
draft: true
---

Plain text, with **bold**, *italics* and a [link](https://docs.astro.build/). A footnote looks like this.[^1]

## Maths

Inline maths, such as $d_k$, or on its own line:

$$
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

## Code

```python
import torch

def attention(q, k, v):
    scores = q @ k.transpose(-2, -1) / k.size(-1) ** 0.5
    return torch.softmax(scores, dim=-1) @ v
```

## Quotes and lists

> A quotation is set like this.

1. First item
2. Second item

## Tables

| Symbol | Meaning | Shape |
|---|---|---|
| Q | Query | n × d |
| K | Key | n × d |

## Images

Put the image next to the post and write `![description](./image-name.png)`. It is compressed when the site builds.

## Writing in Vietnamese

Add `lang: vi` to the block at the top of the post.

[^1]: The footnote text.
