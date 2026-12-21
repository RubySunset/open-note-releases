# open-note releases

Built versions of open-note, a notebook app for macOS. This repository holds
only the app, not its source code.

## Install

1. Download `open-note.dmg` from the
   [latest release](https://github.com/RubySunset/open-note-releases/releases/latest).
2. Open it and drag open-note to Applications.
3. The app is not signed with an Apple developer certificate, so macOS
   refuses to open it at first. Allow it once, in Terminal:

   ```bash
   xattr -dr com.apple.quarantine /Applications/open-note.app
   ```

   or open the app once, then choose **Open Anyway** under **System
   Settings → Privacy & Security**.

It runs on Apple silicon and Intel Macs, macOS 11 or later.

## Updates

open-note looks here for a newer version each time it starts, and offers to
install it. You can also choose **open-note → Check for Updates…**. Every
update is signed, and open-note refuses one whose signature does not match.

## What a release contains

| File | What it is for |
| --- | --- |
| `open-note.dmg` | Installing open-note |
| `open-note.app.tar.gz` | Downloaded by an installed open-note to update itself |
| `latest.json` | Tells an installed open-note which version is newest |
