# Changelog

## 0.2.73 — 2026-12-04

- **New**: a subtask is added right under its task, without going back to the box at the top. Right-click a row (long
  press on a phone) → "New subtask…", or "+ Add" beside "Subtasks" in an open task. Each Enter adds one and clears the
  box for the next; the words are read as in the add box ("draft due fri 2h !"). The subtask lands under the task and
  takes its area.

## 0.2.72 — 2026-12-01

- **New**: the year can be changed by tapping. Tap the month's name above the days ("2026年10月 ▾") to see the twelve
  months of a year; ‹ › change the year and a month goes back to its days. In the open task, a deadline in another
  year shows its year ("2027/3/15 周一").

## 0.2.71 — 2026-11-30

- **Fix**: picking a date by tapping is one tap. Every date menu (a task's or a step's deadline, "Which day", the
  deadline in the add box and in the open task) shows today, tomorrow, the day after and next Monday, then the whole
  month: tap a day and it is set, ‹ › for another month. Today is ringed and the chosen day filled. The phone's own date
  box, which opened over the menu and then needed ✓, is gone from these menus; in the open task the deadline is a
  button that opens the same picker, with "Clear the deadline".

## 0.2.70 — 2026-11-30

- **Fix**: date fields save only a whole date. Typing a deadline digit by digit used to save every step: starting to
  retype the year of a deadline wiped it, and "Pick a date" in a menu took 10/1 while you were still typing 10/12. Now
  a typed date is saved on Enter or on leaving the field, a half-typed one puts the saved date back, and a pick from
  the calendar is saved at once. "Pick a date" has a ✓, and tapping its words opens the calendar. The same holds for
  the due time, snooze date, a repeat's start, end and opening time, and the times in Settings.
- **CI**: runs on Ubuntu 24.04; `ubuntu-latest` moved to 26.04, where Playwright cannot install Chromium yet.

## 0.2.69 — 2026-11-06

- **New**: a repeat says when it comes round, not only after it has. In the list, the ↻ of a task that reopens shows
  when its next round opens (“↻ 周一”); a round counted from completion shows it once done. A step on its own rule,
  once checked, says “↻ 周一再开” (a time for later today) instead of the rule, and “↻ 11/10开始” before it begins; a
  finished round's “Repeat” in the task says the same. The rule is still one tap away.
- **Fix**: a paused task no longer shows a next round.

## 0.2.68 — 2026-11-04

- **Fix**: on a phone, ↑ ↓ jump on the first tap even while the page is still gliding from a swipe. 0.2.67 acted on
  touching down, which was not enough: the phone may drop a scroll asked for while it brakes, and an arrow at its end
  was disabled and took no touch at all. Now the jump is asked for again when the finger lifts and a moment later.

## 0.2.67 — 2026-11-04

- **Fix**: on a phone, ↑ ↓ jump on the first tap even while the page is still gliding from a swipe (the phone used to
  spend that tap on stopping the scroll).

## 0.2.66 — 2026-11-04

- **Fix**: on a touch screen the ↑ ↓ of a long open task are bigger, easier to hit with a finger.

## 0.2.65 — 2026-11-04

