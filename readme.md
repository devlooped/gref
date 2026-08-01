# gref

**g**it-backed **ref**erences — a compact string format for pointing at
content in a remote git-hosted repository.

<!-- #content -->

```
owner/repo@ref:name
```

gref is the shorthand you already type in chat and CLIs, written down as
a small, portable grammar tools can share.

## Examples

```text
kzu/sandbox
kzu/sandbox@v1.2.3:src/hello.cs
kzu/sandbox@main:src/
kzu/skills@main:code-review
github.com/kzu/sandbox@main:program.cs
gist.github.com/kzu/0ac826dc7de666546aaedd38e5965381:run.cs
gitlab.com/kzu/runcs@main:program.cs
```

| Piece | Meaning |
| --- | --- |
| `host/` | Optional forge (`github.com`, `gitlab.com`, `gist.github.com`, …) |
| `owner/repo` | Repository (or gist id) |
| `@ref` | Optional branch, tag, or commit (may include `/`, e.g. `feature/foo`) |
| `:name` | Optional file path, folder path (trailing `/`), or application-specific logical name (e.g. a skill looked up from `catalog.json` or a conventional folder) |

Omitted host, ref, or name are filled in by the **application** (many tools
default host to `github.com`).

## Spec

The formal grammar and rules live in
[`gref.md`](https://github.com/devlooped/gref/blob/main/gref.md). Published
releases are mirrored on **[gref.sh](https://gref.sh)** (homepage = latest),
with prior versions in the version menu.

## Used by

gref is the remote-ref shape used by:

- **[go#](https://github.com/devlooped/go-sharp)** — run file-based C# apps
  locally or from a remote ref (`dnx go -- owner/repo@ref:name`)
- **[runfile](https://github.com/devlooped/runfile)** — run C# programs from
  GitHub, Gist, or GitLab refs (`dnx runfile owner/repo@ref:name`)

Those tools may accept additional host-specific conveniences beyond the
core format; the [spec](https://gref.sh) defines the portable string.

## License

MIT — see [license.txt](https://github.com/devlooped/gref/blob/main/license.txt).

<!-- #content -->
