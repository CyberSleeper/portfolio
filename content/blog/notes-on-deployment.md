---
title: "A Few Notes on Deploying Services"
date: "2026-06-15"
excerpt: "Small, hard-won lessons from running services with Docker, Nginx, and a monitoring stack."
tags: ["devops", "docker", "nginx"]
---

A collection of things I've learned deploying and operating services — the kind
of details that don't show up in tutorials but bite you in production.

## Run as a dedicated user, not root

It's tempting to automate deployments as `root` because everything just works.
Don't. Create a dedicated deployment user with only the permissions it needs.
When something goes wrong (and it will), a blast radius the size of a single
service is much better than the whole machine.

## Put resource limits on everything

A single runaway container can starve the rest of the box. Set limits explicitly:

```yaml
# docker-compose.yml
services:
  api:
    image: my-api:latest
    deploy:
      resources:
        limits:
          cpus: "1.0"
          memory: 512M
```

The same applies to `systemd` units with `MemoryMax=` and `CPUQuota=`.

## Measure before you tune

Before optimizing, load-test. A quick [k6](https://k6.io) script tells you where
the real bottleneck is instead of where you *think* it is:

```js
import http from "k6/http";
import { sleep } from "k6";

export const options = { vus: 50, duration: "30s" };

export default function () {
  http.get("https://staging.example.com/health");
  sleep(1);
}
```

## Monitoring earns its keep during incidents

Prometheus + Grafana feel like overhead right up until a server falls over at 2am.
Then a dashboard showing a memory leak climbing over the last six hours turns a
panicked guessing game into a five-minute fix.

> The best time to set up monitoring was before the outage. The second best time
> is now.

More notes as I collect them.