- **Fix**: the ↑ ↓ of a long open task float beside the list (at the screen's right edge on a phone) and stay put while
  you scroll, instead of sitting inside the task; tapping them no longer closes the task.

## 0.2.64 — 2026-11-04

- **New**: an open task taller than the screen shows ↑ and ↓ at the bottom right, to jump to the task's top or its end.

## 0.2.63 — 2026-10-27

- **Fix**: "this browser will not store data" no longer shows after a passing storage hiccup. A lost IndexedDB
  connection (Safari drops it for a page left in the background) or a failed open was kept for the whole session, so
  every later save failed; now a failed save reopens the database and tries again at once, and again when the page
  comes back. The warning reads 没能存到这台设备 and disappears after the next save that lands.

## 0.2.62 — 2026-10-26

- **Fix**: a repeating task can be unchecked again. A task that reopens showed its box still checked after the round
  was reopened, so a second tap finished it again; a "new copy" task unchecked in Done now takes back the copy it
  made, unless that copy was changed.

## 0.2.61 — 2026-10-26

- **Fix**: the step box saves when you leave it, so the phone keyboard's Done or ↑/↓ adds the step; tapping a
  recognised tag keeps the box open.

## 0.2.60 — 2026-10-22

- **Fix**: on a row whose step has a deadline, a long step no longer runs over the task's title; the label ends in "…".

## 0.2.59 — 2026-10-22

- **A tidier NOW card**, in four parts from top to bottom: the time (free until when, and what comes then); the task,
  whose title opens it, with its properties after it in a fixed order (why now, deadline, estimate, repeat, area), each
  opening what changes it; the next step, checked right on the card, with 换一步 to look at another; and 完成 beside
  one wide 换一件 button that names the task it brings. "标了重要" is gone (the ★ says it), and so are 打开 and the
  separate 下一件.

## 0.2.58 — 2026-10-22

- The event menu's choice to plan time after an event is now called 接着安排一件事 (from its end).

## 0.2.57 — 2026-10-21

- **Right-click in the week view**: every item has the same menu as in the day view, and a right-click on a day offers
  to show that day or reserve time on it.
- **Clearer event menus**: the menu of a calendar event now starts with its time and where it comes from (Outlook, a
  subscribed calendar or an imported file, changed there), like its details. "Reserve after it" reads 结束后预留时段
  (from its end) and is offered only while the event has not ended and some of the day is left; all-day events,
  deadlines and plans for a day get a menu too.

## 0.2.56 — 2026-10-21

- **Right-click menus**: Settings → 记录与清单 now has 任务行的操作 and 步骤的操作, each either 按钮 (as before) or
  右键菜单. With the menu, a row has no ☀ button and a right-click (a long press on a phone) opens done, add to today,
  deadline, plan, find time, important, snooze, area, parent task, open and delete; a step has no buttons after it and
  its menu holds today, deadline, effort and find time, repeat, make it a task and delete. Choices that need more open
  their picker beside the row or step. Arrows move in the menu, Enter chooses, Escape closes.
- **Right-click on the NOW timeline**: a reserved time offers finish the task, change time, open the task and remove
  this time; an event offers to reserve from its end; an empty time reserves it, like a tap.

## 0.2.55 — 2026-10-21

- **No browser menu on right-click**: right-clicking the app no longer opens the browser's page menu (back, reload,
  save as, inspect). It still opens in a text field, on a link or an image, and over selected text, so copy, paste and
  "open in new tab" work; a long press on a phone is unchanged.

## 0.2.54 — 2026-10-21

- **Security updates for the build tools**: vite 8.3.5 (launch-editor fixes on Windows) and wrangler 4.151.3 (its
  miniflare, undici and sharp advisories); `npm audit` is clean. CI now takes the latest Node 24 each run (the October
  2026 Node security release is 24.22.1). Nothing changes in the app; the deployed site and Workers never ran on Node.

## 0.2.53 — 2026-10-20

- **Where to run the install command**: under the copied install command, 设置 → 本地路径 now says to run it inside the
  `tools\open-link` folder.

## 0.2.52 — 2026-10-20

- **Fix: installing in place**: without `-Dir`, the open-link installer stopped with "The path is not of a legal
  form", because Windows PowerShell 5.1 leaves the script's own folder empty in a parameter's default. It now installs
  in its own folder as intended.

## 0.2.51 — 2026-10-20

- **Fix: installing for a whole drive**: the copied install command wrote a drive as `"D:\"`, which Windows reads as
  an escaped quote, so the install stopped with "Not a folder". A drive is now written as `"D:"`, and the installer
  also accepts the old form. An install in place no longer leaves its folder list for git to pick up.

## 0.2.50 — 2026-10-20

- **Your folders, set by you**: 设置 → 本地路径 now lists the folders you work in, each with what it holds, and syncs.
  The connected AI reads them (`what_now` returns `local_folders`) and writes paths inside them instead of following a
  built-in example. The install command for the open-link helper is made from the same list (复制安装命令), and the
  helper now runs from wherever you put it.

## 0.2.49 — 2026-10-20

- **Local paths in a note open**: a full path such as D:\notes\plan.md (or one with spaces in backticks) is a link.
  A click copies the path; on a Windows computer with the new open-link helper (`tools/open-link`) and 设置 → 本地路径 ticked, it opens the folder in Explorer, or a .md, .txt, .pdf or picture in its usual app, and only inside the
  folders allowed at install. The connected AI is now asked to put where a task came from and the full paths of the
  folders and files it needs into the note.

## 0.2.48 — 2026-10-20

- **Switching full width moves as one**: the page now widens (and narrows) smoothly as a whole, so the rows no longer
  slide sideways on their own inside a frame that had already jumped to its new width. At once with reduced motion.

## 0.2.47 — 2026-10-20

- **Fix: full width fills the screen's height**: with 全宽 on, the day's timeline on NOW takes the height left below the
  card, so NOW ends at the bottom of a tall screen instead of stopping at a fixed height, and fits a short one without
  the page scrolling.

## 0.2.46 — 2026-10-20

- **Each task keeps a history**: under the note, 历史 lists by day what was done to the task: steps checked and
  unchecked, done and reopened, deadline changes, plans added, moved or removed, minutes worked, snoozes. A check or a
  completion notes what was planned for that day and the deadline then (“原定晚上 · 截止 10/2”); changes from an
  approved proposal name the AI. Undo takes its entries back. Histories from all devices merge entry by entry (the
  newest 200 per task are kept); finished rounds and completions from before still show.
