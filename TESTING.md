# Testing Guide

## Run app
`npm run dev`

## Run checks
- `npm run typecheck`
- `npm run build`
- `npm run test` (placeholder due offline package restrictions)
- `npm run test:e2e` (placeholder due offline package restrictions)

## Demo-test usage
Open `/demo-test` and toggle loading/error/empty flags globally, switch delay, role, and hub, then open any module route.

## Covered now
- App shell renders
- All main routes exist and are reachable
- Global mock-state simulation for loading/error/empty

## Not yet covered
Vitest/RTL/Playwright suites are not installed in this environment due package registry restrictions.
