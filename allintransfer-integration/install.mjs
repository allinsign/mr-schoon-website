import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const own=path.dirname(fileURLToPath(import.meta.url)),site=path.resolve('site');
if(!fs.existsSync(path.join(site,'offerte/index.html'))||!fs.existsSync(path.join(site,'photo-link.mjs')))throw Error('Mr. Schoon offertebron ontbreekt; publicatie gestopt.');
const form=fs.readFileSync(path.join(site,'offerte/index.html'),'utf8');
for(const id of ['request-form','photo-link-value','photo-link-open','photo-link-dialog'])if(!form.includes('id="'+id+'"'))throw Error('Offerteformulier gewijzigd; controleer koppeling voor publicatie.');
fs.copyFileSync(path.join(own,'photo-link.mjs'),path.join(site,'photo-link.mjs'));
const privacy=path.join(site,'privacy/index.html');
if(fs.existsSync(privacy)){
 let html=fs.readFileSync(privacy,'utf8');
 if(!html.includes('id="allintransfer-photos"')){const note='<section class="container section" id="allintransfer-photos"><h2>Foto’s bij uw offerte</h2><p>Als u foto’s toevoegt, verwerkt AllinTransfer uw e-mailadres voor een bevestigingscode. Uw foto’s worden versleuteld opgeslagen en zijn via een downloadlink 7 dagen beschikbaar. Die link wordt aan uw offerteformulier toegevoegd en gaat pas met de aanvraag mee wanneer u deze zelf verstuurt. Wie de link heeft, kan de bestanden downloaden. Voeg daarom alleen foto’s toe die nodig zijn voor uw aanvraag, zonder onnodige persoonsgegevens.</p><p><a href="https://allintransfer.com/transfer/privacy/" target="_blank" rel="noopener noreferrer">Meer over de verwerking door AllinTransfer</a></p></section>';html=html.replace('</main>',note+'</main>');fs.writeFileSync(privacy,html);}
}
console.log('AllinTransfer-offertewidget geïnstalleerd; bestaande verzendroute behouden.');
