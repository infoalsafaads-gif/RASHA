# AL SAFA — RASHA website

Arabic-first, responsive advertising and media website for AL SAFA, hosted from the root of `main` at [infoalsafaads-gif.github.io/RASHA](https://infoalsafaads-gif.github.io/RASHA/).

## Source and adaptation

This site was adapted directly from the user's [Jamal Ghanem project in RAMI](https://github.com/infoalsafaads-gif/RAMI/tree/aa10f53e9b03034e3d3bdd3db1ab7ae778f4c58c), rather than recreated as a new design. The source's page layout, Cairo typography, navy/gold palette, hero slideshow and transitions, welcome animation, animated mark, sticky navigation, responsive breakpoints, language controls, light/dark theme and real assistant transport are preserved.

The main section sequence remains: hero → quick service links → about → four service categories → process band → service request → creative fields → reasons to choose AL SAFA → contact → footer. The original project gallery is removed and its position contains the service request. The original dedicated product-detail page supplies the layout for `services.html`, which explains the advertising services. There is no portfolio page or client-work gallery.

## Run locally

No build step, package installation, secret, or backend is needed to serve the website:

```sh
python -m http.server 8000
```

Open `http://localhost:8000/`. The public assistant accepts the configured production origin; a local preview may display its clearly labeled basic-information fallback.

## Service requests

The phone and WhatsApp destination is **+962 7 8097 0696**, retained from the user's instruction for the RASHA repository. Eleven service choices cover design, ads/posts, posters, promotional video, editing, photography, commercial/product photography, social media management, digital marketing, advertising content and social media design.

`request.js` validates required fields, international contact numbers, optional email and date, then prepares a structured WhatsApp message with every supplied field. Arabic and Persian digits are normalized. WhatsApp opens for the visitor to review and press Send; opening WhatsApp is never reported as a sent message. A copy option and persistent link are available. Input values remain when changing language, and no personal form data is stored in browser storage or sent to a separate form backend.

The page supports Arabic/RTL, English and Chinese. `content.js` contains the main translations, while `request.js` contains form translations. Cross-page links such as `./?service=promo-video#request` preselect the appropriate service.

## Real assistant

`agent-chat.js` retains the original ElevenLabs WebSocket transport, including actual text-only sessions, conversation context, language switching and connection timeout handling. `agent-config.js` exposes only the public identifier of the separate **AL SAFA | RASHA website assistant**. No API key belongs in browser files. The agent is restricted to the production host `infoalsafaads-gif.github.io` and uses this repository's contact and request URLs.

The assistant explains services, recommends suitable combinations, answers questions using verified business information and directs visitors to the request form/WhatsApp. It does not invent prices, availability, premises, completed client work or bookings. If the AI service is unavailable, the interface explicitly labels responses drawn from the website's basic information. Provider availability and account capacity determine live-agent availability.

The existing Jamal Ghanem and other AL SAFA agents were not changed.

## Images

All photographs are local, optimized WebP assets showing equipment and empty creative workspaces. They are illustrative stock images, not company premises or completed work. See [ASSET-SOURCES.md](ASSET-SOURCES.md) for the verified Pexels source pages and license. Images with portraits in monitor thumbnails were excluded.

## Publishing

GitHub Pages serves the repository root on `main`. `.nojekyll` keeps the static files unchanged. All local links/assets work below `/RASHA/`. No custom-domain `CNAME` is copied from RAMI or the separate AL SAFA site.
