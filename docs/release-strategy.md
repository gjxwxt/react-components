# Release Strategy

## Channels

1. Pre-release: publish to `next` tag (or `rc` naming for package versions).
2. Stable: promote to `latest` only after integration validation in two target projects.

## Required Release Notes

Every release must include:

1. Change summary.
2. Compatibility impact.
3. Upgrade steps.

## Commands

1. Create changeset: `pnpm changeset`
2. Bump versions: `pnpm changeset:version`
3. Publish packages: `pnpm changeset:publish`
