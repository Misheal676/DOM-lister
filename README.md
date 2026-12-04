# JavaScript DOM Basics: Item Lister

The practice project for our JavaScript DOM sessions.

| File / folder | What it is |
|---|---|
| `index.html` | The practice page ("Item Lister") |
| `style.css` | The styles for the page |
| `dom.js` | Where you write your JavaScript |
| `slides/` | The session slides (PDF) |

---

## 1. Get your own copy

You need a GitHub account. If you don't have one, sign up at [github.com](https://github.com) first.

1. At the top of this page, click **Use this template** → **Create a new repository**.
2. Choose your own account as the owner and name it `dom-item-lister`.
3. Set it to **Public** and click **Create repository**.

You now have your own copy of the starter files. Work in **your** repository, not this one.

---

## 2. Get it onto your computer

**First time using Git on this computer?** Tell Git who you are (once only):

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

On your new repository's page, click the green **Code** button and copy the HTTPS URL. Then, in a terminal:

```bash
git clone https://github.com/your-username/dom-item-lister.git
cd dom-item-lister
```

If Git asks you to sign in, follow the prompt in the browser.

---

## 3. Open the project

1. Open the `dom-item-lister` folder in VS Code (**File → Open Folder**).
2. Install the **Live Server** extension from the Extensions panel.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Press **F12** and open the **Console** tab. You should see `dom.js is connected!`

---

## 4. Create a branch for the exercise

Open a terminal in VS Code (**Terminal → New Terminal**) and run:

```bash
git switch -c part-1-exercise
```

> If `git switch` isn't recognised, your Git is older. Use `git checkout -b part-1-exercise` instead.

Check you're on the new branch (the `*` marks your current branch):

```bash
git branch
#   main
# * part-1-exercise
```

Do all your exercise work on this branch. `main` keeps the clean starter files.

---

## 5. Part 1 exercise

Write all your code in `dom.js`. **Don't edit `index.html` or `style.css`.** Every task uses only what we covered in Part 1.

| # | Task | Topic |
|---|---|---|
| 1 | Log `document.URL` and the page's form (`document.forms[0]`) in the console. | Exploring `document` |
| 2 | Change the browser tab title to "My Shopping List". | Changing `document` properties |
| 3 | Change the header text to "My Shopping List". | `getElementById`, `textContent` |
| 4 | Give the header a navy background. | `style`, camelCase |
| 5 | Change the "Add Items" heading to "Add **new** items", with "new" in bold. | `innerHTML` |
| 6 | Set the header's `innerHTML` to `My List <span style="display:none">(secret)</span>`, then log its `textContent` and `innerText`. What's the difference, and why? | `textContent` vs `innerText` |
| 7 | Change the second list item to "Eggs". | `getElementsByClassName`, counting from 0 |
| 8 | Make every list item's text navy. | Looping over a collection |
| 9 | Log how many `li` elements are on the page. | `getElementsByTagName` |
| 10 | Put "e.g. Milk" in the text box and change the button text to "Add". | `querySelector`, attribute selectors |
| 11 | Make the last list item bold. | `querySelector`, `:last-child` |
| 12 | Stripe the list: odd items light grey. | `querySelectorAll`, `:nth-child`, `forEach` |
| 13 | **Bonus:** try `.forEach()` on the result of `getElementsByClassName`. What error do you get? Make it work. | HTMLCollection vs NodeList |

> Task 6 overwrites the header text from task 3. That's expected.

Write your answers to the questions in tasks 6 and 13 as comments in `dom.js`.

### Commit as you go

Commit after each group of tasks, so your history shows your progress:

```bash
git add dom.js
git commit -m "Tasks 1–4: explore document, change header"
```

Suggested commit points: after tasks **4**, **6**, **9**, **12**, and the **bonus**.

---

## 6. Submit your work

Push your branch to GitHub:

```bash
git push -u origin part-1-exercise
```

Then open a pull request:

1. Go to your repository on GitHub.
2. Click **Compare & pull request** (or **Pull requests → New pull request**).
3. Set **base** to `main` and **compare** to `part-1-exercise`.
4. Click **Create pull request**.

Send the pull request link to your facilitator. Don't merge it: we'll review it there.
