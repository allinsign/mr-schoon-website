# AllinTransfer websitewidget — eerste aansluiting Mr. Schoon

Status: gebouwd en geautomatiseerd getest, nog NIET live geactiveerd.

## Voor de klant

Foto’s toevoegen opent een venster op de offertepagina. Maximaal 6 foto’s, 20 MB
per foto en samen 100 MB (JPG, PNG, WebP, HEIC/HEIF). De klant bevestigt zijn
e-mailadres met een code. Na bewezen succesvolle upload komt de downloadlink
automatisch in het bestaande veld `fotolink`. De klant verstuurt de offerte zelf.
De foto’s blijven 7 dagen beschikbaar. Bestaande gratis account- en opslaglimieten
gelden ook voor deze uploads. Een accountwachtwoord is niet nodig.

## Techniek en afbakening

De herbruikbare SDK bestaat uit `static/allintransfer-widget.js` en de bijbehorende
CSS. Aanroepen met `AllinTransferWidget.attach({site, trigger, field, onComplete})`.
`site` is een openbare aansluitcode, geen geheime sleutel. Een nieuwe website
vereist eerst een serverregistratie met exacte HTTPS-origins. Er is nog geen
zelfbedieningsscherm voor nieuwe websiteaansluitingen en geen aparte WordPress-plugin.

Alleen het nieuwe widgetvenster kan op de ingeschreven websites laden. Gewone
AllinTransfer-pagina’s en Mijn Allinsign blijven beschermd tegen embedding.
De widget werkt zonder third-party cookies. De uploadsessie geeft uitsluitend
toegang tot eigen nieuwe uploads, niet tot een accountoverzicht of de werkomgeving.
Afzenders bevestigen hun eigen e-mailadres. Bestanden gebruiken de bestaande
versleutelde opslag; dit is geen end-to-end-versleuteling en geen malwarescan.

De browser accepteert alleen resultaten van het eigen iframe, de juiste
AllinTransfer-origin en de juiste unieke kanaalcode. Het formulier verstuurt nooit
automatisch. Bij een lopende upload wordt verzenden tegengehouden tot afronding.

## Mr. Schoon installeren

Publiceer eerst de AllinTransfer-serverwijzigingen. Voeg daarna de map
`allintransfer-integration/` met `install.mjs` en `photo-link.mjs` toe aan de
Mr. Schoon repository. Gebruik voor Render:

    tar -xzf website.tar.gz && node allintransfer-integration/install.mjs && npm run build

Het bestaande bronarchief blijft intact. De installatie kopieert uitsluitend de
nieuwe adapter over `site/photo-link.mjs` en voegt een uitleg toe aan de bestaande
privacypagina. Formspree, ontvanger, WhatsApp-route en overige websitepagina’s
worden niet vervangen. De handmatige linkmodal blijft beschikbaar bij een fout
bij het laden van de SDK. Na publicatie beide verzendroutes met een eigen test
controleren; geen echte offerte automatisch indienen.

## Controles

40 Django-tests geslaagd: nieuwe widgettests + bestaande AllinTransfer/accounttests.
Daaronder cookie-onafhankelijke verificatie, versleutelde foto-upload, geldige link,
afscherming van andere uploads, bestandstype/limieten, geweigerde origins, verlopen
sessies en behoud van de normale anti-framebescherming. JavaScript-syntax gecontroleerd.
Live doorloop met e-mail en foto’s volgt na publicatiegoedkeuring.

Android: uitsluitend nieuwe openbare webfunctionaliteit. Geen native rechten,
camera-aanroepen, navigatie of APK gewijzigd; geen test op fysiek toestel geclaimd.
