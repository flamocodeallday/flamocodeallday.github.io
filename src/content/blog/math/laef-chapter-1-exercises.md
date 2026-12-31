---
title: "LAEF Chapter 1 Exercises"
description: "My notes on some Chapter 1 exercises in LAEF, the book “Linear Algebra, Essence and Form”: condition number, block matrices and numerical stability."
date: 2026-07-18
subtopics: [linear-algebra]
series: { name: laef, part: 1 }
---

## Exercise 11: Condition number and absolute values

First of all, is the condition number calculated as $\text{cond}(A) = \text{maximum stretching} / \allowbreak \text{minimum stretching}$?

When I looked the formula up, I found $\text{cond}(A) = \|A\| \cdot \|A^{-1}\|$, where $\|A\|$ is the largest of the sums of absolute values along each row of the matrix.

For the inequality with absolute values, I probably have to split it into the cases $\alpha < 0$, $0 < \alpha < 1$ and $> 1$. This is what I got:

- **$A$ is well-conditioned** when $-4.5 < \alpha < 0$, or $0 \le \alpha < 9/11$, or $1.5 < \alpha < 3$.
- **$A$ is ill-conditioned** when $\alpha < -50$, or $99/101 < \alpha < 1$, or $1 < \alpha < 1.02$, or $\alpha > 48.47$.

## Exercise 12: Rotation and condition number

In Exercise 12, I got $\det(A) = 1$. The condition number also came out as $1$, because $A^{-1}$ only swaps $\sin(\theta)$ for $-\sin(\theta)$.

Geometrically, it makes sense that a rotation has condition number $= 1$. It does no stretching or shrinking. It only turns the circle by the angle $\theta$.

## Exercise 13: Block matrices, between physics and maths

Exercises 13–22 are more advanced, but I need to study them and get some exposure to them, to improve my thinking and my skills and to spend more time with mathematics. The earlier exercises were basic. 13–22 are the ones I really need in order to get past the thresholds of ordinary maths, and to make the basic intuitions I have now stronger.

On the mathematical side, this is how I am thinking about it:

- In a block matrix each entry is itself a matrix, so it behaves like a matrix whose entries are real numbers.
- When $K_{11}$ is invertible, it is like a matrix of real numbers with $x \neq 0$, meaning that we can solve for $x$.
- So we would use the inverse matrix $K_{11}^{-1}$ to solve it.

What I cannot picture clearly yet is whether the vector $u$, or the matrices $u, f$, are $2 \times 1$ or $2 \times 2$. I am not sure about this bridge from physics to maths.

## Exercise 14: Growth factor and numerical stability

Exercise 14 gets rather abstract at the part about what happens after $k$ steps. I don't yet know what manipulations would give me the formula for the growth factor.

But my intuition is that it is quite similar to Exercise 4 and to what we have just learned about the condition number:

- When the positive $\epsilon$ is small enough, the growth factor will approach $1/\epsilon$.
- When $\epsilon$ is small, $1/\epsilon$ is large, so the growth factor explodes. That means it is not numerically stable.

I think that after $k$ steps it will be some expression involving $\epsilon$, so $\max_{i,j,k} / \max_{i,j} a_{ij}$ (where $\max_{i,j} a_{ij}$ is $1 + \epsilon$).

### What I take to be the core

So the core of numerical stability, and of this field, is about the problems of storing and rounding numbers $\epsilon$ that are small, or small enough. What do we need to do, and how should we think through the transformations, so that we:

- keep the information,
- do not make the computational space explode,
- and round off errors while the information stays right instead of being distorted?

Is that right? It seems to me that this part works a lot with mathematics and with its bridge to computers and hardware computation.

## Exercise 20: Diagonal matrices

I was able to do Exercise 20 and work through the transformations. As for the advantages it offers for computation, I think the strength of a diagonal matrix is that it is very easy to calculate with: you only need to multiply the diagonal entries.

## Corrections (31 Dec 2026)

In Exercise 12, a rotation has condition number 1 in the 2-norm. With the row-sum norm from Exercise 11, it is $(|\cos\theta| + |\sin\theta|)^2$, which can be larger than 1.