- **AI assistants read it**: `get_task` returns the task's recent history in the owner's time, so an AI can see when
  and how long such things actually get done before it suggests a time.

## 0.2.45 — 2026-10-20

- **An area's name stays in view**: in 按区域分组 the name on the rail sits mid-way down its section and, while a long
  section scrolls past, stays near the middle of the screen, so the area is never out of sight. (The list's rounded
  frame now clips with `overflow: clip`, which, unlike `hidden`, lets the name stay put.)

## 0.2.44 — 2026-10-18

- **An open task closes the way it opened**: a click anywhere outside it closes it, and so does a click on the blank
  of its top line (as well as Esc and 收起). A click that only closes a menu inside it leaves it open; the top bar's
  tools, dialogs and toasts never close it, and a click on another task opens that one.
- **Going to the first open step glides again**: the jump came from finding the steps of a task still closing; it now
  looks only in the task just opened and scrolls smoothly (at once with reduced motion).

## 0.2.43 — 2026-10-18

- **A folded area keeps its look**: the line a folded section becomes names the area in the rail's type (the accent
  colour, bold, spaced), with the count after it in grey.
- **跳到第一个没勾的步骤** (Settings → 打开任务时, off by default): opening a task jumps past the steps already checked
  to the first one that is not.

## 0.2.42 — 2026-10-18

- **An area runs down the left of its tasks**: in 按区域分组 the area is a narrow rail with its name written down it,
  beside its tasks, instead of a row of its own among them. Tap the rail to fold the section into one line
  (“科研 · 2 个已收起”), and tap that line or the rail to open it again.
- **Fix: folding moves as one**: the section's tasks now fold and unfold together with the rows after them, instead of
  each task fading out while the rows below slid up on their own.

## 0.2.41 — 2026-10-16

- **Areas stand out when grouped**: each section's header is a tinted band with a bar on its left and the area's name
  in the heading type, and a strip of the page's colour separates one section from the next.

## 0.2.40 — 2026-10-16

- **按区域分组**: in 全部, after the filters, it shows the list in sections by area (in the areas' order, no area
  last), each keeping the list's order; a subtask goes with its parent's area. Tap an area's header to fold it; a
  folded one stays folded on that device. Sorted by hand, a task drags within its section. It changes only how the
  list shows: in one list the most urgent comes first, across areas.

## 0.2.39 — 2026-10-16

