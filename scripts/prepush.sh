#!/bin/bash
# Uso: prepush.sh
# Monta un repositorio de juguete con un disparador pre-push que ejecuta el recorrido crítico y
# prueba a publicar. Si el recorrido falla, el disparador cancela la publicación.
set -u
RAIZ=$(cd "$(dirname "$0")/.." && pwd)
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
git init -q --bare "$TMP/remoto.git"
git init -q -b main "$TMP/trabajo"
cd "$TMP/trabajo"
git config user.email demo@example.com; git config user.name Demo
git remote add origin "$TMP/remoto.git"
cat > .git/hooks/pre-push <<HOOK
#!/bin/bash
inicio=\$(date +%s)
salida=\$(cd "$RAIZ" && npx playwright test -c lecciones/5-alturas/playwright.config.ts recorrido.spec.ts --reporter=line 2>&1)
codigo=\$?
echo "\$salida" | grep -E "passed|failed"
echo "el disparador tardó \$((\$(date +%s) - inicio)) s"
exit \$codigo
HOOK
chmod +x .git/hooks/pre-push
echo cambio > nota.txt; git add nota.txt; git commit -qm "un cambio"
git push origin main 2>&1
