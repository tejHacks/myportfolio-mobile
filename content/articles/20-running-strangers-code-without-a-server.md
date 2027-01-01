---
title: "My App Runs Any Code You Type. So I Put It Online Without Its Server."
description: "How I built a Rust course that compiles real code, why its server must never face the internet, and how the tests check every example."
date: 2026-12-31
tags: [rust, webassembly, web-development, software-development, react]
---

# My App Runs Any Code You Type. So I Put It Online Without Its Server.

*Some features are only safe as long as nobody else can reach them.*

---

I built [Rustic](https://rustic-olateju.web.app), an app for learning Rust. You read a short lesson, change the code beside it, press Run, and the real Rust compiler answers.

On my laptop, that was the easy part. The page sends your code to a small server written in Rust. The server saves it to a file, calls the compiler, runs the program and sends back what it printed.

Then I wanted to put it online.

Read that description again with a stranger in mind: *a server that runs whatever code you send it.* In security, we have a name for that. It's called **remote code execution**, and people get paid to find it in other people's apps. I'd built it as a feature.

This is how I put it online anyway, and what I learned on the way.

![A lesson in Rustic, with the explanation on the left and the code on the right](https://tejusportfolio.vercel.app/projects/rustic/screen-1-lesson-page.png)

## 1. Making It Safe on Your Own Computer

Even on your own machine, "only I can use it" isn't automatic.

The server listens on `127.0.0.1`, so other computers can't connect. But your *browser* can, and your browser visits other websites. A page on some random site could try to send a request to `localhost:4500` while Rustic is running.

So before anything else, the server checks where a request comes from. The `Host` header must be this computer, and if there's an `Origin`, that must be a localhost page too. Everything else gets a 403.

Then it limits what a program can do:

- The compiler gets 30 seconds and the program gets 5. An endless loop is a normal beginner mistake, so it can't be allowed to freeze anything.
- Output stops at 64 KB. A loop that prints for ever is just as common.
- On a Mac, programs run in a sandbox with no network, and they can't write files.

That's reasonable for **you**, running **your own** code. A program can still read files on your machine, though, so it's nowhere near enough for strangers.

## 2. The Decision: Don't Host the Server

I could have tried to harden it: containers, limits for every user, a queue, monitoring, and patches for as long as the site is up. For a free learning site, that's a lot of danger to look after.

So I asked a different question. **What does the server actually do, and does the website need it?**

It did three things:

1. **Send the lessons.** They never change between deploys. They can be a file.
2. **Search the course.** It's a few hundred kilobytes of text. The browser can do that.
3. **Compile and run code.** This one really needs a machine somewhere.

For the third, the Rust project already runs the [Rust Playground](https://play.rust-lang.org), a public sandbox built for exactly this job. So the online version sends your code there, and the page tells you so, so that you don't paste anything private.

What's left is a folder of static files. There's no server of mine to break into, because there isn't one.

The two versions share almost all their code. One line chooses between them:

```ts
export const { getLessons, runCode, searchCode } = HOSTED ? hosted : local
```

Both sides offer the same three functions, so the rest of the app barely needs to know which one it's talking to. It only checks so it can show that privacy note.

## 3. Depending on Somebody Else Has a Price

The Playground is generous, and it isn't mine. It can be slow, busy or down, and my app has to cope.

Testing showed me two cases I hadn't handled:

- **Sometimes a request just hangs.** I was waiting a full minute before giving up. Now it's 30 seconds, with a message that says what happened and what to try.
- **An endless loop came back as a server error.** A learner who forgot to end a loop would have read "answered 500", which teaches nobody anything. Now it says: *"Your program was stopped after 10 seconds. Is there a loop that never ends?"*

Your error messages are part of the lesson. That's obvious in a learning app, but I think it's true in every app.

## 4. The Bug That Only Returning Visitors Would See

The lessons live in a file called `lessons.json`. After I redesigned them, the new app expected a new shape of file.

My hosting told browsers they could keep files for an hour. So someone who had visited earlier could load the **new app** with the **old lessons**. For me, on a fresh browser, everything worked.

The fix is small. Files with a unique name for each build can be cached for a year. The page and the data must be checked every time:

```json
{ "key": "Cache-Control", "value": "no-cache" }
```

Despite its name, `no-cache` doesn't mean "never store this". It means "ask me if it's still current before you use it".

If your app and its data are released together, make sure they also *arrive* together.

## 5. React Reading Rust's Memory

Rustic also includes Conway's Game of Life, written in Rust and compiled to WebAssembly. A grid of cells lives and dies by simple rules, many times a second.

The obvious way is to ask Rust for the board on every frame, and get a copy. The better way is to not copy anything.

WebAssembly's memory is visible to JavaScript as one long row of bytes. So Rust only says *where* the board is:

```text
#[unsafe(no_mangle)]
pub unsafe extern "C" fn life_cells(life: *const Life) -> *const u8 {
    unsafe { &*life }.cells().as_ptr()
}
```

JavaScript then looks straight at that spot:

```ts
const cells = new Uint8Array(rust.memory.buffer, rust.life_cells(life), WIDTH * HEIGHT)
```

It's like the difference between posting someone a photo of your whiteboard every second, and giving them a chair in the room.

There's a catch, and it's why this code is marked `unsafe`: Rust can't check what JavaScript does with that address. So the unsafe part is one thin file, and the rules of the game are ordinary, safe, tested Rust.

![Conway's Game of Life running in Rustic](https://tejusportfolio.vercel.app/projects/rustic/screen-4-life-game.png)

## 6. Then I Used It, and Learned Nothing

Here's the uncomfortable part. The engineering worked, and the course was bad.

Each lesson was a short paragraph and one piece of code. I opened my own app and couldn't tell whether I was reading or learning. Everything on the page was correct, and there was no meat in it.

So the course was rewritten: 29 lessons with proper explanations, 90 exercises that check your answer, and a project at the end of every group. The last project is a small programming language.

What changed most was the feedback. Before, you pressed Run and saw some output. Now you press Check and see this:

```text
sum(1, 2, 3, 4)
should give 10
but gave    2
```

Now you know that you're wrong, and by how much. You can try again straight away.

![An exercise in Rustic with every check passed](https://tejusportfolio.vercel.app/projects/rustic/screen-2-exercise.png)

## 7. Testing the Lessons Like Code

A course with a broken example is worse than no course. A beginner will assume *they* are the problem.

So the lessons are tested with the real compiler. For every lesson, the tests check that:

- each example prints exactly what the page says it prints
- each example that's broken on purpose fails with the error the page shows
- each solution passes its own checks, without a single compiler warning
- no exercise passes *before* you've done anything

That last one is easy to forget. An exercise that's already green when you open it teaches you to stop trusting the green.

All of it runs with one command, `cargo test`, in about a minute.

## 8. The Takeaway

If you build something that runs other people's code, or does anything else powerful, these are the points I'd keep:

- **Ask what the server is really for.** Mine did three jobs, and only one needed a machine.
- **The safest server is the one you don't run.** Static files have very little to attack.
- **Handle the slow and the strange, not only the broken.** Hanging requests and endless loops are normal days.
- **Test your content.** If it can be wrong, it can be checked.
- **Use your own product.** The tests said everything passed. Sitting down and using it told me that it wasn't good enough.

You can [try Rustic here](https://rustic-olateju.web.app). It's free, and there's nothing to install. [The code is on GitHub](https://github.com/tejHacks/rustic), under the MIT license.

*Build powerful things. Then think carefully about who can reach them.*
