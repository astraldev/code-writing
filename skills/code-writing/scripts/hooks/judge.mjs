#!/usr/bin/env node
// Judges what a turn changed, and sends the agent back once when the design fails a question.
// Runs on UserPromptSubmit, to note the request and the starting point, and on Stop, to judge.
import { spawnSync } from "node:child_process"
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { readGuides } from "./guides.mjs"
import { isRepository } from "./repository.mjs"
import { compareSnapshots, takeSnapshot } from "./snapshot.mjs"

const judgeConfig = {
  model: "sonnet",
  // A change below this that adds no file is not worth a second agent.
  smallestDiff: 30,
  // More than this is a port or generated code, and needs a real review.
  largestDiff: 3000,
  timeoutMs: 280_000,
}

const VERDICT = {
  type: "object",
  required: ["findings"],
  properties: {
    findings: {
      type: "array",
      maxItems: 3,
      items: {
        type: "object",
        required: ["place", "question", "problem", "change"],
        properties: {
          place: { type: "string", description: "file:line" },
          question: { type: "string", description: "The question it fails, word for word" },
          problem: { type: "string", description: "What is wrong and what it will cost, naming the code that proves it" },
          change: { type: "string", description: "The smallest change that settles it" },
        },
      },
    },
  },
}

function writePrompt(requests, changes) {
  return `You judge a change that another agent just made for a developer. You did not write it, and you change nothing.

The guides below ask questions about code. Find where this change fails one of them in a way the developer would send back: the wrong file owns something, work is built that another part already does, a case was added to a list that callers should extend, a file does two jobs, or code is there that nobody asked for.

Open the changed files and the code around them before you decide. A finding names the existing code that proves it. Leave out taste, formatting, missing tests, and anything lint or types would catch. Code that was there before is not a finding. Give at most three, the most costly first. An empty list is a good answer, and better than a weak finding.

The request may be a question, or many messages with later ones overruling earlier ones. A design the developer chose in their own words is not a finding.

<requests>
${requests}
</requests>

<diff>
${changes.text}
</diff>

<guides>
${readGuides(changes.files)}
</guides>`
}

function askJudge(prompt, project) {
  const options = [
    ["--model", judgeConfig.model],
    ["--tools", "Read,Grep,Glob"],
    ["--output-format", "json"],
    ["--json-schema", JSON.stringify(VERDICT)],
    // Without settings there are no hooks, so the judge is never judged.
    ["--setting-sources", ""],
    ["--strict-mcp-config"],
    ["--no-session-persistence"],
  ]
  const run = spawnSync("claude", ["-p", ...options.flat()], {
    cwd: project,
    input: prompt,
    encoding: "utf8",
    timeout: judgeConfig.timeoutMs,
  })
  if (run.error) throw run.error

  const reply = JSON.parse(run.stdout)
  if (reply.is_error || !reply.structured_output) throw new Error(reply.result || "it gave no verdict")
  return reply.structured_output.findings
}

function sendBack(findings) {
  const list = findings.map(({ place, question, problem, change }, index) => {
    return `${index + 1}. ${place}\n   Fails: ${question}\n   ${problem}\n   Suggested: ${change}`
  })
  const reason = `Another agent read your change against the code-writing questions and found this:

${list.join("\n")}

Each is a claim, so check it in the code first. Fix what holds, at its cause, even when that undoes your design. Then hand back, and say which ones you did not follow and why.`
  console.log(JSON.stringify({ decision: "block", reason }))
}

function judge(input, folder) {
  const baseFile = join(folder, "base.json")
  if (!existsSync(baseFile)) return
  // A background agent may still be writing. Its work is judged when the session really stops.
  if (input.background_tasks?.length) return

  const project = input.cwd
  const now = takeSnapshot(project, folder)
  const settle = () => writeFileSync(baseFile, JSON.stringify(now))
  // The agent was already sent back in this turn, so its fixes stand.
  if (input.stop_hook_active) return settle()

  const base = JSON.parse(readFileSync(baseFile, "utf8"))
  const changes = compareSnapshots(base, now, { project, folder })
  const isSmall = changes.lineCount < judgeConfig.smallestDiff && !changes.hasNewFile
  if (!changes.text || isSmall) return

  if (changes.lineCount > judgeConfig.largestDiff) {
    settle()
    return warn(`${changes.lineCount} changed lines are too many for the automatic check, so it was skipped.`)
  }

  const requests = readFileSync(join(folder, "requests.txt"), "utf8")
  const findings = askJudge(writePrompt(requests, changes), project)
  settle()
  if (findings.length) sendBack(findings)
}

function noteRequest(input, folder) {
  mkdirSync(folder, { recursive: true, mode: 0o700 })
  appendFileSync(join(folder, "requests.txt"), `${input.prompt}\n---\n`)

  const baseFile = join(folder, "base.json")
  if (!existsSync(baseFile)) writeFileSync(baseFile, JSON.stringify(takeSnapshot(input.cwd, folder)))
}

/** Shown to the developer and not to the agent. */
function warn(message) {
  console.log(JSON.stringify({ systemMessage: `code-writing: ${message}` }))
}

const input = JSON.parse(readFileSync(0, "utf8"))
const folder = join(tmpdir(), "code-writing-judge", input.session_id)

if (isRepository(input.cwd)) {
  try {
    if (input.hook_event_name === "UserPromptSubmit") noteRequest(input, folder)
    else judge(input, folder)
  } catch (error) {
    // The check must never hold up the work, but the developer has to know that it did not run.
    warn(`the change was not checked. ${error.message}`)
  }
}
