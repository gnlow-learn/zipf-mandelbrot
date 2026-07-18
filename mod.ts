import { arr } from "http://gnlow.dev/util@0.1.0"
import { Danjo } from "https://gnlow.dev/danjo@0.2.0"

export class ZipfMandelbrot {
    private readonly prefixSum: number[]

    constructor(
        readonly s: number,
        readonly q: number,
        readonly n: number,
    ) {
        const weights = arr(n).map((r) => 1 / (r+q)**s)
        const total = weights.reduce((a, b) => a+b, 0)
        
        this.prefixSum = weights.reduce((acc, w) => [
            ...acc,
            (acc.at(-1) ?? 0) + w / total,
        ], [] as number[])
    }

    cdf(r: number) {
        const idx = Math.floor(r) - 1
        return idx < 0
            ? 0
            : idx >= this.n
                ? 1
                : this.prefixSum[idx]
    }

    pmf(r: number) {
        return (r < 1 || r > this.n)
            ? 0
            : this.cdf(r) - this.cdf(r - 1)
    }

    icdf(p: number) {
        return Math.round(Danjo.f((r: number) => this.cdf(r))
            .restrict(1, this.n)
            .bisect(p, {
                xPrec: 0.4,
                maxTrial: 20,
            }))
    }
}
