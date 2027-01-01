#!/usr/bin/env bash
# Restore curated licensed stock photographs from verified source URLs.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
dest="$root/public/media/curated"
refresh=false
for option in "$@"; do
  case "$option" in
    --refresh) refresh=true ;;
    *) echo "Usage: $0 [--refresh]" >&2; exit 2 ;;
  esac
done

for executable in curl identify convert; do
  command -v "$executable" >/dev/null || { echo "Required: $executable" >&2; exit 1; }
done
workspace="$(mktemp -d)"
trap 'rm -rf "$workspace"' EXIT
failures=0

fetch_photo() {
  local name="$1" url="$2" asset="$dest/$1.webp"
  if [[ -s "$asset" ]] && ! "$refresh"; then
    echo "Keep: $name"
    return
  fi
  mkdir -p "$(dirname "$asset")"
  # Never replace a working image with a HTML error, partial download or invalid media.
  if curl -fL --connect-timeout 20 --max-time 120 --retry 2 -sS "$url" -o "$workspace/source-image" &&
     identify "$workspace/source-image" >/dev/null 2>&1 &&
     convert "$workspace/source-image" -auto-orient -resize '1600x1600>' -strip -quality 87 "$workspace/converted.webp" &&
     identify "$workspace/converted.webp" >/dev/null 2>&1; then
    mv "$workspace/converted.webp" "$asset"
    echo "Installed: $name"
  else
    echo "Failed: $name (source: $url)" >&2
    failures=$((failures + 1))
  fi
}

fetch_photo 'merch/cap' 'https://images.pexels.com/photos/38655380/pexels-photo-38655380.jpeg?cs=srgb&dl=pexels-cicosvk-38655380.jpg&fm=jpg'
fetch_photo 'merch/gloves' 'https://images.pexels.com/photos/12993737/pexels-photo-12993737.jpeg?cs=srgb&dl=pexels-luisbecerrafotografo-12993737.jpg&fm=jpg'
fetch_photo 'merch/duffel' 'https://images.pexels.com/photos/5120082/pexels-photo-5120082.jpeg?cs=srgb&dl=pexels-introspectivedsgn-5120082.jpg&fm=jpg'
fetch_photo 'merch/shell' 'https://images.pexels.com/photos/16341730/pexels-photo-16341730.jpeg?cs=srgb&dl=pexels-bjbaba-16341730.jpg&fm=jpg'
fetch_photo 'merch/bottle' 'https://images.pexels.com/photos/4000090/pexels-photo-4000090.jpeg?cs=srgb&dl=pexels-jibarofoto-4000090.jpg&fm=jpg'
fetch_photo 'merch/sweatshirt' 'https://images.pexels.com/photos/9594147/pexels-photo-9594147.jpeg?cs=srgb&dl=pexels-ron-lach-9594147.jpg&fm=jpg'
fetch_photo 'track/pitlane' 'https://images.pexels.com/photos/9620932/pexels-photo-9620932.png?cs=srgb&dl=pexels-matsheard-9620932.jpg&fm=jpg'
fetch_photo 'track/crew' 'https://images.pexels.com/photos/15397789/pexels-photo-15397789.jpeg?cs=srgb&dl=pexels-ogproductionz-15397789.jpg&fm=jpg'
fetch_photo 'material/technical-fabric' 'https://images.pexels.com/photos/31853351/pexels-photo-31853351.jpeg?cs=srgb&dl=pexels-bertellifotografia-31853351.jpg&fm=jpg'
fetch_photo 'track/driver-gloves' 'https://images.pexels.com/photos/5965197/pexels-photo-5965197.jpeg?cs=srgb&dl=pexels-shvetsa-5965197.jpg&fm=jpg'
fetch_photo 'engineering/machining' 'https://images.pexels.com/photos/10406128/pexels-photo-10406128.jpeg?cs=srgb&dl=pexels-daniel-smyth-83914874-10406128.jpg&fm=jpg'
fetch_photo 'track/driver' 'https://images.pexels.com/photos/12078549/pexels-photo-12078549.jpeg?cs=srgb&dl=pexels-d-pham-121963196-12078549.jpg&fm=jpg'
fetch_photo 'track/race-corner' 'https://images.pexels.com/photos/10373682/pexels-photo-10373682.jpeg?cs=srgb&dl=pexels-telmo-antunes-141443644-10373682.jpg&fm=jpg'
fetch_photo 'track/race-speed' 'https://images.pexels.com/photos/9620939/pexels-photo-9620939.png?cs=srgb&dl=pexels-matsheard-9620939.jpg&fm=jpg'
fetch_photo 'engineering/workshop' 'https://images.pexels.com/photos/16743661/pexels-photo-16743661.jpeg?cs=srgb&dl=pexels-lasanhasculture-16743661.jpg&fm=jpg'
fetch_photo 'engineering/components' 'https://images.pexels.com/photos/28752153/pexels-photo-28752153.jpeg?cs=srgb&dl=pexels-connor-lucock-259838-28752153.jpg&fm=jpg'
fetch_photo 'architecture/atelier' 'https://images.pexels.com/photos/11725215/pexels-photo-11725215.jpeg?cs=srgb&dl=pexels-zechen-li-187261660-11725215.jpg&fm=jpg'
fetch_photo 'track/crew-service' 'https://images.pexels.com/photos/16743656/pexels-photo-16743656.jpeg?cs=srgb&dl=pexels-lasanhasculture-16743656.jpg&fm=jpg'

fetch_photo 'track/gt-profile' 'https://unsplash.com/photos/gXD2olA0O_c/download?force=true&w=1600'
fetch_photo 'track/headlights' 'https://images.pexels.com/photos/20507027/pexels-photo-20507027.jpeg?auto=compress&cs=tinysrgb&w=1600'
fetch_photo 'track/night-race' 'https://images.pexels.com/photos/33169328/pexels-photo-33169328.jpeg?auto=compress&cs=tinysrgb&w=1600'

if (( failures > 0 )); then
  echo "$failures media download(s) failed; no existing good media was deleted." >&2
  exit 1
fi