- **No more projects: a piece of work with an end is a task with subtasks.** Each project becomes a parent task of
  the same name (in the project's area, done if all its tasks were), and its tasks become its subtasks; a task that
  already had a parent keeps it. Two devices converting the same project make the same task. The previous app's
  projects import the same way. 按顺序 is gone with them.
- **Areas stay, for what is never finished** (Research, Home): Settings → 区域. A subtask without an area of its own
  is in its parent's — under that area's filter, and shown as “随上级任务” in its details.
- **只看下一个**: after the filters (when the list has subtasks), it shows each parent task with only its next unfinished
  subtask — the first in the list's order — and “还有 N 个子任务” on the parent. It changes only how the list shows.
- The AI tools follow: `list_areas` replaces `list_areas_and_projects`, `list_tasks` takes `under` (everything under a
  task) instead of `project`, and `project` and `update_project` are gone from the changes.

## 0.2.38 — 2026-10-16

- **Fix: a calendar subscription removed on one device stays gone on the others**: calendar events are kept per
  device, and removing a subscription only cleared its events on the device where it was removed; another device kept
  showing them. Events from a subscription no longer in Settings are now left out everywhere.

## 0.2.37 — 2026-10-14

- **关联 is now 上级任务, and subtasks nest**: a task can sit under a task that sits under another, at any depth; the
  list shows each under its parent, indented one step per level (up to three), and a task's details list its
  子任务. A task cannot go under itself or one of its own subtasks, in the app or from an AI. It still only arranges the
  list: finishing a parent leaves its subtasks as they are.
- The AI tools say parent and subtasks too: `get_task` gives `parent_task` and `subtasks` (before: `linked_to`,
  `linked_here`); `link_to` and the `link` change keep their names.

## 0.2.36 — 2026-10-14

- **Completing a task when every step is checked is a choice**: Settings → 步骤都勾完时 → 自动完成任务 (off by
  default) — for every task alike; a task that reopens finishes its round. Before, a round finished by itself and a
  one-off task never did. Unchecking a step of a finished task (or round) reopens it either way (a done "new copy" stays
  done: its next copy exists).
- **Fix: a step on its own rhythm brings a finished task back**: when such a step (马桶 · 1 week after done) comes
  round again after the task or its round was finished, the task is unfinished again — in NOW, Today and reminders —
  until that step is checked. Before, the task stayed done and the step never showed.

## 0.2.35 — 2026-10-11

- **Fix: ↑/↓ right after a drag**: the order is saved a frame after a dragged task or step is let go; a key pressed in
  that moment moved it within the old order, and then the drop put the dragged order back over it. The key now starts
  from the order shown.

## 0.2.34 — 2026-10-11

- **Fix: a step's text on a phone keeps its width**: a tapped step's buttons used to come out beside it and squeeze
  its text into a narrow column while editing; they now come out on a line of their own under the text.

## 0.2.33 — 2026-10-11

- **Fix: a step's buttons on an iPhone**: tapping one did nothing, because iOS does not focus a tapped button, so the
  step lost focus and its buttons were hidden before the tap arrived. The step last tapped now keeps its buttons out
  until another step is tapped.

## 0.2.32 — 2026-10-09

- **A proposal's changes stand out**: in the preview, each row that changes is tinted, with a bar on its left and a
  word at its end — 勾选, 取消勾选, 修改, 移动, 新增, 删除 for a step; 完成, 重开, 删除 for a task — and the steps that
  stay as they are step back. A checked step no longer shows only as a faint ring round its box.

## 0.2.31 — 2026-10-09

- The AI tools can reorder a task's steps (`order_steps`: the listed steps first, the rest after them in their order).
  The proposal's preview shows the steps in their new order with the moved one highlighted.

## 0.2.30 — 2026-10-07

- **A step for today**: ☀ after a step (Settings → 步骤后面的按钮 → 今日, on by default) puts just that step into today.
  The task comes into 今天 with it, NOW's 下一步 offers that step first, the step shows ☀ 今天 (tap to take it off),
  and the next day it lapses like any plan for a day.
- **Time for a step**: the step's 用时 popup also finds time for it — as long as its estimate (or an hour), before its
  own deadline — and reserves it; the calendar shows it as “step · task”. A deleted step takes its arrangements along,
  a step made into a task brings them with it, and a new copy keeps them on its copied steps.
- **Quieter steps on a computer**: a step's buttons show only while the pointer is over it (or it has focus); what is
  set shows as tags anyway. On a phone, the box and handle keep to the first line, so the tap that brings a step's
  buttons out also checks it.
- The AI tools can plan or reserve time for one step (`step_id` on a plan), and the agenda names the step.

## 0.2.29 — 2026-10-07

- **A new copy can wait until shortly before its deadline**: a task that makes a new copy each time and has a deadline
  can set 提前出现 · 截止前 N 天. The next copy is then snoozed until N days before its deadline (每周五交周报 with 2
  days shows up on Wednesday) instead of sitting in the list from the moment the last one was done. Without it, the
  copy shows up at once, as before. The AI tools can set it too (`lead_days`).

## 0.2.28 — 2026-10-06

- Turning on “从完成后计时” in a repeat now drops the weekdays or month day chosen before (they never applied counted
  from completion, but stayed in the rule), and the AI tools no longer mention them for such a rule.

## 0.2.27 — 2026-10-06

- **A checked step stays checked**: three ways a check could come undone are closed.
  - Merging two devices took a step whole from whichever side touched it last, so renaming or moving a step on a device
    that had not yet seen a check undid the check. A step now records when it was checked or unchecked, and merging
    takes its done state from the side checked last and the rest from the side edited last.
  - Giving a checked step a rhythm of its own (say, 6 weeks after done) made it look never done; it now stays checked,
    from now, and an open one stays open.
  - The first-open import of the previous app's data stamped everything as new, so on a fresh device (a home-screen app
    has storage of its own) it could undo newer edits from other devices. Imported records now carry the oldest
    possible stamp and are skipped when already here; a step on its own rhythm that was done there comes over as done
    when it was.

## 0.2.26 — 2026-10-06

- The AI tools show, for a step with a rhythm of its own, when it was last done and when it opens again, and for every
  step when and by which device it was last changed — to tell a rule from a lost check.

## 0.2.25 — 2026-10-06

- **Proposal previews read properly**: a changed note is rendered as Markdown, as in the task's details, and a long one
  starts folded with 展开全文; a reworded step keeps its new words by its box, with the old wording struck through
  underneath. Under 明细 a note is summed up by its first line and length instead of being printed in full.
- **Is the Outlook export fresh?** Settings → 日历 → Outlook 日历 now shows when Power Automate last wrote the file (not
  just when this device read it), and warns when that was over two hours ago.
- The AI tools describe repeat rules in full (every how many, which weekdays, counted from completion or from which day),
  for tasks and for steps with a rhythm of their own.

## 0.2.24 — 2026-10-06

