# Community question packs

Each file here is a question pack that ships inside Linux+ Quest. In the app, open
**Library → Community packs** to read about a pack and add it to your own packs.

Anyone can suggest a pack with a pull request. Packs that pass the checks below and a short
review are included in the next release.

## File format

One file per pack, named `NAME.lpq-pack.json`, where `NAME` uses lower-case letters, digits and dashes:

```json
{
 "app": "linux-plus-quest-pack",
 "v": 1,
 "id": "vim-survival",
 "by": "Your name or GitHub user",
 "about": "One sentence on what the pack covers.",
 "obj": "1.1",
 "pack": {
  "t": "Vim survival",
  "qs": [
   {"q": "The question?", "o": ["Right answer", "Wrong 1", "Wrong 2", "Wrong 3"], "e": "Why the right answer is right."}
  ]
 }
}
```

- `id` matches the file name.
- `obj` is the closest XK0-006 objective (for example `2.6`), or `"rhcsa"`.
- The **first option is always the right answer**. The app shuffles them.
- Each question has 2 to 4 options, no duplicates, and an explanation.
- 8 to 100 questions per pack. Keep questions under 400 characters and options under 200.
- Write your own questions. Do not copy them from exam dumps, books or paid courses.

## Checks

```sh
node scripts/test/packs.js
```

This runs in CI with the other tests. You can also try a pack before sending it: in the app,
**Library → My question packs → Load a pack file**.
