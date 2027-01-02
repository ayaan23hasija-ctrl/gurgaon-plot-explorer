# Google address search: plan only, nothing built (2 Jan 2027)

Today: when a house is not on our map, or several could match, the message has an ordinary link, "Look for it on Google Maps". It opens Google Maps in a new tab. No key, no cost, nothing copied.

Once the Google background is on (google-map.js, waiting for Vivaan's key):

1. Our plots first. `HF.run` in house-find.js searches our own houses. If it opens one, Google is not asked.
2. Google second. Only when our search finds nothing, and only while the Google background is showing, send the typed address plus "Gurugram" to Google's Places or Geocoding service. Limit it to the Gurgaon area.
3. The result is shown on the Google background only. Google's terms do not allow its results on a non-Google map, so the pin and message are removed if the person switches background.
4. The pin is clearly Google's: a different colour from our yellow outline, with the text "Found by Google, not in our house list".
5. Nothing is kept. No Google position, address or number goes into our files, houses.json or the browser's storage. A Google pin never numbers one of our plots.
6. Cost control: ask only on Enter, never while typing; a daily limit on the key; the key restricted to this website.

Check Google's current terms and prices before building.