- **Outlook setup is in the app again**: Settings → 日历 → Outlook 日历 → “怎么设置 Outlook” lists the Power Automate
  steps and, when opened with sync connected, makes sure the private `outlook-calendar.json` exists in your Google
  Drive (creating it only if it is missing). It has to be the app that creates it: its Google permission reaches only
  files it made itself. `docs/outlook-setup.md` has every step with what to fill in, including reading the calendar
  page by page past the connector's 256-event limit. Without an export yet, the Outlook part offers Refresh too.

## 0.2.23 — 2026-10-06

- **Settings explained in plain words, behind ⓘ**: each setting has a short title and an ⓘ beside it that opens what it
  does, in everyday words; the long notes under the titles are gone. Jargon is renamed: 同步中转 → 同步服务 (its
  address now sits under “高级”, since it rarely changes), MCP 地址 → 连接地址, 导入 .ics → 导入日历文件. Reminders and
  the calendar are split into titled parts (这台设备的通知; Outlook 日历, 订阅日历, 日历文件), and the Outlook part says
  when no export has been found yet.
- The user guide's Settings section walks through every group the same way.

## 0.2.22 — 2026-10-06

- **The sync broker lives here now**: `broker/` is the Cloudflare Worker behind `/api/*` (Google sign-in, the encrypted
  Drive refresh token, short-lived access tokens, push notifications), moved from the previous app's repository so
  this one holds everything the app runs on. Same Worker name and storage, so nothing has to be reconnected. The first
  MCP server that was switched off there is left out (its storage is removed by a migration), along with its
  `/.well-known/oauth-*` route, which the MCP Worker already answers. `docs/sync-setup.md` says how to run your own.

## 0.2.21 — 2026-10-06

- **No blank app after a deploy**: a file under `/assets/` asked for before a new version reached the nearest edge was
  answered with the app's page, and that answer was cached for a year under the file's name, so the app loaded no
  script. Such a request is now a 404 that is not kept, and the next try gets the real file. (0.2.20 hit this and was
  briefly rolled back to 0.2.19.)

## 0.2.20 — 2026-10-06

- **An AI can see and take back its proposals**: `list_proposals` lists what is still waiting for you (from any AI),
  each in words and marked as its own or not, and with `include_decided` the ones decided in the last month;
  `withdraw_proposal` takes back one of its own pending proposals, which then leaves your list with nothing applied.
  Before, an AI in a new conversation could not tell what it had already proposed, and could not undo a mistaken one.

## 0.2.19 — 2026-10-06

- **AI proposals look like the result**: each task a proposal touches is drawn as its row would look after approval,
  with its steps when they change. A new task has a dashed outline, a new step a dashed box, a deleted task or step is
  struck through, and what changes is highlighted with the old value struck through beside it. The change list in
  words is still there under 明细. On a phone the title wraps and the details go to a second line.
- Licensed under the GNU AGPL v3.0 or later.

## 0.2.18 — 2026-10-06

- **New tasks from an AI wait for approval too**: `add_task` now makes a proposal, like any change to an existing task,
  with its quick words already read (a Friday stays that Friday however late it is approved); the list shows
  “新建「…」” with the deadline, plan, effort, steps and the rest. `propose_changes` can add tasks as well. Settings →
  AI 连接 → “AI 新建任务无需批准” saves them at once, as before.

## 0.2.17 — 2026-10-06

- **Clearer Shortcuts steps**: Settings → 记录与清单 → 快捷记录 now gives one action per step, with the names iOS 18
  shows and where they hide: search “URL内容” to find “Get Contents of URL”, keep “Ask for Input” as Text (not URL), and
  tap › to reach the method and request body.

## 0.2.16 — 2026-10-06

- **New versions arrive without restarting the app**: an app left open (an iPhone home-screen app is rarely started
  afresh) looks for a new version each time it comes back to the screen, and a new version takes over at once. Until
  now it stayed on the old version until it was closed and reopened.

## 0.2.15 — 2026-10-06

- **Dates written out**: the capture box (and the step box, links and AI connections) reads 10月20日, 2027年1月5日,
  10/20, 2026-10-20, 30号, 月底, 下个月底, 下月初, Oct 20 and 3rd November. Without a year it is the next such day; a day
  of the month alone is this month's, or next month's once it has passed. Numbers that are not dates stay in the title.
- **Capture from anywhere**: `/?add=<line>` writes the line down (a bookmark, a launcher, a script); on Android the app
  is a share target; and Settings → 记录与清单 → 快捷记录 makes a personal link for an iPhone Shortcut (and so Siri) that
  adds a task without opening the app. The link can only add; a new link or turning it off ends the old one, and the
  server keeps only a hash of it.

## 0.2.14 — 2026-10-06

- **Settings in groups**: 常用, 记录与清单, 提醒, 日历, 同步与数据 and AI 连接, with the groups in a column on the left
  (a row on top on a phone), a fixed title bar and one scrolling pane; a group is marked as you scroll past it, and
  choosing one jumps to it.

