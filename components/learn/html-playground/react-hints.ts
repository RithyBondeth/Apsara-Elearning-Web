/**
 * React writes its messages in English, for people who know React. For the ones
 * that beginners meet most, this finds the sentence that explains it.
 */
const HINTS = [
  [/unique "key" prop/, "Key"],
  [/Invalid (?:DOM|event handler) property `(.+?)`\. Did you mean `(.+?)`/, "Property"],
  [/Unknown event handler property `(.+?)`/, "Event"],
  [/Expected `(.+?)` listener to be a function/, "Handler"],
  [/Objects are not valid as a React child/, "Object"],
  [/Functions are not valid as a React child/, "Function"],
  [/Too many re-renders/, "Endless"],
  [/`style` prop expects a mapping/, "Style"],
  [/The tag <(.+?)> is unrecognized/, "Capital"],
  [/without an `onChange` handler/, "ReadOnly"],
  [/changing an? (?:un)?controlled input/, "Controlled"],
  [/Invalid hook call|Rendered (?:more|fewer) hooks|change in the order of Hooks/, "Hook"],
  [/ReferenceError: (\S+) is not defined/, "NotDefined"],
  [/Cannot read properties of (undefined|null)/, "Missing"],
  [/Assignment to constant variable/, "Constant"],
] as const

export type THint = `playgroundReactHint${(typeof HINTS)[number][1]}`

export function findHint(message: string): { key: THint; values: { name: string; other: string } } | null {
  for (const [pattern, name] of HINTS) {
    const found = message.match(pattern)
    if (found) return { key: `playgroundReactHint${name}`, values: { name: found[1] ?? "", other: found[2] ?? "" } }
  }
  return null
}
