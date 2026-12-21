#!/bin/bash
# Fase 5: comprueba 200, tiempo y texto en el HTML de las páginas cambiadas (UA GPTBot; Cloudflare bloquea urllib).
B=https://tonykansaiguide.com
while read u t; do
  r=$(curl -s -A GPTBot -o /tmp/claude-501/p.html -w "%{http_code} %{time_total}" "$B$u")
  n=$(grep -c "$t" /tmp/claude-501/p.html)
  echo "$u $r texto=$n"
done <<L
/ar/arabic-speaking-guide-japan/ datos-rapidos
/es/guia-espanol-kansai/ datos-rapidos
/es/kyoto/ datos-rapidos
/es/osaka/ datos-rapidos
/en/kyoto/ datos-rapidos
/en/osaka/ datos-rapidos
/en/spanish-speaking-guide-japan/ datos-rapidos
/en/arabic-speaking-guide-japan/ datos-rapidos
/en/halal-kyoto-osaka/ datos-rapidos
/en/mosques-kansai/ datos-rapidos
/ar/kyoto/ datos-rapidos
/ar/osaka/ datos-rapidos
/ar/halal-kyoto-osaka/ datos-rapidos
/ar/mosques-kansai/ datos-rapidos
/es/prices/ 1 de mayo
/en/prices/ 1 May
/ar/prices/ 39,999
/es/ validThrough
/en/ validThrough
/ar/ validThrough
L
