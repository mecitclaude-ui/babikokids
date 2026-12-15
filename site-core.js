// Panelde kaydedilen bilgileri siteye uygular.
(() => {
 const langs = ['tr','en','ru','ar']
 const clean = value => typeof value === 'string' ? value.replace(/[<>`]/g,'').replace(/"/g,'”')
   : Array.isArray(value) ? value.map(clean)
   : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k,v]) => [k, /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v) ? v : clean(v)])) : value
 const data = globalThis.babikoData = clean(globalThis.babikoData)
 globalThis.localText = (text, lang) => text[lang] || text.en || text.tr || ''
 for (const lang of langs) {
   journalText[lang] = journalText[lang].map(row => row.split('|'))
   for (const [key, value] of Object.entries(data.texts[lang] || {})) {
     const [group, row, column] = key.split('.')
     const target = {words, languages, journal: journalText}[group]?.[lang]
     if (!value || !target || target[row] === undefined) continue
     if (column === undefined) target[row] = value
     else if (Array.isArray(target[row])) target[row][column] = value
   }
 }
 const {showcase, contact} = data
 const images = {store: showcase.store}
 showcase.album.forEach((image, i) => images['album' + i] = image)
 showcase.notes.forEach((note, i) => images['note' + i] = note.image)
 const fill = (selector, action) => document.querySelectorAll(selector).forEach(action)
 fill('[data-image]', img => { if (img.getAttribute('src') !== images[img.dataset.image]) img.src = images[img.dataset.image] })
 const line = `${contact.postcode} ${contact.district}, ${contact.city}, Türkiye`.trim()
 fill('[data-address]', el => el.replaceChildren(contact.street, document.createElement('br'), line))
 fill('[data-postcard]', el => el.textContent = [contact.district, contact.postcode].filter(Boolean).join('  ·  '))
 fill('[data-district]', el => el.textContent = [contact.district, contact.city].filter(Boolean).join('  /  ').toLocaleUpperCase('tr'))
 const number = contact.street.match(/no\s*[:.]?\s*(\d+\w*)/i)
 fill('[data-no]', el => el.dataset.no = number ? 'Nº ' + number[1] : '')
 fill('a.map', el => el.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(contact.street + ', ' + line))
})()
