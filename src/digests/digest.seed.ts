// Topic names must match the seeds in topics.seed.ts
export const digestSeeds = [
  {
    topicName: 'Python',
    title: 'Python Weekly Digest: Async, Typing & Tooling',
    publishedAt: new Date('2026-04-10T08:00:00Z'),
    cards: [
      {
        title: 'asyncio.TaskGroup lands in Python 3.11',
        body: 'The new TaskGroup context manager lets you run multiple coroutines concurrently and cancels them all if any one raises — a clean alternative to gather().',
        sourceUrl:
          'https://docs.python.org/3/library/asyncio-task.html#task-groups',
      },
      {
        title: 'PEP 695 — Type Parameter Syntax',
        body: 'Python 3.12 introduces concise syntax for generic classes and functions: `def first[T](items: list[T]) -> T`. No more TypeVar boilerplate.',
        sourceUrl: 'https://peps.python.org/pep-0695/',
      },
      {
        title: 'uv: A Rust-powered pip replacement',
        body: "Astral's uv resolves and installs packages 10-100x faster than pip. It also replaces virtualenv and pip-tools in a single binary.",
        sourceUrl: 'https://github.com/astral-sh/uv',
      },
      {
        title: 'Ruff 0.4 — the linter that formats too',
        body: "Ruff's new formatter is Black-compatible and runs in a fraction of the time. One tool for linting and formatting, zero config needed.",
        sourceUrl: 'https://docs.astral.sh/ruff/',
      },
    ],
  },
  {
    topicName: 'Django',
    title: 'Django Digest: ORM Improvements & Security',
    publishedAt: new Date('2026-04-11T08:00:00Z'),
    cards: [
      {
        title: 'Django 5.0 — composite primary keys preview',
        body: 'The upcoming composite primary key feature lets you declare multi-column PKs natively on models, removing the need for workarounds on legacy schemas.',
        sourceUrl: 'https://docs.djangoproject.com/en/dev/topics/db/models/',
      },
      {
        title: 'select_related vs prefetch_related — choosing right',
        body: 'select_related does a SQL JOIN for ForeignKey/OneToOne; prefetch_related runs a second query for M2M or reverse FK relations. Picking wrong leads to N+1.',
        sourceUrl:
          'https://docs.djangoproject.com/en/5.0/ref/models/querysets/#select-related',
      },
      {
        title: 'django-csp 4.0 — Content Security Policy made easy',
        body: 'The updated django-csp package adds nonce support and per-view policy overrides, making CSP headers practical without fighting the middleware.',
        sourceUrl: 'https://django-csp.readthedocs.io/',
      },
      {
        title: 'Async Django views are stable in 4.1+',
        body: 'Django now supports fully async class-based and function-based views. Pair with async ORM queries for end-to-end async request handling.',
        sourceUrl: 'https://docs.djangoproject.com/en/5.0/topics/async/',
      },
    ],
  },
  {
    topicName: 'WSJ Markets',
    title: 'Markets Digest: Fed, Equities & Macro',
    publishedAt: new Date('2026-04-12T08:00:00Z'),
    cards: [
      {
        title: 'Fed holds rates steady, signals two 2025 cuts',
        body: 'The Federal Reserve kept the federal funds rate at 5.25-5.50% and updated its dot plot to project two quarter-point cuts later in 2025, contingent on inflation progress.',
        sourceUrl: 'https://www.wsj.com/economy/central-banking',
      },
      {
        title: 'S&P 500 closes at record high amid earnings beat',
        body: 'The index surpassed 5,500 as mega-cap tech companies reported stronger-than-expected Q1 earnings, pushing forward P/E ratios back above 22x.',
        sourceUrl: 'https://www.wsj.com/market-data/stocks',
      },
      {
        title: 'Dollar weakens as euro-zone PMI surprises to upside',
        body: 'EUR/USD climbed to 1.095 after euro-zone composite PMI hit 52.1, its highest in 11 months, suggesting the ECB may slow its own rate-cutting path.',
        sourceUrl: 'https://www.wsj.com/market-data/currencies',
      },
      {
        title: 'Oil slips on surprise inventory build',
        body: 'Brent crude fell 1.4% to $83.20/bbl after EIA data showed a 4.6 million-barrel build in U.S. crude inventories, outpacing analyst estimates of a 1.2 million-barrel draw.',
        sourceUrl: 'https://www.wsj.com/market-data/commodities',
      },
    ],
  },
];
