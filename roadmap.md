# VANTA remaining work

- [ ] Assign an administrator — waiting for the owner to choose an email. No account receives access automatically.

- [ ] Allow the GitHub Pages address for sign-in emails — waiting for the owner's GitHub user and repository name.

# Verified this turn

- [x] GitHub Pages build (static files under /vanta/, emulated Pages server): navigation, search, empty state, filters, deep-link refresh on every page, scroll film forward/back on Home and Performance, wrong-password error, contact form saved — at 949x595 and 390x844.
- [x] Signed-in checks on the Lovable build with a temporary test member: profile, favourite, comparison, pre-filled viewing request, account list, non-admin refused, admin sees and confirms a request, sign-out. Test data removed.
- [x] Clear message when the film cannot play; page stays readable.

- [x] Owner confirmed: scroll video stays on all five public pages (not only Performance).

- [x] Full-page video progresses from 0% at the beginning to 100% at the footer on all five public pages; forward/reverse checked on desktop and mobile.
- [x] Headlines scroll with the page instead of staying frozen; readable opening, middle and closing text checked visually.
- [x] Blue, red and yellow text accents checked visually on desktop and mobile.
- [x] All seven videos scrub forward/backward without activation buttons across Home, About, Collection, Performance and Contact; checked at 1280×1800, 951×574 with reduced-motion, and 390×844.
- [x] All seven videos regenerated as 15-second single-shot clips (owner approved ~29 credits) and optimized for reversible scrubbing; three photos integrated.
- [x] Main first screen uses actual video scroll; forward and reverse checked in the browser.
- [x] Performance circuit uses racing footage exclusively; forward and reverse checked.
- [x] Persistent navigation, visible VANTA name, premium typography, desktop and mobile visual checks.
- [x] Home, About, Collection, Performance and Contact pages.
- [x] Search, category filters, favorites, comparison, concept finish preview and saved viewing requests.
- [x] Google and Lovable providers configured; profile and request flow checked as a temporary test member.
- [x] Saved profile name and phone pre-fill requests; non-admin denied access.
- [x] Contact submission stored and owner notification sent.

# Verification limits

- Signed-in flows were not run on the static build itself (the sandbox sign-in works only on the Lovable build); both builds share the same data code.
- Sign-up confirmation and password-reset emails were not opened; the real github.io address is not known yet.
- The GitHub Actions workflow has not run on GitHub.

- Google/Lovable external consent screens not completed in the browser.
- Administrator request controls await an assigned administrator account for live checking.
- Vehicles, specifications and finishes are concept examples, not verified inventory. Real inventory and vehicle photos are needed for a sales launch.
