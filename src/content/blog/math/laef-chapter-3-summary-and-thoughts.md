---
title: "LAEF Chapter 3 Summary & Thoughts"
description: "Chapter 3 of LAEF, the book “Linear Algebra, Essence and Form”: linear maps, kernel, image and quotient spaces."
date: 2026-08-03
subtopics: [linear-algebra]
series: { name: laef, part: 3 }
---

## Linear maps

Chapter 3 is about linear maps. The core idea is that a linear map takes one vector space to another while preserving the linearity of the spaces.

Here we also look at isomorphisms, which adds two properties of a linear map: being distinct (one to one) and being complete (onto).

## Image and kernel

Then come the image and the kernel:

- **The kernel** is the space that disappears. It is not carried over to the new space, or it collapses, under the linear map $T$.
- **The image** can simply be understood literally: it is the subspace of the linear map $T$, or in other words the subspaces of $W$.

## Rank, nullity and quotient spaces

After that the chapter turns to rank and nullity. Rank is the dimension of the image of $T$, and nullity is the dimension of the kernel.

It then introduces the quotient space, to say more about the concepts and definitions of the spaces we need to care about when we look at a linear map.

## Coimage and cokernel

The idea of a quotient leads to the coimage and the cokernel, which are quotient spaces of the spaces we looked at earlier, the image and the kernel.

We come to understand the purpose and the meaning of the spaces $\ker T$, $\text{im } T$, $\text{coim } T$ and $\text{coker } T$ of a linear map $T$.

This theory is also connected directly to matrices. That leads into the next part, on bases and coordinates, where we start using matrices and numbers to represent spaces.

## Corrections (31 Dec 2026)

The image is one particular subspace of $W$: the set of all $T(v)$. The coimage and cokernel are quotients by the kernel and the image: $\text{coim } T = V / \ker T$ and $\text{coker } T = W / \text{im } T$.
