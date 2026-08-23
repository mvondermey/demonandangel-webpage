#!/bin/bash
# optimize_images.sh — Bild-Diät für demonandangel.eu
#
# Hintergrund (Lighthouse mobil, 23.08.2026): LCP 6,1 s.
# Zwei Ursachen: (1) HeroGallery lud alle 9 Hero-Bilder gleichzeitig mit
# loading="eager" (Fix im Code, nicht hier), (2) die Bilder werden in einer
# Auflösung ausgeliefert, die um ein Vielfaches über der Darstellungsgröße
# liegt — maenner-behandlung.jpg war 8688x5792 / 22 MB für eine Karte von
# ~350 px Breite.
#
# Das Skript arbeitet IN PLACE auf public/images. Die Originale liegen in Git,
# ein Rücksetzen ist also `git checkout -- public/images`.
# Aufruf: bash tools/images/optimize_images.sh
set -euo pipefail

cd "$(dirname "$0")/../.."
IMG=public/images
test -d "$IMG" || { echo "FEHLER: $IMG nicht gefunden"; exit 1; }

command -v magick >/dev/null || { echo "FEHLER: ImageMagick (magick) fehlt"; exit 1; }

vorher=$(du -sb "$IMG" | cut -f1)

# ImageMagick muss für das 50-Megapixel-Bild mehr Speicher bekommen dürfen.
# Die System-Policy von ImageMagick weist Bilder über 8192 px Kantenlänge ab —
# maenner-behandlung.jpg war 8688x5792. Policy-Grenzen lassen sich nicht per
# -limit anheben, wohl aber über eine eigene policy.xml im Suchpfad.
POLICY_DIR="${TMPDIR:-/tmp}/magick-policy-dna"
mkdir -p "$POLICY_DIR"
sed -e 's|name="width" value="8KP"|name="width" value="64KP"|' \
    -e 's|name="height" value="8KP"|name="height" value="64KP"|' \
    -e 's|name="area" value="16KP"|name="area" value="1GP"|' \
    /etc/ImageMagick-7/policy.xml > "$POLICY_DIR/policy.xml"
export MAGICK_CONFIGURE_PATH="$POLICY_DIR"

LIMITS=(-limit memory 1GiB -limit map 2GiB)

# --- 1. Inhaltsbilder: auf sinnvolle Auslieferungsbreite bringen -------------
# Alle werden auf höchstens ~600 px CSS-Breite dargestellt; 1600 px lässt
# Retina-Reserve und ist immer noch ein Bruchteil des Originals.
for f in maenner-behandlung.jpg laser-epilation.jpg hero-bg.jpg \
         young-beautiful-woman.jpg brunette-woman.jpg \
         beautiful-female-legs.jpg 2149134359.jpg; do
  test -f "$IMG/$f" || { echo "  übersprungen (fehlt): $f"; continue; }
  alt=$(stat -c%s "$IMG/$f")
  magick "${LIMITS[@]}" "$IMG/$f" \
    -auto-orient -resize '1600x1600>' -strip -sampling-factor 4:2:0 \
    -quality 82 -interlace JPEG "$IMG/$f"
  neu=$(stat -c%s "$IMG/$f")
  printf '  %-32s %8s KB -> %6s KB\n' "$f" $((alt/1024)) $((neu/1024))
done

# --- 2. Hero-Bilder: JPEG straffen + WebP-Zwilling für <picture> -------------
# Die HeroGallery liefert WebP mit JPEG-Fallback aus.
for i in 1 2 3 4 5 6 7 8 9; do
  f="$IMG/hero-$i.jpg"
  test -f "$f" || continue
  alt=$(stat -c%s "$f")
  magick "${LIMITS[@]}" "$f" \
    -auto-orient -resize '1600x1600>' -strip -sampling-factor 4:2:0 \
    -quality 80 -interlace JPEG "$f"
  magick "${LIMITS[@]}" "$f" -quality 72 -define webp:method=6 "$IMG/hero-$i.webp"
  neu=$(stat -c%s "$f"); web=$(stat -c%s "$IMG/hero-$i.webp")
  printf '  %-32s %8s KB -> %6s KB (webp %s KB)\n' "hero-$i.jpg" $((alt/1024)) $((neu/1024)) $((web/1024))
done

# --- 3. Marken-PNGs mit Transparenz: WebP-Zwilling --------------------------
# angel-side / demon-side liegen als 1024er-PNG mit Alpha bei je ~1,8 MB.
for f in angel-side demon-side; do
  test -f "$IMG/$f.png" || continue
  alt=$(stat -c%s "$IMG/$f.png")
  magick "${LIMITS[@]}" "$IMG/$f.png" -strip -quality 80 -define webp:method=6 "$IMG/$f.webp"
  neu=$(stat -c%s "$IMG/$f.webp")
  printf '  %-32s %8s KB -> %6s KB (webp)\n' "$f.png" $((alt/1024)) $((neu/1024))
done

nachher=$(du -sb "$IMG" | cut -f1)
echo
echo "public/images gesamt: $((vorher/1024/1024)) MB -> $((nachher/1024/1024)) MB"
