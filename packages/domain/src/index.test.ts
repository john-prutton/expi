import { it, expect } from "@effect/vitest"

import { Effect } from "effect"

import { Sum } from "."

it.effect("works", () =>
	Effect.gen(function* () {
		const res = yield* Sum(1, 1)

		expect(res).toBe(2)
	}),
)
