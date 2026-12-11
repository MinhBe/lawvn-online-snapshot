#!/bin/bash
# dev-pg.sh DBNAME PORT STATE : local Worker against a disposable database on the Neon test branch
cd "$(dirname "$0")/.."
export WRANGLER_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE="$(tr -d '\r\n' < keys/neon-test.url | sed "s#/lawvn?.*#/$1?sslmode=require#")"
export CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE="$WRANGLER_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE"
exec npx wrangler dev -c wrangler.pg.jsonc --port "$2" --persist-to ".wrangler/$3" --show-interactive-dev-session=false "${@:4}"