## 0.2.13 — 2026-10-06

- **Add to today, like My Day**: a ☀ on each row (shown on hover with a mouse, and always when the task is in today),
  `T` on a selected row, a left swipe on a phone, or "☀ 加到今天" in the details. It is an arrangement for today with
  no time; again takes it off; the next day the task simply leaves Today, never overdue. The tap that ends a swipe
  does not also open or complete the task.
- **Yesterday's leftovers are offered**: Today shows "昨天计划了 N 件还没做" with "都加到今天"; nothing moves by itself.
- **Filters 重要 and 未安排** (no deadline, plan, repeat or snooze); both can be turned off in Settings.
- **ⓘ beside 今天** explains what it holds.

## 0.2.12 — 2026-10-06

- **A long-term goal**: Settings → 目标 holds your longest-range direction in your own words (Markdown). Nothing is
  measured. AI connections get it with every "what now" and are asked to keep it in mind when they prioritise, plan
  and break tasks down. NOW can show its first line at the top, quietly (off by default; tap for the whole text).
- README: the hands-free loop from a recorded meeting, through the AI and MCP, to approved steps.
- **Changes are written at once**: they used to wait a quarter of a second, so closing or reloading the page right
  after a change could lose it (it also made two UI tests flaky in CI). The tests now reload only after the write.

## 0.2.11 — 2026-10-06

- **A notification when an AI proposes changes**: every device with reminders on gets one ("AI 提议了修改"); tapping
  it opens the list at the proposal. Only an opaque id passes through the push service. Needs the sync broker's new
  `/api/push/notify` (attention-planner-legacy 537639f1).
- **Fix: notifications could stop on iPhone**: a push whose task had been finished or changed, and the "test"
  push, showed nothing; iOS withdraws push from a web app that receives pushes silently. Every push now shows a
  notification (a generic one when its task is gone).

## 0.2.10 — 2026-10-06

- **Approve AI proposals in the app**: proposals are kept with the tasks and sync like them. The list shows "AI 提议 ·
  N" at the top (open it to see what each would change, before → after), a row marks a task that a proposal would
  change, and the task's details show those changes first. Approving applies them all as one edit, which can be
  undone (the proposal waits again); rejecting changes nothing. The AI's link (`/?proposal=<id>`) opens the list at
  the proposal; the old review pages still serve proposals made before this version.
- **The note no longer jumps when you start editing it**: reading and editing use the same box, font and padding,
  and the editor starts at the height the note had and grows with it.
- The apply-and-describe logic for changes moved from the Worker into the app's model, with a type check that the
  Worker's schemas describe exactly the same changes.

## 0.2.9 — 2026-10-06

- **AI connections can do what the app does**: tasks show what they are linked to and what links to them; a new task
  can be linked and given an explicit repeat; proposals can also edit, remove or promote steps, move a plan, link or
  unlink, set or stop a repeat, rename a project or set it to go one after another, and rename an area. A proposal is
  tried on a copy first, so a wrong id is reported when it is made. The review page words each of these.

## 0.2.8 — 2026-10-06

- **Fix: Claude Code could only read**: it asks for the permissions the server lists as required, which were reading
  only, and the consent page offered only what was asked. Both permissions are now listed and always offered; the
  owner can still untick writing. Reconnect (Re-authenticate) to get writing.

## 0.2.7 — 2026-10-05

- **Find time**: next to a task's estimate, "找时间" lists free working times before its deadline (or in the next
  two weeks), around calendar events and other reserved times, each as long as what is still to reserve (the
  estimate, or an hour, less what is reserved) up to two hours; a shorter gap is offered as a piece. One tap reserves
  it. Reserving never changes the estimate; without one, the hour can be kept as the estimate. The effort row shows
  "还差" once something is reserved.
- **Suggestions for a tapped free time**: the reserve sheet lists the tasks that suit it (soonest deadline, then what
  fits, then important); tap one to choose it. Settings → 日历 turns this off.
- AI connections get a `find_time` tool.

## 0.2.6 — 2026-10-05

- **Dates follow the round in a task that reopens**: its deadline, its steps' deadlines and its plans are kept as
  written for the first round, and each round sees them moved to that round (a weekly list due the day after it
  opens is due the day after each time, instead of "overdue by 7 days"; a reserved time comes back every round).
  Nothing is rewritten when a round opens; a date changed in a later round is stored back relative to the first.
  The screen, reminders and AI connections all read the round's dates.
