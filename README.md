# Advent of Code 2024 — Day 2: Red-Nosed Reports

## Problem
Given a list of reports (sequences of numbers), count how many are "safe".
A report is safe if its levels are either all increasing or all decreasing,
and any two adjacent levels differ by at least 1 and at most 3.

[Full problem description](https://adventofcode.com/2024/day/2)

## Solution
Pure JS, no dependencies. Parses input from `input.txt`,
filters reports through an `isValid` check, returns the count.

## Run
node solution.js
