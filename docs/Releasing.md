# Releasing

A release is one version of one volume, published on GitHub from a tag such as `production-v0.1.0`. It has two
files:

| File | Holds |
|---|---|
| `vertical3d-production.pdf` | The screen build |
| `vertical3d-production-models.zip` | The models the text sends readers to, listed in `scripts/release.ts`, and the license |

The names have no version in them, because the README links to the latest release's PDF by name. The print
PDF isn't published, since no printer's specification has been checked against it yet.

**A published release can't be changed.** The repository has immutable releases switched on, so a mistake is
fixed by the next version.

## The version and the changelog

The version is set in the volume's `book.typ`. [CHANGELOG.md](../CHANGELOG.md) has a section for it, headed
`## Production 0.1.0`, and a pull request that changes what a reader sees adds to that section. After a
release, the next such pull request moves the version in `book.typ` and starts a new section.

Move the last number for corrections, and the middle one for new topics or a new release of Vertical3D.

## Before the tag

1. Run `npm run check`, and then `node scripts/release.ts production`.
2. Look at every page of `out/release/vertical3d-production.pdf`, and click the links.
3. Read the text against the manual of the pinned release, `git show v<version>:docs/manual/...` in a
   vertical3d clone.
4. Unpack the models into an empty folder and open each one the way "Install" says to.
5. Read `out/notes.md`, which becomes the release's page.
6. Fix what you found in a pull request, and wait for `check` to pass on `main`.

## The tag

Tag the commit on `main` and push the tag:

```
git switch main
git pull --ff-only
git tag production-v0.1.0
git push origin production-v0.1.0
```

To try the workflow first, push `production-v0.1.0-rc.1`. It publishes a pre-release, which the README's link
passes over.

[release.yml](../.github/workflows/release.yml) then runs every check, attests the two files, and publishes
them. If a check fails, nothing is published. Delete the tag, fix the trouble on `main`, and tag again.

## After it

1. Download the PDF through the README's link and open it. The version on page 2 should be the new one.
2. Check that the files came from the workflow:

   ```
   gh attestation verify vertical3d-production.pdf --repo farrcraft/vertical3d-books
   ```
3. Unpack the published models and open one.