- **A new copy keeps its steps' deadlines and estimates**, the deadlines moved like the task's.
- **A deadline brings a snoozed task back**: once a deadline (a step's too) is today or past, the task shows in NOW
  and "今天" even while snoozed.
- **Repeating tasks stay out of a project's queue**: in a project done in order they neither wait nor hold the
  other tasks back.
- **Web-page shortcuts are taken over**: Ctrl+S syncs (instead of saving the page), Ctrl+F searches tasks, and
  Ctrl+P/O/U/D/G do nothing.
- docs/interactions.md lists how a task's parts work together.

## 0.2.5 — 2026-10-05

- **Repeats in words**: the capture box reads 每天 / 每3天 / 每个工作日 / 每周一三五 / 每两周 / 每月15号 / 每月最后一天 /
  每年 and daily / weekdays / every mon and thu / every 2 weeks / monthly / yearly. With a deadline each time is a new
  copy (`每周五交周报` is due next Friday and repeats from there); without one the task reopens in place. The repeat
  chip shows even when it sits behind "更多". Tasks added by an AI read the same words.
- **Quick words for steps**: the box under a task's steps reads a date as the step's deadline, a length as its
  estimate, a repeat as its own rule, and 不重复 as "does not reset". What it read shows under the box; tapping a tag
  undoes it and keeps those words in the step's text.

## 0.2.4 — 2026-10-05

- **Fix: a repeating task finished its round with steps still open**: only the steps that follow the task were
  counted, so once those were checked the round was done even if a one-off step (common in lists imported from the
  previous app) or a step on its own rule was still open. Now every open step counts.

## 0.2.3 — 2026-10-04

- **Fix: calendar events shown twice**: Outlook events saved by 0.1.6 and earlier carried no source, so from 0.1.7 on
  they were kept as if imported from a file while fresh Outlook events were added beside them. The next Outlook read
  now replaces them. The same event from two sources (the Outlook export and a subscription to that calendar) is
  also shown once.
- Settings → 日历 counts and clears only the events imported from a file.

## 0.2.2 — 2026-10-04

- **Steps first**: an opened task shows its steps at the top, full width, then its properties, then the note. Steps
  had sat between "用时" and "重复" as if they were a property.

## 0.2.1 — 2026-10-04

- **Fix: allowing an AI was refused** ("请求来自别的网站，已拒绝"): the AI pages sent `Referrer-Policy: no-referrer`,
  which makes browsers post their own forms with `Origin: null`, so the same-origin check rejected them. They now use
  `same-origin`.

## 0.2.0 — 2026-10-04

- **AI connections (MCP)** at `/api/mcp`: AI clients connect with OAuth (the consent page names the client and where
  access goes). Tools: what to do now, list and get tasks, agenda (Outlook and subscribed calendars), areas and
  projects, add a task (saved at once, with the capture box's quick words), and propose changes to existing tasks,
  which wait for approval at a review page. Connections are listed and revoked at `/api/ai/connections`; Settings →
  AI 连接 shows the address. Runs as its own Worker; the sync broker is unchanged. See docs/ai-connections.md.
- **Fix: pages under `/api` were caught by the offline app**: the service worker answered navigations to `/api/*`
  (sign-in, AI pages) with the app shell; they now go to the network.

## 0.1.10 — 2026-10-04

- **Choose the list filters**: Settings → 清单筛选 turns each filter on or off (today, due this week, with a deadline,
  new, snoozed, each area, each project); "all" is always there.
- **"有截止" is back** next to "7 天内截止": it lists every task with a deadline (a step's counts). 0.1.6 had replaced it
  without being asked.

## 0.1.9 — 2026-10-04

- **Day view back to an overview**: one fixed scale of 40 px per hour (about 11 hours on a phone screen) replaces the
  adaptive heights of 0.1.8, which made a day with short items too long to scroll. A half-hour item is one line (title,
  then time); an hour or longer shows the time under the title.
- **Fix: short items covered the next one**: blocks under 45 minutes shared a class name with an unrelated style that
  forced them to at least 32 px tall, so they spilled over the following item. That was the overlap in the day view.

## 0.1.8 — 2026-10-04

- **Day view heights adapt**: an item's height still matches its length, but the hours grow (48–120 px per hour) until
  the shortest item on the day has room for its title and time. Titles wrap by words to the lines the block has,
  instead of being cut to one line.
- **Full width**: a button in the top bar widens the app for reading on a large screen; remembered on this device.
- **Calendar subscriptions now work on the live site**: the `/ics` function deployed with 0.1.7 never matched its
  route, because it was bundled by a Wrangler from another project that resolved a newer `path-to-regexp`. Wrangler
  is now a dev dependency here (`npm run deploy`).

## 0.1.7 — 2026-10-04

- **Calendar subscriptions by address**: add any .ics or webcal link (a class timetable, public holidays) in
  Settings → 日历; it is read now and every 30 minutes, alongside the Outlook export and imported files. Each source
  is replaced on its own. Feeds are fetched through a small function on this site (`/ics`) that passes only
  calendar files, size-capped, and refuses local addresses.

## 0.1.6 — 2026-10-04

- **Steps wrap**: long steps wrap and grow instead of being cut off; Shift+Enter adds a line.
- **Filters follow the tasks**: "今天" now includes overdue and due-today work (step deadlines too), anything planned
  today, open rounds of repeating tasks (a daily one is always there until done), and steps due on their own rule.
  "有截止" became "7 天内截止". "新加的" means not yet given a day, deadline, repeat or place. Chips with nothing in
  them are hidden; areas and projects are chips instead of a drop-down.
- **Sort by hand**: the list can be "智能" (as before) or "手动": drag the handle (or ↑/↓ on it); the order syncs and
  new tasks go on top.

## 0.1.5 — 2026-10-04

- **Reminders**: push notifications on this device on a deadline's day (an hour before one with a time), on a step's
  deadline, and before reserved times, even with the app closed. Times are set in Settings. The push service only sees
  an opaque id and a time; the notification is filled in on the device. Tapping it opens the task.
- **Concurrent edits**: when two devices change the same title or note without seeing each other's change, the later
  one is shown and the other is kept. The task offers "keep this one", "use the other" and "compare"; the list marks
  it "有两个版本". Edits made one after another are not flagged.
- **Projects done in order**: a project can be marked "按顺序". Its tasks go in the order they were added; later ones
  are shown as queued and are not suggested in NOW until the earlier ones are done.
- Closing or reloading the page no longer writes unchanged data, so another tab's save is never overwritten.

## 0.1.4 — 2026-10-04

Steps can carry more, without getting noisier.

- A step can have its own deadline. The earliest unfinished one leads: NOW says "步骤“画图”今天截止", the list shows
  it, and the agenda marks it on its day.
- A step can have an estimate; without a task estimate, the task's effort is the sum of its steps, and what is left
  counts only unfinished steps.
- Step repeat is back in full: any step, in any task, can follow the task's rounds (when it reopens), not repeat, or
  repeat on its own rule with the same form as tasks.
- A step can become its own task, linked to the old one and keeping its deadline and estimate.
- Steps reorder by dragging the handle (or ↑/↓ on it), instead of two buttons.
- Settings choose which buttons follow each step (deadline, effort, repeat, make it a task); dragging and deleting
  are always there. On a phone the buttons appear when a step is tapped, and steps use the full width.
- A task without an estimate shows "未填" instead of a second "设置".

## 0.1.3 — 2026-10-04

The 0.1.2 Outlook-style redesign was rolled back; these changes build on the 0.1.1 agenda instead.

- The day view scrolls through all 24 hours, opens at the current time, and marks now with a line and the time.
- Events and reserved times that overlap sit side by side.
- Tap any event, reserved time or task in the agenda for details: time, length, location, effort and steps, with
  "open task", "change time" and "remove" where they apply.
- Tap an empty time to reserve it: for a new task or one from the list, with an adjustable start and length, and a
  note when it overlaps something. On a phone the form rises from the bottom and stays above the keyboard.
- All-day events (Outlook export, .ics) show above the day and in the week list; they never count as busy time.

## 0.1.2 — 2026-10-04 (rolled back)

An Outlook-style calendar replaced the agenda; it went further than asked and was reverted.

## 0.1.1 — 2026-10-04

Now served at todo.onthat.top in place of the previous app.

- The previous app's data in this browser is imported automatically on first start, once, with undo.
- Sync connects by itself when the sync broker next to the app reports a connected Google Drive.
- The Outlook calendar export that Power Automate keeps in Google Drive (`outlook-calendar.json`) is read after each
  sync and shown in NOW; Settings shows when it was last updated.
- Security headers (CSP, framing, referrer, caching).

## 0.1.0 — 2026-10-04

First working build of the rewrite.

- NOW: one suggestion with its reason and key facts, a capacity warning, and a day/week agenda with navigation.
- One list with filters (today, new, due, snoozed, area/project) and linked tasks grouped under their target.
- One-line capture with Chinese and English parsing and guided chips (deadline → when → effort → importance).
- Arrangements on several days: no set time, part of day, or a reserved time from a half-hour grid with durations;
  minutes worked can be logged on a reserved time.
- Repeat: reopen in place (rounds, history, per-step rules) or a new copy (series by date or count).
- Snooze replaces waiting / someday / "not before".
- Search, undo for every change, keyboard shortcuts, settings (theme, language, working time, chip order, groups).
- Import from the previous app's JSON and from `.ics`; export a backup.
- Offline PWA with installable icons; IndexedDB storage.
- Sync engine with field-level merge and conditional writes; Google Drive remote through the sync broker (see
  `docs/sync-setup.md`; not yet connected).
