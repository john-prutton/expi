import { Effect } from "effect"

export const Sum = (a: number, b: number) =>
	Effect.gen(function* () {
		return a + b
	})
