---
title: "Rust Ownership Is Not As Hard As You Think. Let's Explain It With Everyday Things."
description: "Moving, borrowing and the one rule behind Rust's most famous error messages, explained with books, plates and a whiteboard."
date: 2026-12-31
tags: [rust, programming, software-development, learning-to-code, javascript]
---

# Rust Ownership Is Not As Hard As You Think. Let's Explain It With Everyday Things.

*What if the compiler that keeps rejecting your code is actually trying to save you from a bug you haven't met yet?*

---

You've probably heard this about Rust: it's fast, it's safe, and it will fight you.

The fight usually starts on day one. You write something that would work in JavaScript or Python, and Rust answers with this:

```text
error[E0382]: borrow of moved value: `first`
```

Most people meet that message, copy a fix from somewhere, and carry on without knowing what happened. Then it comes back an hour later in a different place.

The idea behind it is called **ownership**. It's the one thing that makes Rust different from the languages you already know, and you already understand it. You use it every time you lend somebody a book.

Let's start from the beginning.

## 1. The Problem: Who Cleans Up?

When a program stores some text, it asks the computer for memory. When it's done with the text, that memory should be given back.

Who gives it back, and when?

- **In C, you do it yourself.** Forget, and your program slowly eats memory. Do it twice, or too early, and it crashes or opens a security hole.
- **In JavaScript, Python or Java, a garbage collector does it.** It keeps checking what is still in use. It's comfortable, but it has a cost while your program runs.

Rust chose a third way. It decides who cleans up *before the program runs*, using three rules:

1. Every value has one owner.
2. There is only one owner at a time.
3. When the owner goes away, the value is cleaned up.

That's all of ownership. The rest is seeing what these three rules lead to.

## 2. Moving: The Plate of Rice

Imagine you're holding a plate of jollof rice and you hand it to a friend.

Who has the plate now? Your friend. You can't eat from it any more. There's still only one plate, and it changed hands.

This is exactly what happens here:

```rust
fn main() {
    let first = String::from("jollof rice");
    let second = first;
    println!("{first}");
    println!("{second}");
}
```

`second = first` hands the plate over. `second` owns the text now, and `first` has nothing. When you then try to print `first`, Rust stops you. In Rust this is called a **move**.

Now, why should you care? In JavaScript, both names would point at the same thing and nobody would complain.

Think about rule 3. If both variables owned the text, both would try to clean it up at the end. That's the "do it twice" bug from C. The move makes it impossible.

Functions work the same way. Pass a value to a function, and you've handed over the plate:

```rust
fn eat(food: String) {
    println!("Eating {food}");
} // the food is gone here

fn main() {
    let lunch = String::from("beans");
    eat(lunch);
    // eat(lunch); // error: it has already been eaten
}
```

## 3. Copying: The Phone Number

But wait. This works fine:

```rust
fn main() {
    let a = 5;
    let b = a;
    println!("{a} {b}");
}
```

Why isn't `a` empty now?

Think about giving a friend your phone number. You don't lose it. You both have it, because writing down a few digits costs nothing.

Numbers, `true` and `false`, and single characters are so small that Rust simply copies them. A `String` could be a whole book, so Rust won't copy it without asking you.

If you really want a second one, say so:

```rust
fn main() {
    let original = String::from("my notes");
    let backup = original.clone();
    println!("{original} and {backup}");
}
```

`.clone()` is the photocopier. It does the job, and it takes time and paper. When you see it in somebody's code, you know a copy is being made there.

Here's a trap, though. When you're new, it's tempting to put `.clone()` everywhere until the errors stop. Most of the time you don't need a second copy. You only want somebody to *look* at what you have.

## 4. Borrowing: Lending a Book

Your friend wants to check something in your book. You don't give it away, and you don't photocopy 400 pages. You lend it. They read it, and it's still yours.

In Rust, you lend with `&`:

```rust
fn count_letters(text: &str) -> usize {
    text.chars().count()
}

fn main() {
    let name = String::from("Ngozi");
    println!("{} letters", count_letters(&name));
    println!("{name} is still mine");
}
```

`&name` means "you can look at this, but it stays mine". The function reads it and gives nothing back, because it never owned it.

This is what you want most of the time. If a function only needs to read something, let it borrow.

## 5. Changing Things: The Whiteboard

Reading is easy to share. Ten people can read the same whiteboard at once.

Writing is different. Imagine you're copying notes from the board while someone else is wiping it and writing new ones. Your notes end up half old and half new.

So Rust has one rule for borrowing. At any moment you can have:

- **many readers** (`&`), or
- **one writer** (`&mut`),

and never both at the same time.

Lending something so it can be changed looks like this:

```rust
fn add_item(list: &mut Vec<String>, item: &str) {
    list.push(item.to_string());
}

fn main() {
    let mut shopping = Vec::new();
    add_item(&mut shopping, "bread");
    add_item(&mut shopping, "milk");
    println!("{shopping:?}");
}
```

Notice that `mut` is written in both places. Anyone reading `main` can see that `add_item` may change the list. Nothing happens behind your back.

## 6. The Bug This Rule Prevents

Is this rule really worth the trouble? Look at this:

```rust
fn main() {
    let mut numbers = vec![1, 2, 3];
    let first = &numbers[0];
    numbers.push(4);
    println!("{first}");
}
```

It looks harmless. You look at the first number, add one more to the end, and print the first number.

But a list has a limited space in memory. When it's full, adding an item moves the *whole list* to a bigger space. `first` would still be pointing at the old space, where there's nothing any more.

It's like writing down a friend's address, and then they move house. You turn up and knock, and a stranger opens the door.

In C, that program might work today and crash next month. In Rust, it doesn't compile.

And the fix is often just a change of order. Finish reading, and then write:

```rust
fn main() {
    let mut numbers = vec![1, 2, 3];
    let first = &numbers[0];
    println!("{first}"); // done reading
    numbers.push(4);
    println!("{numbers:?}");
}
```

Rust sees that `first` isn't used after the `println!`, so the lending is over and you may write again.

## 7. If You Write React, You Know This Already

You may have been following this rule for years.

In React, you don't change state directly. You don't push to an array that a component is still reading. Props are for reading, and changes go through one setter. We follow these rules because we've seen the strange bugs that come from breaking them.

It isn't exactly the same thing, but the instinct is: **don't change something while somebody else is reading it.**

The difference is who checks. In React, it's a habit, a linter and a code review. In Rust, it's the compiler, every time.

## 8. So What Should I Use?

When you write a function, ask what it needs to do with the value:

- **Only look at it?** Take `&T`. Start here.
- **Change it for the caller?** Take `&mut T`.
- **Keep it, or use it up?** Take `T`.

And when the compiler complains, ask three questions before you change anything:

1. Who owns this value?
2. Did I give it away by accident, when I only wanted to lend it?
3. Is somebody still reading while I'm trying to write?

One of them is nearly always the answer.

## 9. The Takeaway

Ownership sounds like a computer science topic, but it's how we already treat things:

- Hand over a plate, and you no longer have it. That's a **move**.
- Share your phone number, and you both have it. That's a **copy**.
- Lend a book, and it's still yours. That's a **borrow**.
- Many can read the whiteboard, or one can write on it. That's **the rule**.

The compiler isn't fighting you. It's asking who has the plate.

If you'd like to practise, I built a free course called [Rustic](https://rustic-olateju.web.app). The ownership and borrowing lessons run in your browser, with exercises that check your code. There's nothing to install, and [the code is open](https://github.com/tejHacks/rustic).

*Next time Rust says "borrow of moved value", don't reach for the fix first. Ask who's holding the plate.*
