---
title: "LAEF Chapter 5 Summary & Thoughts"
description: "Chapter 5 of LAEF, the book “Linear Algebra, Essence and Form”: inner products, orthogonality, QR and a link to semantic search."
date: 2026-11-23
subtopics: [linear-algebra]
series: { name: laef, part: 5 }
---

## A way to measure geometry

The author first extends what we know about spaces and asks how the vectors in a space interact with and relate to each other. That triggers the need for an operation, or something, that acts as a measure in the space. It should measure how vectors interact and turn that into a number, so that we can assess and understand the geometric relationships between them.

### The dot product

In section 5.1 the author introduces multiplying each coordinate (element) of a vector and adding those products together.

This multiplying and adding carries a meaning of symmetry and linearity. It also guarantees that $v \cdot v$ is always $\ge 0$, and equals 0 when $v$ is the zero vector. These 3 properties come, in essence, from the basic, elementary properties of multiplication and addition, and they enable a geometric measure for these vectors.

### Continuous functions and frequencies

There is a part here where the author generalizes this to continuous functions and to frequencies in Fourier analysis. I have not been able to connect with it very deeply, because my intuition for continuous functions and frequencies is not strong yet and I have not had much exposure to them.

### The inner product

Next comes the definition. The properties above open the way to a measure, and we see that the dot product is a wonderful, magical operation. It is defined as a function that satisfies:

- symmetry,
- linearity,
- positive definiteness.

A vector space that has this operation is called an inner product space. Overall, the inner product is the essential foundation for geometric measures and for the things behind them.

## Angles, orthogonality and transformations

### Orthogonal and orthonormal bases

The part on angles and orthogonality starts by introducing length and the angle between vectors, then moves on to orthogonal and orthonormal bases.

There is a rather nice way of looking at it here: a vector in a space is a combination of many orthonormal bases. The weight on each basis shows how the vector correlates with that basis. In other words, it is that same vector projected onto the space of just that 1 basis, and we take that number as the weight.

### Adjoints and transpose

Then come adjoints and the transpose. I have not internalized this part very much. It only concerns adjoints and the transpose in the context of transformations, and I have not generalized well what it means for geometric structure either.

### Section 5.5: Preserving the inner product

I don't have much intuition for section 5.5 yet, or much experience and knowledge to connect it to. But I understand it as an operation that preserves the inner product between vectors: what it was in the old space stays the same in the new one. You could see it as preserving the geometric structure, so that the space is not distorted.

### Section 5.6: Orthogonal and upper triangular

5.6 is quite nice. It is about splitting a matrix into an orthogonal matrix and an upper triangular matrix. With these 2 matrices we can break the transformation down into small, different transformations, to understand how the deeper structure changed, how the bases change, how much they got scaled, and so on.

### Text embeddings and semantic search

The next part connects to real applications, and what impressed me most was text embeddings and semantic search. I have studied this too, and I find it magical in NLP.

Once we can turn everything into vectors, the dot product becomes a wonderful tool for finding things similar to what we want, for retrieving knowledge, and for understanding the relationships and the geometric structure between those vectors of knowledge.

## Corrections (31 Dec 2026)

A vector is a combination of the vectors in one orthonormal basis, not of many bases. Each weight is its inner product with that basis vector.
