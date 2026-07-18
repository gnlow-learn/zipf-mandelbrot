import { assertAlmostEquals, assertEquals } from "https://esm.sh/jsr/@std/assert@1.0.19"
import { arr } from "http://gnlow.dev/util@0.1.0"
import { ZipfMandelbrot } from "./mod.ts"

Deno.test("basic", () => {
    const zm = new ZipfMandelbrot(1.5, 2.0, 100)

    assertAlmostEquals(zm.cdf(100), 1)

    assertAlmostEquals(
        arr(100)
            .map((i) => zm.pmf(i+1))
            .reduce((a, b) => a+b, 0),
        1
    )

    assertEquals(zm.icdf(0.5), 4)
})
