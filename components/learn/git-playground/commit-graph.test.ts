import { describe, expect, it } from "vitest"
import { layOutGraph } from "./commit-graph"

const commit = (id: string, ...parents: string[]) => ({ id, parents, files: {}, message: id, author: "", time: 0 })
const lay = (commits: ReturnType<typeof commit>[], tip?: string) =>
  layOutGraph(commits, tip).map(({ commit: one, column, into, out, past }) => [one.id, column, into, out, past])

describe("layOutGraph", () => {
  it("draws one line for one branch", () => {
    expect(lay([commit("b", "a"), commit("a")], "b")).toEqual([["b", 0, [], [0], []], ["a", 0, [0], [], []]])
  })
  it("draws a branch that is ahead beside main", () => {
    expect(lay([commit("f", "b"), commit("b", "a"), commit("a")], "b")).toEqual([["f", 1, [], [0], []], ["b", 0, [0], [0], []], ["a", 0, [0], [], []]])
  })
  it("splits and joins", () => {
    expect(lay([commit("m", "x", "f"), commit("x", "a"), commit("f", "a"), commit("a")], "m")).toEqual([
      ["m", 0, [], [0, 1], []],
      ["x", 0, [0], [0], [1]],
      ["f", 1, [1], [0], [0]],
      ["a", 0, [0], [], []],
    ])
  })
  it("gives two open branches a column each", () => {
    expect(lay([commit("g", "a"), commit("f", "a"), commit("a")], "a").map((row) => row[1])).toEqual([1, 1, 0])
    expect(lay([commit("g", "g1"), commit("f", "a"), commit("g1", "a"), commit("a")], "a").map((row) => row[1])).toEqual([1, 2, 1, 0])
  })
})
