#!/usr/bin/env bash
# Falla si el repo contiene datos privados o algo con forma de token/credencial.
# Autor: Adriel Silva
#
# Los datos privados no se escriben aqui, porque este archivo es publico. Son expresiones
# regulares, una por linea, y se leen de:
#   - en GitHub: el secreto PRIVATE_PATTERNS
#   - en el PC:  ~/.config/portafolio/patrones-privados
# Los resultados dicen solo archivo y linea, nunca el texto: el registro tambien es publico.
set -u
fail=0
file="${PRIVATE_PATTERNS_FILE:-$HOME/.config/portafolio/patrones-privados}"
patterns="${PRIVATE_PATTERNS:-}"
if [ -z "$patterns" ] && [ -r "$file" ]; then patterns=$(cat "$file"); fi
patterns=$(printf '%s\n' "$patterns" | tr -d '\r' | sed '/^[[:space:]]*$/d')   # una linea vacia coincidiria con todo

report() { # $1 = descripción, $2 = coincidencias (archivo:línea)
  if [ -n "$2" ]; then echo "FALLO  $1:"; echo "$2" | sort -u | sed 's/^/       /'; fail=1; else echo "OK     $1"; fi
}

check() { # $1 = descripción, $2 = regex, $3 = otro archivo que no se mira
  report "$1" "$(grep -rIEno --exclude-dir=.git --exclude=privacy-scan.sh ${3:+--exclude="$3"} -e "$2" . | cut -d: -f1,2)"
}

if [ -n "$patterns" ]; then
  report "Sin datos privados en los archivos" "$(grep -rIEnio --exclude-dir=.git -e "$patterns" . | cut -d: -f1,2)"
  if command -v pdftotext >/dev/null; then
    hits=$(find . -name '*.pdf' -not -path './.git/*' -print0 | while IFS= read -r -d '' f; do
      if ! text=$(pdftotext "$f" - 2>/dev/null); then echo "$f (no se pudo leer)"
      elif grep -qiE -e "$patterns" <<<"$text"; then echo "$f"; fi
    done)
    report "Sin datos privados en los PDF" "$hits"
  else
    echo "FALLO  Falta pdftotext (poppler-utils): los PDF no se han mirado"; fail=1
  fi
else
  echo "FALLO  Faltan los patrones privados: guarda el secreto PRIVATE_PATTERNS o crea $file"; fail=1
fi

check "Sin tokens de GitHub"  'gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}'
check "Sin API keys (sk-...)" 'sk-[A-Za-z0-9-]{20,}'
check "Sin claves privadas"   'BEGIN [A-Z ]*PRIVATE KEY'
# VERIFICACION.md nombra esa marca al explicar lo que comprueba
check "Sin firma de Claude"   'Co-Authored-By|Generated with \[?Claude' VERIFICACION.md

exit $fail
