# AUDIT.md — Pre-Refactor Analysis

## Code Issues

* Variables like `d`, `x`, `arr`, `res2` are unclear
* No naming consistency

## Function Issues

* handleAll() performs multiple responsibilities:

  * validation
  * data creation
  * fetching
  * filtering
  * deletion

## Structure Issues

* Entire logic in one file
* No separation of concerns

## Config Issues

* Port is hardcoded (3000)
* Delete token is hardcoded

## Maintainability Issues

* Hard to test individual features
* Difficult to scale

## Readability Issues

* Nested if conditions (deep nesting)
* No comments explaining logic
