import { assertAlmostEquals, assertEquals } from "https://esm.sh/jsr/@std/assert@1.0.19"
import { arr } from "http://gnlow.dev/util@0.1.0"
import { ZipfMandelbrot } from "./mod.ts"

Deno.test("basic", () => {
    const zm = new ZipfMandelbrot(1.5, 2.0, 100)

    assertAlmostEquals(zm.cdf(100), 1)

    assertAlmostEquals(
        arr(100)
            .map(i => zm.pmf(i))
            .reduce((a, b) => a+b, 0),
        1
    )

    assertEquals(zm.icdf(0.5), 3)
})

Deno.test("basic2", () => {
    const f = (n: number) => (n*100).toFixed(2).padStart(5)+"%"
    const show =
    (zm: ZipfMandelbrot) => {
        const { s, q, n } = zm
        console.log(`s=${s}, q=${q}, n=${n}`)
        console.log("     1st", f(zm.pmf(0)))
        console.log("    10th", f(zm.pmf(9)))
        console.log("  1~10th", f(zm.cdf(9)))
        console.log(" 1~100th", f(zm.cdf(99)))
        console.log("1~1000th", f(zm.cdf(999)))
        console.log("")
    }
    show(new ZipfMandelbrot(1, 20, 2000))
    show(new ZipfMandelbrot(1, 30, 2000))
    show(new ZipfMandelbrot(1.5, 20, 2000))
    show(new ZipfMandelbrot(1.5, 30, 2000))
})
