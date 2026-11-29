#!/usr/bin/env sh
# Idempotent PostgreSQL SQL migration runner for CoWorkingStay VPS.
# Applies versioned Drizzle SQL files in drizzle/*.sql inside coworkingstay-db
# without requiring Node.js or drizzle-kit on the production host.

set -eu

SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
REPO_ROOT="$(CDPATH= cd -- "${SCRIPT_DIR}/.." && pwd)"
MIGRATIONS_DIR="${MIGRATIONS_DIR:-${REPO_ROOT}/drizzle}"
CONTAINER_NAME="${CONTAINER_NAME:-coworkingstay-db}"

# Load POSTGRES_DB / POSTGRES_USER from .env if present
if [ -f "${REPO_ROOT}/.env" ]; then
  set -a
  # shellcheck disable=SC1091
  . "${REPO_ROOT}/.env"
  set +a
fi

DB_USER="${POSTGRES_USER:-coworkingstay}"
DB_NAME="${POSTGRES_DB:-coworkingstay}"

if [ ! -d "${MIGRATIONS_DIR}" ]; then
  echo "[migrate] No migrations directory found at ${MIGRATIONS_DIR}" >&2
  exit 1
fi

# Ensure tracking table exists
docker exec -i "${CONTAINER_NAME}" psql -v ON_ERROR_STOP=1 -U "${DB_USER}" -d "${DB_NAME}" <<'SQL'
CREATE TABLE IF NOT EXISTS schema_migrations (
  filename TEXT PRIMARY KEY,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
SQL

APPLIED_COUNT=0

for FILE in "${MIGRATIONS_DIR}"/*.sql; do
  [ -e "${FILE}" ] || continue
  BASENAME="$(basename "${FILE}")"
  SAFE_NAME="$(printf '%s' "${BASENAME}" | sed "s/'/''/g")"

  ALREADY="$(docker exec "${CONTAINER_NAME}" psql -tAc "SELECT 1 FROM schema_migrations WHERE filename = '${SAFE_NAME}' LIMIT 1;" -U "${DB_USER}" -d "${DB_NAME}" | tr -d '[:space:]')"

  if [ "${ALREADY}" = "1" ]; then
    echo "[migrate] [skip] ${BASENAME} (already applied)"
    continue
  fi

  echo "[migrate] [apply] ${BASENAME} ..."
  {
    echo "BEGIN;"
    cat "${FILE}"
    echo ""
    echo "INSERT INTO schema_migrations (filename) VALUES ('${SAFE_NAME}');"
    echo "COMMIT;"
  } | docker exec -i "${CONTAINER_NAME}" psql -v ON_ERROR_STOP=1 -U "${DB_USER}" -d "${DB_NAME}"

  echo "[migrate] [ok] ${BASENAME}"
  APPLIED_COUNT=$((APPLIED_COUNT + 1))
done

echo "[migrate] Complete (${APPLIED_COUNT} new migration(s) applied)."
