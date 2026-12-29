# Mr. Schoon — website

Website van Mr. Schoon met 35 pagina’s, 12 werkgebiedpagina’s, 48 foto’s en aanvraagroutes voor offertes en afspraken.

## Deployen op Render

De websitebron staat in `website.tar.gz`. Render pakt deze uit en bouwt zonder externe afhankelijkheden.

- Type: **Static Site**
- Build command: `tar -xzf website.tar.gz && npm run build`
- Publish directory: `dist`
- Branch: `main`

`render.yaml` bevat dezelfde instellingen en de doorverwijzingen voor oude dienstadressen.

Canonieke pagina-adressen, sitemap en gestructureerde gegevens gebruiken automatisch het toegewezen Render-adres.

Bij de definitieve domeinkoppeling: stel `SITE_URL` in op het gekozen hoofdadres, bijvoorbeeld `https://mrschoon.nl`, en publiceer opnieuw. Behoud de e-mailrecords bij de DNS-wijziging.

## Website bijwerken

Pak `website.tar.gz` uit, wijzig de bestanden onder `site/` en controleer met `npm run build`. Vervang vervolgens het archief in deze repository. Publicatie op Render kan automatisch plaatsvinden na een wijziging in `main`.

Het formulier opent een bericht in WhatsApp of een e-mailconcept. De bezoeker verstuurt dat zelf. Mr. Schoon bevestigt afspraken persoonlijk.

