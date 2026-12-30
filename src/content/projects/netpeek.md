---
name: Netpeek
summary: A network explorer for Linux that shows what's listening, what's connecting, and which process is behind it.
logo: ../../assets/projects/netpeek.svg
stack: [Go, Linux, CLI]
links:
  repo: https://github.com/rvanhoepen/netpeek
status: active
startDate: 2026-12-29
pinned: true
order: 1
draft: true # until the repository is public
---

## What it does

Netpeek is a local, process-centric network explorer for Linux. It answers the questions you usually piece together from `ss`, `lsof` and `/proc`:

- **`ports`**: what's listening, which process owns it, and on which addresses. IPv4 and IPv6 get separate columns, so a service listening on `127.0.0.1` but not `::1` stands out.
- **`connections`**: what's connected to a port or address, and which processes are on each end.
- **`wait`**: wait for a service to start (or stop) listening, without `sleep`.
- **`free`**: find a free port for a service, starting from its default (`netpeek free postgres` prints `5433` if `5432` is taken).

```text
$ netpeek ports
PROTO  PORT   IPV4               IPV6   PID    PROCESS        USER
tcp    5173   127.0.0.1          [::1]  41250  node           dev
tcp    5432   0.0.0.0            [::]   -      (not visible)  root
tcp    8080   via [::]           [::]   41300  java           dev
```

## Decisions

### Observe, never touch

Netpeek only observes. It never kills processes, binds ports or changes firewall rules, and it doesn't need root. Even `wait` is passive by default: it watches the kernel's socket table and sends nothing. Only `--connect` sends packets, and only to the target you name.

### Made for scripts

`free` prints only the port to stdout and explains skipped ports on stderr, so `PORT=$(netpeek free postgres)` just works. `wait` has distinct exit codes for success, failure, bad usage and timeouts. Every command can also write versioned JSON, where an unknown value is `null` with a reason, never a misleading `0`. Together, `free` and `wait` replace the classic `sleep 5 && hope`:

```sh
PORT=$(netpeek free postgres) || exit 1

postgres -p "$PORT" &
netpeek wait ":$PORT" --pid "$!" --timeout 30s || exit 1
```

### Containers without entering them

With `--containers`, Netpeek also lists listeners inside Docker containers, and links host ports to the container they forward to. It reads container sockets from `/proc/<pid>/net`, so it doesn't need root or `docker exec`.

### Honest about what it can't see

As an ordinary user, Netpeek sees every socket in its network namespace, but only knows the owners of your own processes. Sockets owned by other users, like a system Postgres, show as `(not visible)` rather than as having no owner, with a note saying how many there are. It never reads environment variables or packet contents, never does DNS lookups, and sends no telemetry.

## What's next

Netpeek is in early development. A terminal UI, an `inspect` command, containers in `connections` and `wait`, and TCP throughput are on the roadmap.
