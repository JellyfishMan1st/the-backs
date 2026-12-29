# The Backs

A small blog with ASCII art. GitHub Pages builds it, and it needs nothing else to run.

## Change some words

1. Open the file. Posts are in the `_posts` folder and the introduction is `index.md`.
2. Press the pencil, change the words and press **Commit changes**.
3. Wait a minute or two, then refresh the site.

Leave the lines between the two `---` marks at the top in place. The post's title is in there.

## Add a post

1. Open the `_posts` folder, then press **Add file** and **Create new file**.
2. Name it with the date and a short title, like `2027-01-03-second-post.md`. The date has to be in that order.
3. Paste this in and write underneath:

```
---
title: "Second post"
---
First paragraph.

Leave an empty line between paragraphs.

Best,<br>
JT
```

4. Press **Commit changes**. The front page adds it to the list by itself.

To put the fountain picture on a post, add a line saying `art: fountain` under its title.

## Delete a post

Open its file, press the **...** menu and choose **Delete file**. Old versions stay in the project's history, which anyone can see while the project is public.

## What everything is

| File | What it does |
| --- | --- |
| `_posts` | One text file for each post |
| `index.md` | The introduction on the front page |
| `_config.yml` | The site's name, and whether search engines may list it |
| `assets/style.css` | Colours, sizes and spacing |
| `assets/scene.js` | The front page view and the moving border |
| `assets/fountain.js` | The fountain with Henry VI in his Christmas hat |
| `_layouts` | The page templates |
