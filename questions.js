const FIGS = {
  8: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 545 250" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b2a4a"></path></marker></defs><line x1="16" y1="215" x2="16" y2="18" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m2)"></line><text x="24" y="30" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">E</text><rect x="50" y="30" width="120" height="50" rx="4" fill="#fff" stroke="#1b2a4a" stroke-width="1.4"></rect><rect x="50" y="150" width="120" height="50" rx="4" fill="#1e5fd0" stroke="#1b2a4a" stroke-width="1.4"></rect><rect x="215" y="30" width="120" height="65" rx="4" fill="#fff" stroke="#1b2a4a" stroke-width="1.4"></rect><rect x="215" y="110" width="120" height="50" rx="4" fill="#1e5fd0" stroke="#1b2a4a" stroke-width="1.4"></rect><rect x="380" y="25" width="120" height="30" rx="4" fill="#fff" stroke="#1b2a4a" stroke-width="1.4"></rect><rect x="380" y="70" width="120" height="90" rx="4" fill="#fff" stroke="#1b2a4a" stroke-width="1.4"></rect><path d="M380 115H500V156Q500 160 496 160H384Q380 160 380 156Z" fill="#1e5fd0" stroke="#1b2a4a" stroke-width="1.4"></path><line x1="380" y1="115" x2="500" y2="115" stroke="#1b2a4a" stroke-dasharray="5 4" stroke-width="1.4"></line><text x="506" y="120" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">E</text><text x="516" y="124" font-size="10" fill="#1b2a4a">F</text><text x="110" y="240" fill="#1b2a4a" text-anchor="middle" font-weight="700">(a)</text><text x="275" y="240" fill="#1b2a4a" text-anchor="middle" font-weight="700">(b)</text><text x="440" y="240" fill="#1b2a4a" text-anchor="middle" font-weight="700">(c)</text><rect x="380" y="175" width="14" height="14" fill="#1e5fd0"></rect><text x="400" y="187" fill="#1b2a4a" font-size="12">terisi</text><rect x="440" y="175" width="14" height="14" fill="#fff" stroke="#1b2a4a"></rect><text x="460" y="187" fill="#1b2a4a" font-size="12">kosong</text></svg><figcaption>Gambar soal nomor 8</figcaption></figure>`,
  10: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 200" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b2a4a"></path></marker></defs><line x1="30" y1="150" x2="148" y2="150" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m3)"></line><line x1="30" y1="150" x2="30" y2="30" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m3)"></line><path d="M30 100L135 100" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linejoin="round"></path><text x="140" y="168" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">E</text><text x="36" y="36" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">g(E)</text><text x="85" y="190" fill="#1b2a4a" text-anchor="middle" font-weight="700">(1)</text><line x1="165" y1="150" x2="283" y2="150" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m3)"></line><line x1="165" y1="150" x2="165" y2="30" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m3)"></line><path d="M165 150L166.3 138.8L167.6 134.2L168.9 130.6L170.3 127.6L171.6 125L172.9 122.6L174.2 120.4L175.5 118.4L176.8 116.5L178.1 114.6L179.4 112.9L180.8 111.3L182.1 109.7L183.4 108.2L184.7 106.7L186 105.3L187.3 103.9L188.6 102.6L189.9 101.3L191.3 100L192.6 98.8L193.9 97.6L195.2 96.4L196.5 95.2L197.8 94.1L199.1 93L200.4 91.9L201.8 90.8L203.1 89.8L204.4 88.8L205.7 87.8L207 86.8L208.3 85.8L209.6 84.8L210.9 83.9L212.3 82.9L213.6 82L214.9 81.1L216.2 80.2L217.5 79.3L218.8 78.4L220.1 77.5L221.4 76.7L222.8 75.8L224.1 75L225.4 74.2L226.7 73.4L228 72.5L229.3 71.7L230.6 70.9L231.9 70.2L233.3 69.4L234.6 68.6L235.9 67.8L237.2 67.1L238.5 66.3L239.8 65.6L241.1 64.9L242.4 64.1L243.8 63.4L245.1 62.7L246.4 62L247.7 61.3L249 60.6L250.3 59.9L251.6 59.2L252.9 58.5L254.3 57.8L255.6 57.1L256.9 56.5L258.2 55.8L259.5 55.1L260.8 54.5L262.1 53.8L263.4 53.2L264.8 52.5L266.1 51.9L267.4 51.3L268.7 50.6L270 50" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linejoin="round"></path><text x="275" y="168" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">E</text><text x="171" y="36" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">g(E)</text><text x="220" y="190" fill="#1b2a4a" text-anchor="middle" font-weight="700">(2)</text><line x1="300" y1="150" x2="418" y2="150" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m3)"></line><line x1="300" y1="150" x2="300" y2="30" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m3)"></line><path d="M300 150L405 50" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linejoin="round"></path><text x="410" y="168" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">E</text><text x="306" y="36" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">g(E)</text><text x="355" y="190" fill="#1b2a4a" text-anchor="middle" font-weight="700">(3)</text><line x1="435" y1="150" x2="553" y2="150" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m3)"></line><line x1="435" y1="150" x2="435" y2="30" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m3)"></line><path d="M439.7 46.3L441 57.8L442.2 66.2L443.5 72.6L444.7 77.8L446 82L447.2 85.6L448.5 88.6L449.8 91.3L451 93.7L452.3 95.7L453.5 97.6L454.8 99.3L456 100.8L457.3 102.2L458.5 103.5L459.8 104.7L461 105.8L462.3 106.8L463.5 107.8L464.8 108.7L466 109.5L467.3 110.3L468.6 111.1L469.8 111.8L471.1 112.5L472.3 113.1L473.6 113.7L474.8 114.3L476.1 114.8L477.3 115.4L478.6 115.9L479.8 116.3L481.1 116.8L482.3 117.2L483.6 117.7L484.8 118.1L486.1 118.5L487.4 118.8L488.6 119.2L489.9 119.6L491.1 119.9L492.4 120.2L493.6 120.6L494.9 120.9L496.1 121.2L497.4 121.5L498.6 121.7L499.9 122L501.1 122.3L502.4 122.5L503.7 122.8L504.9 123L506.2 123.3L507.4 123.5L508.7 123.7L509.9 124L511.2 124.2L512.4 124.4L513.7 124.6L514.9 124.8L516.2 125L517.4 125.2L518.7 125.4L519.9 125.5L521.2 125.7L522.5 125.9L523.7 126.1L525 126.2L526.2 126.4L527.5 126.6L528.7 126.7L530 126.9L531.2 127L532.5 127.2L533.7 127.3L535 127.5L536.2 127.6L537.5 127.7L538.7 127.9L540 128" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linejoin="round"></path><text x="545" y="168" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">E</text><text x="441" y="36" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">g(E)</text><text x="490" y="190" fill="#1b2a4a" text-anchor="middle" font-weight="700">(4)</text></svg><figcaption>Gambar soal nomor 10</figcaption></figure>`,
  12: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b2a4a"></path></marker></defs><rect x="85" y="105" width="320" height="25" fill="#22b8e6" opacity=".18"></rect><line x1="85" y1="14" x2="85" y2="235" stroke="#1b2a4a" stroke-width="1.6" stroke-dasharray="4 4"></line><line x1="405" y1="14" x2="405" y2="235" stroke="#1b2a4a" stroke-width="1.6" stroke-dasharray="4 4"></line><line x1="55" y1="235" x2="440" y2="235" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m1)"></line><line x1="245" y1="250" x2="245" y2="12" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m1)"></line><path d="M85 130L89 130.1L93 130.5L97 131L101 131.8L105 132.9L109 134.1L113 135.5L117 137.2L121 139L125 141L129 143.1L133 145.5L137 147.9L141 150.5L145 153.1L149 155.9L153 158.7L157 161.6L161 164.6L165 167.5L169 170.4L173 173.4L177 176.3L181 179.1L185 181.9L189 184.5L193 187.1L197 189.5L201 191.9L205 194L209 196L213 197.8L217 199.5L221 200.9L225 202.1L229 203.2L233 204L237 204.5L241 204.9L245 205L249 204.9L253 204.5L257 204L261 203.2L265 202.1L269 200.9L273 199.5L277 197.8L281 196L285 194L289 191.9L293 189.5L297 187.1L301 184.5L305 181.9L309 179.1L313 176.3L317 173.4L321 170.4L325 167.5L329 164.6L333 161.6L337 158.7L341 155.9L345 153.1L349 150.5L353 147.9L357 145.5L361 143.1L365 141L369 139L373 137.2L377 135.5L381 134.1L385 132.9L389 131.8L393 131L397 130.5L401 130.1L405 130" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linejoin="round"></path><path d="M85 105L89 104.9L93 104.6L97 104.1L101 103.4L105 102.5L109 101.5L113 100.2L117 98.8L121 97.2L125 95.5L129 93.6L133 91.6L137 89.5L141 87.3L145 84.9L149 82.5L153 80.1L157 77.6L161 75L165 72.5L169 70L173 67.4L177 64.9L181 62.5L185 60.1L189 57.7L193 55.5L197 53.4L201 51.4L205 49.5L209 47.8L213 46.2L217 44.8L221 43.5L225 42.5L229 41.6L233 40.9L237 40.4L241 40.1L245 40L249 40.1L253 40.4L257 40.9L261 41.6L265 42.5L269 43.5L273 44.8L277 46.2L281 47.8L285 49.5L289 51.4L293 53.4L297 55.5L301 57.7L305 60.1L309 62.5L313 64.9L317 67.4L321 70L325 72.5L329 75L333 77.6L337 80.1L341 82.5L345 84.9L349 87.3L353 89.5L357 91.6L361 93.6L365 95.5L369 97.2L373 98.8L377 100.2L381 101.5L385 102.5L389 103.4L393 104.1L397 104.6L401 104.9L405 105" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linejoin="round"></path><text x="300" y="123" fill="#1b2a4a" font-size="12">celah energi</text><text x="432" y="256" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">k</text><text x="254" y="22" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">E</text><text x="85" y="256" fill="#1b2a4a" text-anchor="middle" font-size="13">−π/a</text><text x="405" y="256" fill="#1b2a4a" text-anchor="middle" font-size="13">π/a</text><text x="245" y="256" fill="#1b2a4a" text-anchor="middle" font-size="13">0</text><circle cx="245" cy="205" r="5" fill="#e8a317" stroke="#fff" stroke-width="1.5"></circle><circle cx="325" cy="167.5" r="5" fill="#e8a317" stroke="#fff" stroke-width="1.5"></circle><circle cx="385.8" cy="132.6" r="5" fill="#e8a317" stroke="#fff" stroke-width="1.5"></circle><text x="255" y="200" fill="#1b2a4a" font-weight="700">P</text><text x="306" y="159" fill="#1b2a4a" font-weight="700">Q</text><text x="388" y="153" fill="#1b2a4a" font-weight="700">R</text></svg><figcaption>Gambar soal nomor 12</figcaption></figure>`,
  15: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m15" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b2a4a"></path></marker></defs><rect x="85" y="105" width="320" height="25" fill="#22b8e6" opacity=".18"></rect><line x1="85" y1="14" x2="85" y2="235" stroke="#1b2a4a" stroke-width="1.6" stroke-dasharray="4 4"></line><line x1="405" y1="14" x2="405" y2="235" stroke="#1b2a4a" stroke-width="1.6" stroke-dasharray="4 4"></line><line x1="55" y1="235" x2="440" y2="235" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m15)"></line><line x1="245" y1="250" x2="245" y2="12" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m15)"></line><path d="M85 130L89 130.1L93 130.5L97 131L101 131.8L105 132.9L109 134.1L113 135.5L117 137.2L121 139L125 141L129 143.1L133 145.5L137 147.9L141 150.5L145 153.1L149 155.9L153 158.7L157 161.6L161 164.6L165 167.5L169 170.4L173 173.4L177 176.3L181 179.1L185 181.9L189 184.5L193 187.1L197 189.5L201 191.9L205 194L209 196L213 197.8L217 199.5L221 200.9L225 202.1L229 203.2L233 204L237 204.5L241 204.9L245 205L249 204.9L253 204.5L257 204L261 203.2L265 202.1L269 200.9L273 199.5L277 197.8L281 196L285 194L289 191.9L293 189.5L297 187.1L301 184.5L305 181.9L309 179.1L313 176.3L317 173.4L321 170.4L325 167.5L329 164.6L333 161.6L337 158.7L341 155.9L345 153.1L349 150.5L353 147.9L357 145.5L361 143.1L365 141L369 139L373 137.2L377 135.5L381 134.1L385 132.9L389 131.8L393 131L397 130.5L401 130.1L405 130" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linejoin="round"></path><path d="M85 105L89 104.9L93 104.6L97 104.1L101 103.4L105 102.5L109 101.5L113 100.2L117 98.8L121 97.2L125 95.5L129 93.6L133 91.6L137 89.5L141 87.3L145 84.9L149 82.5L153 80.1L157 77.6L161 75L165 72.5L169 70L173 67.4L177 64.9L181 62.5L185 60.1L189 57.7L193 55.5L197 53.4L201 51.4L205 49.5L209 47.8L213 46.2L217 44.8L221 43.5L225 42.5L229 41.6L233 40.9L237 40.4L241 40.1L245 40L249 40.1L253 40.4L257 40.9L261 41.6L265 42.5L269 43.5L273 44.8L277 46.2L281 47.8L285 49.5L289 51.4L293 53.4L297 55.5L301 57.7L305 60.1L309 62.5L313 64.9L317 67.4L321 70L325 72.5L329 75L333 77.6L337 80.1L341 82.5L345 84.9L349 87.3L353 89.5L357 91.6L361 93.6L365 95.5L369 97.2L373 98.8L377 100.2L381 101.5L385 102.5L389 103.4L393 104.1L397 104.6L401 104.9L405 105" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linejoin="round"></path><text x="300" y="123" fill="#1b2a4a" font-size="12">celah energi</text><text x="432" y="256" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">k</text><text x="254" y="22" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">E</text><text x="85" y="256" fill="#1b2a4a" text-anchor="middle" font-size="13">−π/a</text><text x="405" y="256" fill="#1b2a4a" text-anchor="middle" font-size="13">π/a</text><text x="245" y="256" fill="#1b2a4a" text-anchor="middle" font-size="13">0</text><circle cx="245" cy="205" r="5" fill="#e8a317" stroke="#fff" stroke-width="1.5"></circle><circle cx="325" cy="167.5" r="5" fill="#e8a317" stroke="#fff" stroke-width="1.5"></circle><circle cx="385.8" cy="132.6" r="5" fill="#e8a317" stroke="#fff" stroke-width="1.5"></circle><text x="255" y="200" fill="#1b2a4a" font-weight="700">P</text><text x="306" y="159" fill="#1b2a4a" font-weight="700">Q</text><text x="388" y="153" fill="#1b2a4a" font-weight="700">R</text></svg><figcaption>Gambar soal nomor 15</figcaption></figure>`,
  22: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b2a4a"></path></marker></defs><rect x="60" y="20" width="300" height="60" fill="#dbe8ff" stroke="#1b2a4a" stroke-width="1.4"></rect><rect x="60" y="165" width="300" height="60" fill="#1e5fd0" stroke="#1b2a4a" stroke-width="1.4"></rect><text x="210" y="55" fill="#1b2a4a" text-anchor="middle">pita konduksi</text><text x="210" y="200" fill="#fff" text-anchor="middle">pita valensi</text><line x1="85" y1="100" x2="113" y2="100" stroke="#e8a317" stroke-width="3"></line><line x1="135" y1="100" x2="163" y2="100" stroke="#e8a317" stroke-width="3"></line><line x1="185" y1="100" x2="213" y2="100" stroke="#e8a317" stroke-width="3"></line><line x1="235" y1="100" x2="263" y2="100" stroke="#e8a317" stroke-width="3"></line><line x1="285" y1="100" x2="313" y2="100" stroke="#e8a317" stroke-width="3"></line><line x1="335" y1="100" x2="363" y2="100" stroke="#e8a317" stroke-width="3"></line><text x="368" y="85" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">E<tspan font-size="12" dy="4">c</tspan></text><text x="368" y="170" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">E<tspan font-size="12" dy="4">v</tspan></text><text x="368" y="105" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">E<tspan font-size="12" dy="4">x</tspan></text><line x1="30" y1="225" x2="30" y2="14" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m5)"></line><text x="36" y="26" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">E</text></svg><figcaption>Gambar soal nomor 22</figcaption></figure>`,
  24: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 265" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b2a4a"></path></marker></defs><line x1="60" y1="225" x2="450" y2="225" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m4)"></line><line x1="60" y1="225" x2="60" y2="14" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m4)"></line><line x1="170" y1="30" x2="170" y2="225" stroke="#1b2a4a" stroke-width="1.6" stroke-dasharray="4 4"></line><line x1="300" y1="30" x2="300" y2="225" stroke="#1b2a4a" stroke-width="1.6" stroke-dasharray="4 4"></line><path d="M80 40 L160 102 Q172 111 185 111 L285 114 Q298 114 308 122 L425 200" fill="none" stroke="#1e5fd0" stroke-width="2.6"></path><text x="415" y="215" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">1/T</text><text x="68" y="24" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">ln n</text><text x="115" y="180" fill="#1b2a4a" text-anchor="middle" font-weight="700" font-size="16">I</text><text x="235" y="180" fill="#1b2a4a" text-anchor="middle" font-weight="700" font-size="16">II</text><text x="360" y="120" fill="#1b2a4a" text-anchor="middle" font-weight="700" font-size="16">III</text><text x="62" y="248" fill="#1b2a4a" font-size="12">← T tinggi</text><text x="450" y="248" fill="#1b2a4a" text-anchor="end" font-size="12">T rendah →</text></svg><figcaption>Gambar soal nomor 24</figcaption></figure>`,
  30: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b2a4a"></path></marker></defs><line x1="60" y1="225" x2="455" y2="225" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m6)"></line><line x1="60" y1="225" x2="60" y2="14" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m6)"></line><path d="M60 224L180 224L184.2 204.6L188.3 196.6L192.5 190.5L196.7 185.3L200.8 180.7L205 176.6L209.2 172.8L213.3 169.2L217.5 165.9L221.7 162.8L225.8 159.8L230 156.9L234.2 154.2L238.3 151.5L242.5 149L246.7 146.5L250.8 144.2L255 141.8L259.2 139.6L263.3 137.4L267.5 135.3L271.7 133.2L275.8 131.1L280 129.1L284.2 127.2L288.3 125.3L292.5 123.4L296.7 121.5L300.8 119.7L305 117.9L309.2 116.2L313.3 114.5L317.5 112.8L321.7 111.1L325.8 109.4L330 107.8L334.2 106.2L338.3 104.6L342.5 103.1L346.7 101.5L350.8 100L355 98.5L359.2 97L363.3 95.5L367.5 94.1L371.7 92.7L375.8 91.2L380 89.8L384.2 88.4L388.3 87.1L392.5 85.7L396.7 84.4L400.8 83L405 81.7L409.2 80.4L413.3 79.1L417.5 77.8L421.7 76.5L425.8 75.3L430 74" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linejoin="round"></path><path d="M60 224L150 224L154.8 224L159.7 223.9L164.5 223.8L169.3 223.7L174.2 223.5L179 223.3L183.8 223L188.7 222.8L193.5 222.4L198.3 222.1L203.2 221.6L208 221.2L212.8 220.7L217.7 220.2L222.5 219.6L227.3 219L232.2 218.4L237 217.7L241.8 217L246.7 216.2L251.5 215.4L256.3 214.6L261.2 213.7L266 212.8L270.8 211.8L275.7 210.9L280.5 209.8L285.3 208.8L290.2 207.6L295 206.5L299.8 205.3L304.7 204.1L309.5 202.8L314.3 201.5L319.2 200.2L324 198.8L328.8 197.4L333.7 195.9L338.5 194.4L343.3 192.9L348.2 191.3L353 189.7L357.8 188L362.7 186.4L367.5 184.6L372.3 182.9L377.2 181L382 179.2L386.8 177.3L391.7 175.4L396.5 173.4L401.3 171.4L406.2 169.4L411 167.3L415.8 165.2L420.7 163L425.5 160.8L430.3 158.6L435.2 156.3L440 154" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linejoin="round"></path><text x="432" y="72" fill="#1b2a4a" font-weight="700">A</text><text x="442" y="152" fill="#1b2a4a" font-weight="700">B</text><text x="440" y="246" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17" text-anchor="end">ħω</text><text x="68" y="24" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">α</text></svg><figcaption>Gambar soal nomor 30</figcaption></figure>`,
  37: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 265" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m8" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b2a4a"></path></marker></defs><line x1="60" y1="215" x2="480" y2="215" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m8)"></line><line x1="60" y1="215" x2="60" y2="14" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m8)"></line><path d="M62 50 L140 50 C160 50 165 110 190 110 L285 110 C298 110 300 88 307 88 C312 88 313 172 321 168 C326 165 329 160 338 160 L395 160 C408 160 410 146 416 146 C421 146 422 204 430 199 C436 195 440 194 450 194 L470 194" fill="none" stroke="#1e5fd0" stroke-width="2.6"></path><circle cx="165" cy="32" r="11" fill="#fff" stroke="#e8a317" stroke-width="2"></circle><text x="165" y="37" fill="#1b2a4a" text-anchor="middle" font-weight="700" font-size="13">1</text><circle cx="305" cy="70" r="11" fill="#fff" stroke="#e8a317" stroke-width="2"></circle><text x="305" y="75" fill="#1b2a4a" text-anchor="middle" font-weight="700" font-size="13">2</text><circle cx="416" cy="128" r="11" fill="#fff" stroke="#e8a317" stroke-width="2"></circle><text x="416" y="133" fill="#1b2a4a" text-anchor="middle" font-weight="700" font-size="13">3</text><text x="165" y="236" fill="#1b2a4a" text-anchor="middle" font-size="12">gel. mikro</text><text x="305" y="236" fill="#1b2a4a" text-anchor="middle" font-size="12">inframerah</text><text x="416" y="236" fill="#1b2a4a" text-anchor="middle" font-size="12">ultraviolet</text><text x="478" y="256" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17" text-anchor="end">log ω</text><text x="68" y="24" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">ε′</text></svg><figcaption>Gambar soal nomor 37</figcaption></figure>`,
  43: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m7" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b2a4a"></path></marker></defs><line x1="30" y1="150" x2="395" y2="150" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m7)"></line><line x1="210" y1="285" x2="210" y2="15" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m7)"></line><path d="M55 249.5L58.9 249.4L62.8 249.2L66.6 249L70.5 248.8L74.4 248.5L78.3 248.1L82.1 247.7L86 247.1L89.9 246.4L93.7 245.6L97.6 244.5L101.5 243.2L105.4 241.6L109.3 239.6L113.1 237.2L117 234.2L120.9 230.7L124.8 226.5L128.6 221.5L132.5 215.6L136.4 208.8L140.3 201.1L144.1 192.5L148 183L151.9 172.8L155.8 162.1L159.6 151.1L163.5 140L167.4 129.2L171.3 118.9L175.1 109.3L179 100.5L182.9 92.6L186.8 85.6L190.6 79.6L194.5 74.4L198.4 70.1L202.3 66.4L206.1 63.4L210 60.9L213.9 58.8L217.8 57.1L221.6 55.7L225.5 54.6L229.4 53.7L233.3 53L237.1 52.4L241 51.9L244.9 51.6L248.8 51.2L252.6 51L256.5 50.8L260.4 50.6L264.3 50.5L268.1 50.4L272 50.3L275.9 50.3L279.8 50.2L283.6 50.2L287.5 50.1L291.4 50.1L295.3 50.1L299.1 50.1L303 50.1L306.9 50L310.8 50L314.6 50L318.5 50L322.4 50L326.3 50L330.1 50L334 50L337.9 50L341.8 50L345.6 50L349.5 50L353.4 50L357.3 50L361.1 50L365 50" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linejoin="round"></path><path d="M55 250L113.1 250L117 249.9L132.5 249.9L140.3 249.8L151.9 249.6L159.6 249.4L167.4 249L175.1 248.4L182.9 247.6L190.6 246.3L198.4 244.3L206.1 241.2L210 239.1L213.9 236.6L217.8 233.6L221.6 229.9L225.5 225.6L229.4 220.4L233.3 214.4L237.1 207.4L241 199.5L244.9 190.7L248.8 181.1L252.6 170.8L256.5 160L260.4 148.9L264.3 137.9L268.1 127.2L272 117L275.9 107.5L279.8 98.9L283.6 91.2L287.5 84.4L291.4 78.5L295.3 73.5L299.1 69.3L303 65.8L306.9 62.8L310.8 60.4L314.6 58.4L318.5 56.8L322.4 55.5L326.3 54.4L330.1 53.6L334 52.9L337.9 52.3L341.8 51.9L345.6 51.5L349.5 51.2L353.4 51L357.3 50.8L361.1 50.6L365 50.5" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linejoin="round"></path><circle cx="360" cy="50" r="5" fill="#e8a317" stroke="#fff" stroke-width="1.5"></circle><circle cx="210" cy="60.9" r="5" fill="#e8a317" stroke="#fff" stroke-width="1.5"></circle><circle cx="160" cy="150" r="5" fill="#e8a317" stroke="#fff" stroke-width="1.5"></circle><text x="366" y="40" fill="#1b2a4a" font-weight="700">a</text><text x="198" y="54.9" fill="#1b2a4a" font-weight="700" text-anchor="end">b</text><text x="152" y="170" fill="#1b2a4a" font-weight="700" text-anchor="end">c</text><text x="390" y="170" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17" text-anchor="end">E</text><text x="220" y="28" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">P</text></svg><figcaption>Gambar soal nomor 43</figcaption></figure>`,
  44: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 265" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m9" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b2a4a"></path></marker></defs><line x1="60" y1="225" x2="425" y2="225" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m9)"></line><line x1="60" y1="225" x2="60" y2="14" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m9)"></line><line x1="200" y1="40" x2="200" y2="225" stroke="#1b2a4a" stroke-width="1.6" stroke-dasharray="4 4"></line><path d="M70 190L89.2 189.5L102 187.7L111.6 184.9L121.2 180.4L130.8 173.9L140.4 165L150 153.4L159.6 138.6L169.2 120.2L178.8 97.9L188.4 71.3L198 40L200 37L201 47.9L204.5 70.8L208 88.4L211.4 102.3L214.9 113.6L218.4 122.9L221.9 130.8L225.4 137.5L228.9 143.3L232.3 148.3L235.8 152.8L242.8 160.2L249.8 166.2L256.7 171.1L267.2 177.1L277.6 181.8L288.1 185.6L302 189.7L315.9 193L333.4 196.2L354.3 199.3L378.6 202L410 204.7" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linejoin="round"></path><text x="200" y="246" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17" text-anchor="middle">T<tspan font-size="12" dy="4">C</tspan></text><text x="420" y="246" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17" text-anchor="end">T</text><text x="68" y="24" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">ε<tspan font-size="12" dy="4">r</tspan></text><text x="300" y="90" fill="#1b2a4a" font-size="12" text-anchor="middle">feroelektrik ←  → paraelektrik</text></svg><figcaption>Gambar soal nomor 44</figcaption></figure>`,
  48: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 570 172" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m11b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1e5fd0"></path></marker></defs><g><rect x="20" y="18" width="122" height="122" rx="10" fill="#f6f9ff" stroke="#dbe8ff"></rect><line x1="42" y1="70" x2="42" y2="30" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="68" y1="70" x2="68" y2="30" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="94" y1="70" x2="94" y2="30" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="120" y1="70" x2="120" y2="30" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="42" y1="128" x2="42" y2="88" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="68" y1="128" x2="68" y2="88" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="94" y1="128" x2="94" y2="88" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="120" y1="128" x2="120" y2="88" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><text x="81" y="162" fill="#1b2a4a" text-anchor="middle" font-weight="700">(1)</text></g><g><rect x="156" y="18" width="122" height="122" rx="10" fill="#f6f9ff" stroke="#dbe8ff"></rect><line x1="178" y1="70" x2="178" y2="30" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="204" y1="30" x2="204" y2="70" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="230" y1="70" x2="230" y2="30" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="256" y1="30" x2="256" y2="70" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="178" y1="88" x2="178" y2="128" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="204" y1="128" x2="204" y2="88" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="230" y1="88" x2="230" y2="128" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="256" y1="128" x2="256" y2="88" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><text x="217" y="162" fill="#1b2a4a" text-anchor="middle" font-weight="700">(2)</text></g><g><rect x="292" y="18" width="122" height="122" rx="10" fill="#f6f9ff" stroke="#dbe8ff"></rect><line x1="314" y1="74" x2="314" y2="28" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="340" y1="38" x2="340" y2="62" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="366" y1="74" x2="366" y2="28" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="392" y1="38" x2="392" y2="62" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="314" y1="132" x2="314" y2="86" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="340" y1="96" x2="340" y2="120" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="366" y1="132" x2="366" y2="86" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="392" y1="96" x2="392" y2="120" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><text x="353" y="162" fill="#1b2a4a" text-anchor="middle" font-weight="700">(3)</text></g><g><rect x="428" y="18" width="122" height="122" rx="10" fill="#f6f9ff" stroke="#dbe8ff"></rect><line x1="444" y1="62" x2="462" y2="36" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="472" y1="42" x2="496" y2="58" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="518" y1="65" x2="506" y2="35" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="538" y1="44" x2="526" y2="66" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="458" y1="115" x2="440" y2="96" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="475" y1="95" x2="486" y2="124" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="502" y1="116" x2="526" y2="98" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><line x1="536" y1="126" x2="538" y2="96" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m11b)"></line><text x="489" y="162" fill="#1b2a4a" text-anchor="middle" font-weight="700">(4)</text></g></svg><figcaption>Gambar soal nomor 48</figcaption></figure>`,
  49: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 270" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m49" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b2a4a"></path></marker></defs><line x1="45" y1="220" x2="430" y2="220" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m49)"></line><line x1="160" y1="242" x2="160" y2="20" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m49)"></line><line x1="160" y1="220" x2="325" y2="55" stroke="#1b2a4a" stroke-width="2"></line><line x1="230" y1="220" x2="395" y2="55" stroke="#1b2a4a" stroke-width="2"></line><line x1="95" y1="220" x2="160" y2="195" stroke="#1b2a4a" stroke-width="2" stroke-dasharray="6 5"></line><line x1="160" y1="195" x2="398" y2="103" stroke="#1b2a4a" stroke-width="2"></line><text x="95" y="242" fill="#1b2a4a" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16">−θ</text><text x="150" y="238" fill="#1b2a4a" text-anchor="end" font-size="13">0</text><text x="230" y="242" fill="#1b2a4a" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16">θ</text><text x="415" y="208" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">T</text><text x="170" y="34" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">1/χ</text><text x="312" y="48" fill="#1b2a4a" font-weight="700" font-size="14">1</text><text x="405" y="52" fill="#1b2a4a" font-weight="700" font-size="14">2</text><text x="408" y="103" fill="#1b2a4a" font-weight="700" font-size="14">3</text></svg><figcaption>Gambar soal nomor 49</figcaption></figure>`,
  53: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 275" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m53" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b2a4a"></path></marker></defs><path d="M230 220 C192 220 162 175 138 118 L230 118 Z" fill="#dbe8ff"></path><path d="M230 244 C272 244 304 192 328 118 L230 118 Z" fill="#dbe8ff"></path><path d="M230 118 L328 118 L323 132 L230 132 Z" fill="#e8a317"></path><path d="M230 220 C190 220 156 170 125 88" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linecap="round"></path><path d="M230 244 C274 244 310 185 339 88" fill="none" stroke="#1e5fd0" stroke-width="2.6" stroke-linecap="round"></path><line x1="230" y1="262" x2="230" y2="24" stroke="#1b2a4a" stroke-width="1.6" marker-end="url(#m53)"></line><line x1="65" y1="118" x2="395" y2="118" stroke="#1b2a4a" stroke-dasharray="6 4" stroke-width="1.6"></line><line x1="208" y1="220" x2="224" y2="220" stroke="#1b2a4a" stroke-width="1.4"></line><line x1="208" y1="244" x2="224" y2="244" stroke="#1b2a4a" stroke-width="1.4"></line><text x="176" y="236" fill="#1b2a4a" font-size="13">2μ<tspan font-size="10" dy="3">B</tspan><tspan dy="-3"> B</tspan></text><text x="58" y="123" fill="#1b2a4a" text-anchor="end" font-family="Times New Roman, serif" font-style="italic" font-size="17">E<tspan font-size="11" dy="4">F</tspan></text><text x="238" y="34" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="17">E</text><text x="122" y="54" fill="#1b2a4a" text-anchor="middle" font-weight="700">spin ↓</text><text x="338" y="54" fill="#1b2a4a" text-anchor="middle" font-weight="700">spin ↑ (∥ B)</text></svg><figcaption>Gambar soal nomor 53</figcaption></figure>`,
  59: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 210" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m59" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1e5fd0"></path></marker></defs><g><rect x="55" y="45" width="90" height="110" fill="#eef4ff" stroke="#1b2a4a" stroke-width="1.6"></rect><line x1="100" y1="130" x2="100" y2="70" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m59)"></line><path d="M100 45 C100 10, 20 10, 20 100 C20 190, 100 190, 100 155" fill="none" stroke="#8a97ad" stroke-dasharray="4 4" stroke-width="1.5"></path><path d="M100 45 C100 10, 180 10, 180 100 C180 190, 100 190, 100 155" fill="none" stroke="#8a97ad" stroke-dasharray="4 4" stroke-width="1.5"></path><text x="100" y="200" fill="#1b2a4a" text-anchor="middle" font-weight="700">(1)</text></g><g><rect x="225" y="45" width="90" height="110" fill="#eef4ff" stroke="#1b2a4a" stroke-width="1.6"></rect><line x1="270" y1="45" x2="270" y2="155" stroke="#1b2a4a" stroke-width="1.4"></line><line x1="248" y1="130" x2="248" y2="70" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m59)"></line><line x1="292" y1="70" x2="292" y2="130" stroke="#1e5fd0" stroke-width="3" marker-end="url(#m59)"></line><path d="M248 45 C248 25, 292 25, 292 45" fill="none" stroke="#8a97ad" stroke-dasharray="4 4" stroke-width="1.5"></path><path d="M248 155 C248 175, 292 175, 292 155" fill="none" stroke="#8a97ad" stroke-dasharray="4 4" stroke-width="1.5"></path><text x="270" y="200" fill="#1b2a4a" text-anchor="middle" font-weight="700">(2)</text></g><g><rect x="395" y="45" width="90" height="110" fill="#eef4ff" stroke="#1b2a4a" stroke-width="1.6"></rect><line x1="395" y1="45" x2="440" y2="85" stroke="#1b2a4a" stroke-width="1.3"></line><line x1="485" y1="45" x2="440" y2="85" stroke="#1b2a4a" stroke-width="1.3"></line><line x1="395" y1="155" x2="440" y2="115" stroke="#1b2a4a" stroke-width="1.3"></line><line x1="485" y1="155" x2="440" y2="115" stroke="#1b2a4a" stroke-width="1.3"></line><line x1="440" y1="85" x2="440" y2="115" stroke="#1b2a4a" stroke-width="1.3"></line><line x1="414" y1="125" x2="414" y2="75" stroke="#1e5fd0" stroke-width="2.8" marker-end="url(#m59)"></line><line x1="466" y1="75" x2="466" y2="125" stroke="#1e5fd0" stroke-width="2.8" marker-end="url(#m59)"></line><line x1="424" y1="62" x2="456" y2="62" stroke="#1e5fd0" stroke-width="2.6" marker-end="url(#m59)"></line><line x1="456" y1="138" x2="424" y2="138" stroke="#1e5fd0" stroke-width="2.6" marker-end="url(#m59)"></line><text x="440" y="200" fill="#1b2a4a" text-anchor="middle" font-weight="700">(3)</text></g></svg><figcaption>Gambar soal nomor 59</figcaption></figure>`,
  60: `<figure class="fg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 250" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14" role="img"><defs><marker id="m60" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1b2a4a"></path></marker></defs><g><line x1="25" y1="125" x2="215" y2="125" stroke="#1b2a4a" stroke-width="1.5" marker-end="url(#m60)"></line><line x1="120" y1="220" x2="120" y2="20" stroke="#1b2a4a" stroke-width="1.5" marker-end="url(#m60)"></line><path d="M50 190 C95 190, 108 155, 114 125 C120 95, 133 60, 190 60 C145 60, 132 95, 126 125 C120 155, 107 190, 50 190 Z" fill="rgba(30,95,208,.12)" stroke="#1e5fd0" stroke-width="2.4"></path><text x="128" y="30" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="16">B</text><text x="208" y="142" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="16">H</text><text x="120" y="242" fill="#1b2a4a" text-anchor="middle" font-weight="700">Bahan A</text></g><g><line x1="265" y1="125" x2="455" y2="125" stroke="#1b2a4a" stroke-width="1.5" marker-end="url(#m60)"></line><line x1="360" y1="220" x2="360" y2="20" stroke="#1b2a4a" stroke-width="1.5" marker-end="url(#m60)"></line><path d="M280 190 C320 190, 325 145, 330 125 C335 100, 345 60, 440 60 C400 60, 395 105, 390 125 C385 150, 375 190, 280 190 Z" fill="rgba(232,163,23,.16)" stroke="#e8a317" stroke-width="2.4"></path><text x="368" y="30" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="16">B</text><text x="448" y="142" fill="#1b2a4a" font-family="Times New Roman, serif" font-style="italic" font-size="16">H</text><text x="360" y="242" fill="#1b2a4a" text-anchor="middle" font-weight="700">Bahan B</text></g></svg><figcaption>Gambar soal nomor 60</figcaption></figure>`
};

const QUESTIONS = [
  {
    bab: 1, tag: "Bab 1 · Spektrum energi",
    q: "Ketika $N$ atom identik didekatkan hingga membentuk kristal, satu tingkat energi atomik (tanpa memperhitungkan spin) akan …",
    ops: [
      "tetap satu tingkat, hanya bergeser ke energi lebih rendah",
      "terpecah menjadi 2 tingkat: ikatan dan anti-ikatan",
      "terpecah menjadi $N$ tingkat yang sangat rapat sehingga membentuk pita",
      "terpecah menjadi $N^2$ tingkat yang tersebar merata",
      "lenyap karena seluruh elektron menjadi bebas"
    ],
    ans: 2,
    whyRight: "Menurut prinsip larangan Pauli dan tumpang tindih fungsi gelombang antaratom, $N$ atom identik yang saling berinteraksi dalam kristal memecah setiap tingkat energi atomik tunggal menjadi $N$ tingkat energi diskret yang sangat rapat (membentuk satu pita energi).",
    whyWrong: {
      A: "Jika tetap satu tingkat, elektron-elektron dari $N$ atom akan melanggar prinsip larangan Pauli karena memiliki keadaan kuantum yang sama.",
      B: "Pemecahan menjadi 2 tingkat (ikatan dan anti-ikatan) hanya terjadi untuk sistem $N=2$ atom (molekul diatomik), bukan $N$ atom kristal.",
      D: "Jumlah tingkat dalam satu pita (tanpa spin) sebanding dengan jumlah atom $N$, bukan $N^2$.",
      E: "Tingkat energi tidak lenyap; elektron masih merasakan potensial periodik kisi kristal sehingga membentuk pita energi terizinkan dan terlarang."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Teorema Bloch",
    q: "Menurut teorema Bloch, fungsi gelombang elektron dalam potensial periodik dapat ditulis $\\psi_k(r)=e^{ik\\cdot r}u_k(r)$. Sifat fungsi $u_k(r)$ adalah …",
    ops: [
      "konstan di seluruh kristal",
      "meluruh eksponensial menjauhi inti atom",
      "bernilai nol di setiap posisi inti",
      "periodik dengan periode yang sama dengan kisi kristal",
      "periodik dengan periode dua kali konstanta kisi"
    ],
    ans: 3,
    whyRight: "Teorema Bloch menyatakan bahwa dalam potensial periodik $V(r+R)=V(r)$, fungsi modulasi $u_k(r)$ memiliki periodisitas translasi yang sama dengan kisi kristal: $u_k(r+R)=u_k(r)$.",
    whyWrong: {
      A: "Jika $u_k(r)$ konstan, $\\psi_k(r)$ hanyalah gelombang datar elektron bebas yang tidak mencerminkan potensial periodik ion-ion kisi.",
      B: "Peluruhan eksponensial merupakan ciri keadaan terikat lokal atau fungsi gelombang evanescent di celah energi, bukan fungsi Bloch yang merambat di seluruh kristal.",
      C: "Fungsi $u_k(r)$ tidak harus bernilai nol di posisi inti; amplitudonya justru dipengaruhi potensial inti atom.",
      E: "Periodisitas $u_k(r)$ mengikuti vektor translasi kisi kristal $R$ (satu konstanta kisi), bukan dua kali konstanta kisi."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Simetri pita dalam ruang-k",
    q: "Sifat simetri pita energi $E(k)$ dalam ruang-$k$ yang benar ($G$ = vektor kisi resiprok, kristal dengan simetri pembalikan waktu) adalah …",
    ops: [
      "$E(k) = -E(-k)$",
      "$E(k+G) = E(k)$ dan $E(-k) = E(k)$",
      "$E(2k) = E(k)$",
      "$E(k+G) = E(k) + \\hbar^2 G^2 / 2m$",
      "$E(k)$ hanya bergantung pada arah $k$, bukan besarnya"
    ],
    ans: 1,
    whyRight: "Dalam kisi resiprok, keadaan dengan $k$ dan $k+G$ secara fisis ekuivalen sehingga $E(k+G)=E(k)$ (periodisitas zona Brillouin). Simetri pembalikan waktu (time-reversal) menjamin $E(-k)=E(k)$.",
    whyWrong: {
      A: "Energi pita tidak bersifat ganjil ($E(-k) \\neq -E(k)$); dengan simetri pembalikan waktu energi bersifat genap $E(-k)=E(k)$.",
      C: "Energi tidak berperiode kelipatan $2k$; periodisitasnya adalah pergeseran oleh vektor kisi resiprok $G$.",
      D: "Tambahan $\\hbar^2 G^2 / 2m$ keliru; pada skema zona tereduksi energi tetap periodik $E(k+G)=E(k)$.",
      E: "Energi dispersi $E(k)$ bergantung sangat kuat pada besarnya vektor gelombang $|k|$ (misalnya $\\propto k^2$ di dekat minimum)."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Jumlah keadaan dalam pita",
    q: "Sebuah kristal satu dimensi terdiri atas $N$ sel satuan (satu atom per sel). Jumlah elektron maksimum yang dapat ditampung oleh satu pita energi adalah …",
    hint: "Jumlah nilai $k$ yang diizinkan dalam zona Brillouin pertama $= N$ (dari syarat batas periodik). Setiap keadaan $k$ dapat diisi 2 elektron (spin $\\uparrow$ dan spin $\\downarrow$).",
    ops: ["$N/2$", "$N$", "$2N$", "$4N$", "$N^2$"],
    ans: 2,
    whyRight: "Dari syarat batas periodik Born–von Karman, terdapat tepat $N$ nilai $k$ yang berbeda di dalam zona Brillouin pertama. Karena setiap keadaan $k$ dapat menampung 2 elektron (spin $\\uparrow$ dan $\\downarrow$), kapasitas maksimum satu pita adalah $2N$ elektron.",
    whyWrong: {
      A: "$N/2$ terlalu kecil; satu keadaan $k$ saja menampung 2 elektron, bukan setengah.",
      B: "$N$ adalah jumlah keadaan $k$ (tanpa memperhitungkan degenerasi spin), belum dikalikan 2 untuk spin $\\uparrow$ dan $\\downarrow$.",
      D: "$4N$ akan muncul hanya jika ada 2 orbital/pita yang bergabung atau 2 atom per sel satuan.",
      E: "Jumlah keadaan kuantum dalam 1D berbanding lurus dengan jumlah sel satuan $N$, bukan $N^2$."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Model hampir bebas-elektron",
    q: "Dalam model elektron hampir bebas, celah energi pada kristal satu dimensi berkonstanta kisi $a$ muncul pada vektor gelombang …",
    ops: [
      "$k = 0$ saja",
      "$k = \\pm \\pi / (2a)$",
      "$k = \\pm \\pi / a$, yaitu di batas zona Brillouin, akibat refleksi Bragg",
      "$k = \\pm a / \\pi$",
      "pada sembarang nilai $k$ secara acak"
    ],
    ans: 2,
    whyRight: "Syarat difraksi/refleksi Bragg 1D terjadi saat $2k = G = \\pm 2\\pi/a$, yakni pada $k = \\pm \\pi/a$ (batas zona Brillouin pertama). Di titik ini gelombang datang dan gelombang terpantul membentuk gelombang berdiri dengan selisih energi sebesar celah energi.",
    whyWrong: {
      A: "Di $k=0$, gelombang tidak memenuhi syarat refleksi Bragg sehingga tidak terbentuk celah energi pada pita dasar.",
      B: "Nilai $\\pm \\pi/(2a)$ berada di tengah zona Brillouin dan tidak memenuhi kondisi $k = \\pm G/2$.",
      D: "Satuan $a/\\pi$ adalah panjang, bukan vektor gelombang ($\\text{panjang}^{-1}$).",
      E: "Celah energi muncul secara teratur hanya pada batas-batas zona Brillouin ($k = \\pm n\\pi/a$), bukan acak."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Kesenjangan energi",
    q: "Dalam model elektron hampir bebas, lebar celah energi di batas zona Brillouin pertama ditentukan oleh komponen Fourier potensial kisi $U_G$. Jika $|U_G| = 0,3\\text{ eV}$, lebar celahnya adalah …",
    hint: "$E_g = 2\\,|U_G|$",
    ops: ["$0,15\\text{ eV}$", "$0,3\\text{ eV}$", "$0,6\\text{ eV}$", "$0,9\\text{ eV}$", "$1,2\\text{ eV}$"],
    ans: 2,
    whyRight: "Dari teori perturbasi terdegenerasi di batas zona Brillouin, kedua gelombang berdiri $\\psi_+$ dan $\\psi_-$ terpisah oleh $E_g = 2|U_G| = 2 \\times 0{,}3\\text{ eV} = 0{,}6\\text{ eV}$.",
    whyWrong: {
      A: "$0{,}15\\text{ eV}$ adalah $\\frac{1}{2}|U_G|$, bukan $2|U_G|$.",
      B: "$0{,}3\\text{ eV}$ hanya pergeseran satu cabang energi ($|U_G|$) dari tingkat bebasnya, sedangkan jarak antarcabang adalah $2|U_G|$.",
      D: "$0{,}9\\text{ eV}$ ($3|U_G|$) tidak sesuai dengan rumus celah energi orde pertama $2|U_G|$.",
      E: "$1{,}2\\text{ eV}$ ($4|U_G|$) keliru mengalikan faktor 2 dua kali."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Logam, insulator, dan semikonduktor",
    q: "Logam alkali tanah seperti Mg memiliki 2 elektron valensi per sel primitif, tetapi tetap bersifat logam. Penjelasan yang tepat adalah …",
    ops: [
      "pita valensinya terisi tepat setengah",
      "pita-pita energinya saling tumpang tindih sehingga tidak ada celah antara keadaan terisi dan kosong",
      "celah energinya sangat lebar",
      "elektron valensinya terikat sangat kuat pada inti",
      "jumlah elektron valensi genap selalu menghasilkan logam"
    ],
    ans: 1,
    whyRight: "Dengan 2 elektron valensi per sel primitif, pita pertama seharusnya penuh. Namun pada logam alkali tanah (seperti Mg), puncak pita valensi dan dasar pita konduksi di arah kristal berbeda saling tumpang tindih (*band overlap*), sehingga elektron mengalir bebas ke keadaan kosong di dekat $E_F$.",
    whyWrong: {
      A: "Pita terisi tepat setengah terjadi pada logam bervalensi 1 (seperti Na atau Cu), bukan bervalensi 2.",
      C: "Celah energi yang sangat lebar justru menghasilkan sifat insulator, bukan logam.",
      D: "Elektron yang terikat sangat kuat pada inti tidak dapat bergerak bebas menghantarkan arus (sifat isolator).",
      E: "Jumlah elektron valensi genap umumnya menghasilkan insulator/semikonduktor jika tidak ada tumpang tindih pita (contohnya intan atau Si)."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Logam, insulator, dan semikonduktor",
    fig: 8,
    q: "Gambar menunjukkan skema pita energi tiga bahan pada $T = 0\\text{ K}$ (biru = keadaan terisi elektron, putih = kosong). Bahan (a), (b), dan (c) berturut-turut adalah …",
    ops: [
      "logam, semikonduktor, insulator",
      "insulator, semikonduktor, logam",
      "semikonduktor, insulator, logam",
      "insulator, logam, semikonduktor",
      "logam, insulator, semikonduktor"
    ],
    ans: 1,
    whyRight: "Pada (a), pita bawah terisi penuh dan celah energinya sangat lebar (insulator). Pada (b), pita bawah terisi penuh dengan celah energi sempit (semikonduktor). Pada (c), pita terisi sebagian hingga energi Fermi $E_F$ (logam).",
    whyWrong: {
      A: "Urutannya terbalik; logam harusnya (c) karena memiliki pita yang terisi sebagian.",
      C: "Menukar (a) dan (b) keliru karena celah pada (a) jauh lebih lebar daripada (b).",
      D: "(b) masih memiliki celah energi penuh kosong di atasnya sehingga bukan logam, sedangkan (c) memiliki $E_F$ di tengah pita.",
      E: "(a) memiliki pita terisi penuh dan celah lebar sehingga pasti insulator, bukan logam."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Kerapatan keadaan",
    q: "Untuk gas elektron bebas tiga dimensi, kerapatan keadaan memenuhi $g(E) \\propto \\sqrt{E}$. Jika energi dinaikkan dari $E$ menjadi $4E$, kerapatan keadaannya menjadi …",
    hint: "$g(E) \\propto E^{1/2} \\;\\Rightarrow\\; \\dfrac{g(4E)}{g(E)} = \\sqrt{\\dfrac{4E}{E}}$",
    ops: ["$1/4$ kali", "$1/2$ kali", "sama", "$2$ kali", "$4$ kali"],
    ans: 3,
    whyRight: "Karena $g(E) \\propto E^{1/2}$, perbandingan kerapatan keadaannya adalah $\\frac{g(4E)}{g(E)} = \\sqrt{\\frac{4E}{E}} = \\sqrt{4} = 2$ kali.",
    whyWrong: {
      A: "$1/4$ kali berarti berbanding terbalik dengan $E$, bukan $\\propto \\sqrt{E}$.",
      B: "$1/2$ kali berarti $g(E) \\propto E^{-1/2}$ (sifat sistem 1D, bukan 3D).",
      C: "Kerapatan keadaan konstan ($g(E)$ sama) hanya berlaku untuk sistem 2D.",
      E: "$4$ kali berarti $g(E)$ sebanding linear dengan $E$, padahal pada 3D sebanding dengan $\\sqrt{E}$."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Kerapatan keadaan",
    fig: 10,
    q: "Grafik yang tepat menggambarkan kerapatan keadaan $g(E)$ gas elektron bebas tiga dimensi adalah …",
    ops: ["grafik (1)", "grafik (2)", "grafik (3)", "grafik (4)", "grafik (1) dan (3)"],
    ans: 1,
    whyRight: "Untuk gas elektron bebas 3D, $g(E) \\propto \\sqrt{E}$ yang bernilai 0 di $E=0$ lalu naik melengkung cekung ke bawah, sesuai grafik (2).",
    whyWrong: {
      A: "Grafik (1) berbentuk garis mendatar ($g(E)$ konstan), yang merupakan karakteristik gas elektron 2D.",
      C: "Grafik (3) berbentuk garis lurus linear ($g(E) \\propto E$), bukan $\\propto \\sqrt{E}$.",
      D: "Grafik (4) menurun terhadap $E$ ($\\propto E^{-1/2}$), yang merupakan karakteristik sistem 1D.",
      E: "Baik (1) maupun (3) tidak menunjukkan ketergantungan $\\sqrt{E}$."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Kecepatan elektron Bloch",
    q: "Kecepatan elektron Bloch diberikan oleh $v = \\frac{1}{\\hbar}\\frac{dE}{dk}$. Di batas zona Brillouin, tempat kurva $E(k)$ mendatar, kecepatan elektron bernilai …",
    ops: ["maksimum", "sama dengan kecepatan cahaya", "nol", "tak hingga", "sama dengan kecepatan Fermi"],
    ans: 2,
    whyRight: "Karena $v = \\frac{1}{\\hbar}\\frac{dE}{dk}$ dan di batas zona Brillouin kurva $E(k)$ mendatar ($\\frac{dE}{dk} = 0$), maka kecepatan grup elektron bernilai nol (gelombang berdiri akibat refleksi Bragg).",
    whyWrong: {
      A: "Kecepatan maksimum terjadi di titik belok kurva $E(k)$ (di tengah pita), bukan di batas zona tempat kurva mendatar.",
      B: "Kecepatan elektron dalam kristal jauh lebih kecil daripada kecepatan cahaya $c$.",
      D: "Turunan $\\frac{dE}{dk}$ di batas zona adalah nol, bukan tak hingga.",
      E: "Kecepatan Fermi hanya dimiliki elektron di permukaan Fermi pada logam, sedangkan gelombang berdiri di batas zona memiliki $v=0$."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Kecepatan elektron Bloch",
    fig: 12,
    q: "Gambar menunjukkan pita energi $E(k)$ dalam skema zona tereduksi. Di antara titik P, Q, dan R pada pita bawah, kecepatan elektron Bloch paling besar terdapat di titik …",
    hint: "$v = \\dfrac{1}{\\hbar}\\dfrac{dE}{dk}$, yaitu sebanding dengan kemiringan kurva $E(k)$ pada titik tersebut.",
    ops: ["P", "Q", "R", "P dan R sama besar", "semua titik sama besar"],
    ans: 1,
    whyRight: "Kecepatan Bloch $v = \\frac{1}{\\hbar}\\frac{dE}{dk}$ sebanding dengan kemiringan (gradien) kurva $E(k)$. Titik Q terletak di bagian kurva yang paling curam sehingga memiliki kecepatan paling besar.",
    whyWrong: {
      A: "Titik P berada tepat di minimum kurva ($k=0$) dengan kemiringan 0, sehingga $v_P = 0$.",
      C: "Titik R berada di dekat puncak kurva yang mulai mendatar menuju batas zona, sehingga kemiringan dan kecepatannya kecil.",
      D: "$v_P = 0$, sedangkan $v_R$ kecil namun tidak nol (karena R sedikit sebelum batas zona $\\pi/a$).",
      E: "Kemiringan kurva berubah-ubah di setiap titik sepanjang pita sehingga kecepatannya tidak sama."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Dinamika elektron dalam medan listrik",
    q: "Elektron dalam suatu pita energi dikenai medan listrik konstan dan diandaikan tidak mengalami hamburan sama sekali. Menurut $\\hbar\\frac{dk}{dt} = -eE$, gerak elektron dalam ruang nyata berupa …",
    ops: [
      "gerak lurus dipercepat beraturan tanpa batas",
      "diam di tempat",
      "osilasi periodik (osilasi Bloch)",
      "gerak melingkar dengan frekuensi siklotron",
      "gerak acak (difusi)"
    ],
    ans: 2,
    whyRight: "Karena $k$ bertambah secara linear terhadap waktu, elektron melintasi zona Brillouin secara periodik ($E(k)$ dan $v(k)$ periodik di ruang-$k$), sehingga kecepatannya berbalik arah secara berkala dan menghasilkan osilasi periodik di ruang nyata (osilasi Bloch).",
    whyWrong: {
      A: "Gerak dipercepat tanpa batas hanya terjadi pada elektron bebas di ruang hampa, bukan elektron dalam potensial periodik kristal.",
      B: "Selama tidak berada tepat di titik bergradien nol selamanya, $k$ terus berubah sehingga posisi elektron ikut berosilasi.",
      D: "Gerak melingkar dengan frekuensi siklotron disebabkan oleh medan magnet, bukan medan listrik konstan.",
      E: "Difusi dan gerak acak terjadi akibat tumbukan/hamburan, sedangkan soal mengandaikan tidak ada hamburan."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Massa efektif dinamis",
    q: "Massa efektif dinamis didefinisikan $m^* = \\frac{\\hbar^2}{d^2E/dk^2}$. Untuk elektron di dekat puncak (maksimum) pita energi, massa efektifnya …",
    ops: [
      "positif dan sama dengan massa elektron bebas",
      "nol",
      "tak hingga",
      "positif dan sangat besar",
      "negatif, sehingga keadaan kosong di sana lebih mudah dipandang sebagai hole bermassa positif"
    ],
    ans: 4,
    whyRight: "Di dekat maksimum pita, kurva $E(k)$ cekung ke bawah sehingga turunan keduanya $\\frac{d^2E}{dk^2} < 0$. Akibatnya $m^* < 0$; kekosongan elektron di daerah ini berperilaku sebagai kuasipartikel *hole* bermuatan $+e$ dan bermassa positif.",
    whyWrong: {
      A: "Di dekat puncak pita, kelengkungan bernilai negatif sehingga $m^*$ tidak positif dan tidak sama dengan massa elektron bebas.",
      B: "Agar $m^*=0$, kelengkungan $d^2E/dk^2$ harus tak hingga, yang tidak terjadi pada pita energi biasa.",
      C: "$m^* \\to \\infty$ terjadi di titik belok kurva ($d^2E/dk^2 = 0$), bukan di puncak pita.",
      D: "Tanda $m^*$ di puncak pita pasti negatif karena kelengkungannya cekung ke bawah."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Massa efektif dinamis",
    fig: 15,
    q: "Perhatikan kembali pita energi $E(k)$ pada gambar. Titik yang massa efektif elektronnya bernilai negatif adalah …",
    hint: "$m^* = \\hbar^2 \\Big/ \\dfrac{d^2E}{dk^2}$: tanda $m^*$ mengikuti kelengkungan kurva (cekung ke atas $\\to$ positif, cekung ke bawah $\\to$ negatif).",
    ops: ["P", "Q", "R", "P dan Q", "tidak ada"],
    ans: 2,
    whyRight: "Pada gambar pita bawah, titik R berada di daerah cekung ke bawah (mendekati puncak pita di $k=\\pi/a$), sehingga $\\frac{d^2E}{dk^2} < 0$ dan $m^* < 0$.",
    whyWrong: {
      A: "Titik P berada di dasar lembah parabola (cekung ke atas), sehingga $d^2E/dk^2 > 0$ dan $m^* > 0$.",
      B: "Titik Q berada di sekitar titik belok/bagian naik di mana kelengkungan mulai berubah, bukan daerah cekung ke bawah dekat puncak seperti R.",
      D: "Titik P jelas memiliki massa efektif positif karena berada di minimum kurva.",
      E: "Ada titik yang berada di daerah cekung ke bawah (mendekati maksimum pita), yaitu R."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Konduktivitas listrik",
    q: "Konduktivitas listrik dinyatakan $\\sigma = \\frac{ne^2\\tau}{m^*}$. Jika waktu relaksasi $\\tau$ menjadi 2 kali semula dan massa efektif $m^*$ juga menjadi 2 kali semula ($n$ tetap), maka $\\sigma$ menjadi …",
    hint: "$\\sigma = \\dfrac{ne^2\\tau}{m^*}$, bandingkan nilai $\\dfrac{\\tau}{m^*}$ sesudah dan sebelum perubahan.",
    ops: ["$1/4$ kali", "$1/2$ kali", "tetap", "$2$ kali", "$4$ kali"],
    ans: 2,
    whyRight: "Karena $\\sigma \\propto \\frac{\\tau}{m^*}$, perubahan $\\tau \\to 2\\tau$ dan $m^* \\to 2m^*$ memberikan faktor $\\frac{2}{2} = 1$, sehingga konduktivitas $\\sigma$ tetap.",
    whyWrong: {
      A: "$1/4$ kali terjadi jika $\\tau$ menjadi $1/2$ dan $m^*$ menjadi $2$ kali.",
      B: "$1/2$ kali terjadi jika hanya $m^*$ yang menjadi $2$ kali sementara $\\tau$ tetap.",
      D: "$2$ kali terjadi jika hanya $\\tau$ yang menjadi $2$ kali sementara $m^*$ tetap.",
      E: "$4$ kali terjadi jika $\\tau$ menjadi $2$ kali dan $m^*$ menjadi $1/2$ kali."
    }
  },
  {
    bab: 1, tag: "Bab 1 · Dinamika elektron dalam medan magnet",
    q: "Dalam medan magnet $B$, elektron bergerak sepanjang permukaan energi konstan di ruang-$k$ dengan frekuensi siklotron $\\omega_c = \\frac{eB}{m^*}$. Pada $B$ yang sama, bahan dengan massa efektif lebih kecil memiliki $\\omega_c$ …",
    ops: ["lebih kecil", "sama besar", "lebih besar", "nol", "bertanda negatif"],
    ans: 2,
    whyRight: "Karena $\\omega_c = \\frac{eB}{m^*}$ berbanding terbalik dengan $m^*$, pada medan magnet $B$ yang sama, $m^*$ yang lebih kecil menghasilkan frekuensi siklotron $\\omega_c$ yang lebih besar.",
    whyWrong: {
      A: "Lebih kecil akan terjadi jika $\\omega_c$ berbanding lurus dengan $m^*$, padahal berbanding terbalik.",
      B: "$\\omega_c$ bergantung langsung pada $m^*$ sehingga tidak sama besar untuk $m^*$ yang berbeda.",
      D: "Selama $B \\neq 0$ dan $m^*$ berhingga, $\\omega_c$ tidak nol.",
      E: "Besar frekuensi siklotron untuk pembawa bermassa efektif positif bernilai positif."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Struktur dan ikatan kristal",
    q: "Silikon dan germanium mengkristal dalam struktur intan. Ciri ikatan pada struktur ini adalah …",
    ops: [
      "ikatan ionik dengan 6 tetangga terdekat",
      "ikatan logam dengan 12 tetangga terdekat",
      "ikatan kovalen hibrid $sp^3$ dengan 4 tetangga terdekat dalam susunan tetrahedral",
      "ikatan van der Waals dengan 8 tetangga terdekat",
      "ikatan hidrogen dengan 2 tetangga terdekat"
    ],
    ans: 2,
    whyRight: "Atom golongan IV (C intan, Si, Ge) memiliki 4 elektron valensi yang membentuk hibridisasi $sp^3$, menghasilkan 4 ikatan kovalen terarah dengan 4 tetangga terdekat dalam geometri tetrahedral.",
    whyWrong: {
      A: "Ikatan ionik dengan 6 tetangga terdekat (koordinasi oktahedral) adalah ciri struktur NaCl, bukan Si/Ge.",
      B: "Ikatan logam dengan 12 tetangga terdekat adalah ciri struktur FCC/HCP pada logam.",
      D: "Ikatan van der Waals sangat lemah dan khas kristal gas mulia atau antarlapisan grafit, bukan kristal kovalen Si/Ge.",
      E: "Ikatan hidrogen dengan 2 tetangga tidak menggambarkan struktur 3D intan."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Struktur pita",
    q: "Semikonduktor disebut bercelah langsung (direct gap), seperti GaAs, apabila …",
    ops: [
      "pita valensi dan pita konduksi saling bersentuhan",
      "maksimum pita valensi dan minimum pita konduksi terletak pada nilai $k$ yang sama",
      "celah energinya lebih kecil dari 1 eV",
      "transisi elektron antarpita selalu memerlukan fonon",
      "minimum pita konduksi berada di batas zona Brillouin"
    ],
    ans: 1,
    whyRight: "Pada semikonduktor bercelah langsung (*direct gap*), puncak pita valensi dan lembah pita konduksi berada pada vektor gelombang $k$ yang sama (biasanya $k=0$), sehingga transisi optik dapat terjadi secara vertikal tanpa bantuan fonon.",
    whyWrong: {
      A: "Jika bersentuhan tanpa celah, bahan bersifat semilogam atau logam (zero-gap), bukan semikonduktor bercelah langsung.",
      C: "Klasifikasi langsung/tak langsung bergantung pada posisi $k$ ekstremum pita, bukan besarnya $E_g$ (GaAs punya $E_g \\approx 1{,}42\\text{ eV} > 1\\text{ eV}$).",
      D: "Transisi yang memerlukan fonon adalah ciri semikonduktor bercelah tak langsung (*indirect gap*) seperti Si dan Ge.",
      E: "Jika minimum pita konduksi di batas zona sementara maksimum pita valensi di $k=0$, bahan itu bercelah tak langsung."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Semikonduktor intrinsik",
    q: "Konsentrasi pembawa intrinsik memenuhi $n_i \\propto T^{3/2}\\exp\\left(-\\frac{E_g}{2k_BT}\\right)$. Pada suhu yang sama, semikonduktor dengan celah energi lebih besar memiliki $n_i$ …",
    ops: [
      "lebih besar secara eksponensial",
      "sama besar",
      "lebih kecil secara eksponensial",
      "lebih kecil secara linear",
      "nol pada semua suhu"
    ],
    ans: 2,
    whyRight: "Karena $E_g$ berada di eksponen negatif $\\exp(-E_g / 2k_BT)$, semakin besar $E_g$ pada suhu $T$ yang sama, semakin kecil nilai $n_i$ secara eksponensial.",
    whyWrong: {
      A: "Tanda eksponen negatif, bukan positif, sehingga $n_i$ mengecil bukan membesar.",
      B: "$n_i$ bergantung sangat sensitif pada $E_g$, sehingga tidak mungkin sama untuk $E_g$ berbeda.",
      D: "Ketergantungan terhadap $E_g$ bersifat eksponensial, bukan linear.",
      E: "Pada $T > 0\\text{ K}$, selalu ada eksitasi termal sehingga $n_i > 0$ (meskipun sangat kecil)."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Keadaan pengotor",
    q: "Energi ionisasi donor dapat diperkirakan dengan model hidrogenik. Untuk semikonduktor dengan $m^*/m = 0,2$ dan $\\varepsilon_r = 10$, energi ionisasi donor kira-kira …",
    hint: "$E_d = 13{,}6\\text{ eV} \\times \\dfrac{m^*/m}{\\varepsilon_r^2}$",
    ops: ["$0,27\\text{ meV}$", "$2,7\\text{ meV}$", "$27\\text{ meV}$", "$0,27\\text{ eV}$", "$2,7\\text{ eV}$"],
    ans: 2,
    whyRight: "Dengan model atom hidrogen dalam medium dielektrik: $E_d = 13{,}6\\text{ eV} \\times \\frac{0{,}2}{10^2} = 13{,}6 \\times 0{,}002 = 0{,}0272\\text{ eV} \\approx 27\\text{ meV}$.",
    whyWrong: {
      A: "$0{,}27\\text{ meV}$ salah menggeser koma desimal dua orde terlalu kecil.",
      B: "$2{,}7\\text{ meV}$ salah faktor 10 (misalnya membagi dengan $\\varepsilon_r^3$ atau salah konversi eV ke meV).",
      D: "$0{,}27\\text{ eV}$ terjadi jika lupa mengkuadratkan $\\varepsilon_r = 10$ (hanya membagi dengan $10$, bukan $100$).",
      E: "$2{,}7\\text{ eV}$ ($13{,}6 \\times 0{,}2$) terjadi jika lupa membagi dengan $\\varepsilon_r^2 = 100$ sama sekali."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Keadaan pengotor",
    fig: 22,
    q: "Gambar menunjukkan diagram energi suatu semikonduktor yang mengandung pengotor dengan tingkat energi $E_x$ (garis putus-putus) sedikit di bawah $E_c$. Pernyataan yang tepat adalah …",
    ops: [
      "$E_x$ adalah tingkat akseptor dan bahan bertipe-p",
      "$E_x$ adalah tingkat donor dan bahan bertipe-n",
      "$E_x$ adalah tingkat Fermi intrinsik",
      "$E_x$ adalah tepi pita valensi kedua",
      "$E_x$ menunjukkan lebar celah energi bahan"
    ],
    ans: 1,
    whyRight: "Tingkat energi pengotor yang terletak tepat di bawah dasar pita konduksi $E_c$ mudah mendonorkan elektron ke pita konduksi, sehingga merupakan tingkat donor dan menghasilkan semikonduktor tipe-n.",
    whyWrong: {
      A: "Tingkat akseptor (tipe-p) terletak sedikit di atas puncak pita valensi $E_v$, bukan di bawah $E_c$.",
      C: "Tingkat Fermi intrinsik berada di sekitar tengah celah energi, bukan sedikit di bawah $E_c$.",
      D: "Tepi pita valensi tidak digambarkan sebagai garis putus-putus tingkat pengotor terlokalisasi.",
      E: "Lebar celah energi adalah selisih $E_c - E_v$, bukan posisi garis $E_x$."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Statistik semikonduktor",
    q: "Silikon pada suhu kamar memiliki $n_i = 10^{10}\\text{ cm}^{-3}$. Setelah didoping sehingga konsentrasi elektron $n = 10^{16}\\text{ cm}^{-3}$, konsentrasi hole $p$ adalah …",
    hint: "Hukum aksi massa: $np = n_i^2$",
    ops: ["$10^6\\text{ cm}^{-3}$", "$10^4\\text{ cm}^{-3}$", "$10^{10}\\text{ cm}^{-3}$", "$10^{16}\\text{ cm}^{-3}$", "$10^{26}\\text{ cm}^{-3}$"],
    ans: 1,
    whyRight: "Menurut hukum aksi massa $np = n_i^2$, maka $p = \\frac{n_i^2}{n} = \\frac{(10^{10})^2}{10^{16}} = \\frac{10^{20}}{10^{16}} = 10^4\\text{ cm}^{-3}$.",
    whyWrong: {
      A: "$10^6\\text{ cm}^{-3}$ muncul jika keliru menghitung $n / n_i = 10^{16}/10^{10}$.",
      C: "$10^{10}\\text{ cm}^{-3}$ adalah konsentrasi intrinsik awal, bukan setelah didoping tipe-n.",
      D: "$10^{16}\\text{ cm}^{-3}$ adalah konsentrasi elektron mayoritas $n$, bukan konsentrasi *hole* minoritas $p$.",
      E: "$10^{26}\\text{ cm}^{-3}$ adalah hasil perkalian $n \\cdot n_i$, bukan $n_i^2 / n$."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Statistik semikonduktor",
    fig: 24,
    q: "Gambar menunjukkan $\\ln n$ terhadap $1/T$ untuk semikonduktor tipe-n. Daerah yang menunjukkan perilaku intrinsik adalah …",
    ops: [
      "daerah I, karena pada suhu tinggi eksitasi elektron dari pita valensi ke pita konduksi mendominasi",
      "daerah II, karena semua donor telah terionisasi",
      "daerah III, karena elektron membeku pada tingkat donor",
      "daerah II dan III",
      "tidak ada daerah intrinsik pada grafik"
    ],
    ans: 0,
    whyRight: "Daerah I berada pada $1/T$ kecil (suhu tinggi). Pada suhu tinggi, eksitasi termal melintasi celah energi $E_g$ (dari pita valensi ke pita konduksi) jauh melampaui konsentrasi donor sehingga perilaku semikonduktor menjadi intrinsik.",
    whyWrong: {
      B: "Daerah II (datar) adalah daerah ekstrinsik/saturasi, di mana $n \\approx N_d$ karena semua donor sudah terionisasi namun eksitasi intrinsik belum dominan.",
      C: "Daerah III ($1/T$ besar, suhu rendah) adalah daerah pembekuan (*freeze-out*), di mana elektron kembali terikat pada donor.",
      D: "Daerah II dan III keduanya didominasi oleh tingkat donor (perilaku ekstrinsik).",
      E: "Daerah I pada suhu tinggi jelas menunjukkan kemiringan curam $-E_g/(2k_B)$ khas daerah intrinsik."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Konduktivitas listrik",
    q: "Konduktivitas semikonduktor dinyatakan $\\sigma = e(n\\mu_e + p\\mu_h)$. Bagaimana konduktivitas semikonduktor intrinsik berubah jika suhunya dinaikkan?",
    ops: [
      "turun, seperti pada logam",
      "tetap, karena jumlah pembawa tidak berubah",
      "naik tajam, karena jumlah pembawa bertambah secara eksponensial",
      "naik linear terhadap suhu",
      "turun drastis menjadi nol"
    ],
    ans: 2,
    whyRight: "Pada semikonduktor intrinsik, kenaikan suhu menaikkan konsentrasi pembawa $n = p = n_i \\propto \\exp(-E_g/2k_BT)$ secara eksponensial. Kenaikan eksponensial ini jauh mengalahkan penurunan mobilitas $\\mu$, sehingga $\\sigma$ naik tajam.",
    whyWrong: {
      A: "Pada logam jumlah elektron konduksi tetap sehingga kenaikan suhu menurunkan $\\sigma$ akibat hamburan fonon; pada semikonduktor intrinsik justru kebalikannya.",
      B: "Jumlah pembawa pada semikonduktor intrinsik sangat bergantung pada suhu, tidak tetap.",
      D: "Pertambahan pembawa bersifat eksponensial terhadap $-1/T$, bukan linear terhadap $T$.",
      E: "Pada suhu mendekati 0 K konduktivitas mendekati nol, bukan saat suhu dinaikkan."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Mobilitas",
    q: "Mobilitas pembawa dinyatakan $\\mu = \\frac{e\\tau}{m^*}$. Pada suhu tinggi, mobilitas dalam semikonduktor murni umumnya menurun terhadap kenaikan suhu. Mekanisme hamburan yang dominan adalah …",
    ops: [
      "hamburan oleh pengotor terionisasi",
      "hamburan oleh fonon (getaran kisi)",
      "hamburan oleh permukaan sampel",
      "hamburan antarelektron saja",
      "tidak ada hamburan"
    ],
    ans: 1,
    whyRight: "Pada suhu tinggi dalam semikonduktor murni, amplitudo getaran kisi (populasi fonon) meningkat tajam sehingga waktu relaksasi $\\tau$ mengecil dan hamburan fonon mendominasi penurunan mobilitas.",
    whyWrong: {
      A: "Hamburan pengotor terionisasi lebih dominan pada suhu rendah dan pada bahan yang didoping berat, bukan semikonduktor murni pada suhu tinggi.",
      C: "Hamburan permukaan hanya signifikan pada film sangat tipis atau kawat nano di suhu sangat rendah.",
      D: "Hamburan antarelektron mempertahankan momentum total sistem pembawa sehingga tidak langsung menjadi mekanisme utama penurun mobilitas kisi.",
      E: "Jika tidak ada hamburan, $\\tau \\to \\infty$ dan mobilitas akan tak hingga."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Efek medan magnet",
    q: "Pada pengukuran efek Hall, informasi utama yang diperoleh dari tanda (polaritas) tegangan Hall adalah …",
    ops: [
      "lebar celah energi",
      "jenis pembawa muatan mayoritas (elektron atau hole)",
      "massa efektif pembawa",
      "konstanta dielektrik bahan",
      "suhu Debye"
    ],
    ans: 1,
    whyRight: "Arah gaya Lorentz bergantung pada tanda muatan yang bergerak; oleh karena itu, tanda tegangan Hall (dan koefisien Hall $R_H$) langsung menunjukkan apakah pembawa mayoritasnya elektron ($R_H < 0$) atau *hole* ($R_H > 0$).",
    whyWrong: {
      A: "Lebar celah energi diukur dari spektroskopi optik atau variasi konduktivitas terhadap suhu, bukan dari polaritas Hall.",
      C: "Massa efektif diukur misalnya melalui resonansi siklotron, bukan polaritas tegangan Hall.",
      D: "Konstanta dielektrik diukur melalui kapasitansi atau optik.",
      E: "Suhu Debye berkaitan dengan kapasitas panas dan fonon."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Struktur pita semikonduktor nyata",
    q: "Di sekitar $k = 0$, pita valensi semikonduktor seperti Si, Ge, dan GaAs terdiri atas …",
    ops: [
      "satu pita tunggal berbentuk parabola",
      "pita hole berat, pita hole ringan, dan pita split-off akibat interaksi spin–orbit",
      "dua pita elektron bermassa negatif",
      "pita konduksi yang tumpang tindih",
      "pita datar tanpa dispersi"
    ],
    ans: 1,
    whyRight: "Orbit ikatan $p$ di puncak pita valensi terpecah oleh interaksi spin–orbit menjadi tiga sub-pita di sekitar $k=0$: pita *heavy hole*, pita *light hole* (terdegenerasi di $k=0$), dan pita *split-off* yang terpisah energi $\\Delta_{\\text{SO}}$ di bawahnya.",
    whyWrong: {
      A: "Model satu pita parabola terlalu sederhana; puncak pita valensi nyata berasal dari orbital $p$ yang terdegenerasi.",
      C: "Pita valensi di dekat $k=0$ dideskripsikan oleh *hole*, bukan dua pita elektron.",
      D: "Pita konduksi berada di atas celah energi dan tidak tumpang tindih dengan pita valensi pada semikonduktor.",
      E: "Ketiga pita valensi tersebut memiliki kurva dispersi (kelengkungan) yang menentukan massa efektif masing-masing."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Sifat optik: proses penyerapan",
    q: "Tepi serapan fundamental terjadi ketika energi foton sama dengan celah energi. Untuk semikonduktor dengan $E_g = 3,1\\text{ eV}$, panjang gelombang maksimum yang masih dapat diserap sekitar …",
    hint: "$\\lambda_{\\text{maks}} = \\dfrac{hc}{E_g} \\approx \\dfrac{1240}{E_g\\text{ (eV)}}\\text{ nm}$",
    ops: ["$200\\text{ nm}$", "$310\\text{ nm}$", "$400\\text{ nm}$", "$620\\text{ nm}$", "$1240\\text{ nm}$"],
    ans: 2,
    whyRight: "Menggunakan $\\lambda_{\\text{maks}} \\approx \\frac{1240\\text{ eV}\\cdot\\text{nm}}{E_g}$, diperoleh $\\lambda_{\\text{maks}} = \\frac{1240}{3{,}1} = 400\\text{ nm}$.",
    whyWrong: {
      A: "$200\\text{ nm}$ bersesuaian dengan energi foton $6{,}2\\text{ eV}$ (dua kali $E_g$).",
      B: "$310\\text{ nm}$ hanya mencocokkan angka $3{,}1$, bersesuaian dengan $4{,}0\\text{ eV}$.",
      D: "$620\\text{ nm}$ bersesuaian dengan $E_g = 2{,}0\\text{ eV}$, bukan $3{,}1\\text{ eV}$.",
      E: "$1240\\text{ nm}$ bersesuaian dengan $E_g = 1{,}0\\text{ eV}$."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Sifat optik: proses penyerapan",
    fig: 30,
    q: "Gambar menunjukkan koefisien serapan $\\alpha$ terhadap energi foton $\\hbar\\omega$ untuk dua semikonduktor, A dan B. Pernyataan yang tepat adalah …",
    ops: [
      "kurva A bercelah tak langsung, karena serapannya naik tajam",
      "kurva A bercelah langsung, karena serapan naik tajam tepat di atas $E_g$ tanpa memerlukan fonon",
      "kurva B bercelah langsung, karena serapannya lebih kecil",
      "kedua kurva menunjukkan semikonduktor bercelah langsung",
      "bahan B tidak mengalami serapan sama sekali"
    ],
    ans: 1,
    whyRight: "Pada semikonduktor bercelah langsung (kurva A), transisi elektron terjadi vertikal ($\\Delta k \\approx 0$) dengan probabilitas tinggi sehingga $\\alpha \\propto (\\hbar\\omega - E_g)^{1/2}$ naik sangat tajam tepat di atas $E_g$. Sebaliknya kurva B naik landai karena membutuhkan fonon (celah tak langsung).",
    whyWrong: {
      A: "Justru semikonduktor bercelah langsung yang serapannya naik tajam, bukan bercelah tak langsung.",
      C: "Serapan lebih kecil dan landai (kurva B) merupakan ciri celah tak langsung karena merupakan proses orde kedua yang memerlukan fonon.",
      D: "Kurva A dan B memiliki bentuk ambang dan magnitudo yang berbeda jelas (langsung vs tak langsung).",
      E: "Kurva B tetap menunjukkan serapan ($\alpha > 0$) di atas ambangnya, hanya lebih lemah dan landai."
    }
  },
  {
    bab: 2, tag: "Bab 2 · Difusi",
    q: "Mobilitas elektron dalam Si adalah $0,14\\text{ m}^2/\\text{V}\\cdot\\text{s}$. Pada suhu kamar ($k_BT/e \\approx 0,025\\text{ V}$), koefisien difusi elektronnya adalah …",
    hint: "Relasi Einstein: $D = \\mu\\dfrac{k_B T}{e}$",
    ops: [
      "$3,5\\times 10^{-4}\\text{ m}^2/\\text{s}$",
      "$3,5\\times 10^{-3}\\text{ m}^2/\\text{s}$",
      "$3,5\\times 10^{-2}\\text{ m}^2/\\text{s}$",
      "$0,18\\text{ m}^2/\\text{s}$",
      "$5,6\\text{ m}^2/\\text{s}$"
    ],
    ans: 1,
    whyRight: "Dengan relasi Einstein $D = \\mu \\frac{k_BT}{e} = 0{,}14 \\times 0{,}025 = 0{,}0035 = 3{,}5\\times 10^{-3}\\text{ m}^2/\\text{s}$.",
    whyWrong: {
      A: "$3{,}5\\times 10^{-4}$ salah satu orde pangkat sepuluh terlalu kecil.",
      C: "$3{,}5\\times 10^{-2}$ salah satu orde pangkat sepuluh terlalu besar.",
      D: "$0{,}18$ bukan hasil perkalian $0{,}14 \\times 0{,}025$.",
      E: "$5{,}6$ diperoleh jika membagi $\\mu / (k_BT/e) = 0{,}14 / 0{,}025$, bukan mengalikan."
    }
  },
  {
    bab: 3, tag: "Bab 3 · Tinjauan formula dasar",
    q: "Suatu bahan dielektrik linear memiliki suseptibilitas listrik $\\chi = 4$. Konstanta dielektrik relatifnya adalah …",
    hint: "$\\mathbf{P} = \\varepsilon_0 \\chi \\mathbf{E}$ dan $\\varepsilon_r = 1 + \\chi$",
    ops: ["$0,25$", "$3$", "$4$", "$5$", "$16$"],
    ans: 3,
    whyRight: "Konstanta dielektrik relatif memenuhi $\\varepsilon_r = 1 + \\chi = 1 + 4 = 5$.",
    whyWrong: {
      A: "$0{,}25$ adalah kebalikan $1/\\chi$, bukan $1 + \\chi$.",
      B: "$3$ adalah $\\chi - 1$, keliru tanda.",
      C: "$4$ adalah nilai suseptibilitas $\\chi$ itu sendiri, lupa menambahkan $1$ untuk kontribusi ruang hampa.",
      E: "$16$ adalah $\\chi^2$, tidak sesuai definisi $\\varepsilon_r = 1 + \\chi$."
    }
  },
  {
    bab: 3, tag: "Bab 3 · Konstanta dielektrik dan polarisasi",
    q: "Persamaan yang menghubungkan konstanta dielektrik makroskopik $\\varepsilon_r$ dengan polarizabilitas mikroskopik $\\alpha$ melalui medan lokal Lorentz adalah …",
    ops: [
      "hukum Curie–Weiss",
      "relasi Einstein",
      "persamaan Clausius–Mossotti: $\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2} = \\frac{N\\alpha}{3\\varepsilon_0}$",
      "hukum Wiedemann–Franz",
      "hukum Bragg"
    ],
    ans: 2,
    whyRight: "Persamaan Clausius–Mossotti menurunkan hubungan antara konstanta dielektrik makroskopik $\\varepsilon_r$ dan polarizabilitas atom/molekul mikroskopik $\\alpha$ dengan memperhitungkan medan lokal Lorentz $\\mathbf{E}_{\\text{lok}} = \\mathbf{E} + \\frac{\\mathbf{P}}{3\\varepsilon_0}$.",
    whyWrong: {
      A: "Hukum Curie–Weiss menjelaskan ketergantungan suhu suseptibilitas magnetik/feroelektrik di atas suhu kritis.",
      B: "Relasi Einstein menghubungkan koefisien difusi $D$ dengan mobilitas pembawa $\\mu$.",
      D: "Hukum Wiedemann–Franz menghubungkan konduktivitas termal dan konduktivitas listrik pada logam.",
      E: "Hukum Bragg menjelaskan syarat interferensi konstruktif difraksi sinar-X/elektron pada bidang kisi kristal."
    }
  },
  {
    bab: 3, tag: "Bab 3 · Sumber polarisasi",
    q: "Polarisasi dalam padatan bersumber dari tiga mekanisme: elektronik, ionik, dan dipolar (orientasi). Pada frekuensi cahaya tampak ($\\sim 10^{15}\\text{ Hz}$), mekanisme yang masih dapat mengikuti medan adalah …",
    ops: ["dipolar saja", "ionik saja", "ionik dan dipolar", "elektronik saja", "ketiganya"],
    ans: 3,
    whyRight: "Pada frekuensi optik/cahaya tampak ($\\sim 10^{15}\\text{ Hz}$), hanya awan elektron yang cukup ringan untuk merespons osilasi medan listrik yang sangat cepat. Ion dan dipol permanen terlalu berat sehingga tertinggal.",
    whyWrong: {
      A: "Polarisasi dipolar (orientasi molekul) sudah tidak mampu mengikuti medan sejak frekuensi gelombang mikro ($\\sim 10^9$–$10^{11}\\text{ Hz}$).",
      B: "Polarisasi ionik (pergeseran ion kisi) hanya mampu mengikuti hingga frekuensi inframerah ($\\sim 10^{12}$–$10^{13}\\text{ Hz}$).",
      C: "Baik polarisasi ionik maupun dipolar sudah terhenti jauh di bawah frekuensi cahaya tampak.",
      E: "Ketiganya hanya aktif bersama pada frekuensi rendah (statis hingga radio/gelombang mikro awal)."
    }
  },
  {
    bab: 3, tag: "Bab 3 · Kemampuan polarisasi dipolar",
    q: "Polarizabilitas dipolar (orientasi) memenuhi $\\alpha_d = \\frac{p_0^2}{3k_BT}$. Jika suhu mutlak dinaikkan menjadi 2 kali semula, $\\alpha_d$ menjadi …",
    hint: "$\\alpha_d \\propto \\dfrac{1}{T}$",
    ops: ["$1/4$ kali", "$1/2$ kali", "tetap", "$2$ kali", "$4$ kali"],
    ans: 1,
    whyRight: "Karena $\\alpha_d \\propto \\frac{1}{T}$ (agitasi termal mengacak orientasi dipol), kenaikan suhu $T$ menjadi $2T$ membuat $\\alpha_d$ berkurang menjadi $1/2$ kali semula.",
    whyWrong: {
      A: "$1/4$ kali berarti $\\alpha_d \\propto 1/T^2$, padahal berbanding terbalik linear dengan $T$.",
      C: "Polarizabilitas elektronik/ionik hampir tidak bergantung suhu, tetapi polarizabilitas dipolar bergantung kuat pada $1/T$.",
      D: "Suhu lebih tinggi justru mengacaukan keteraturan dipol sehingga $\\alpha_d$ turun, bukan naik $2$ kali.",
      E: "$4$ kali keliru baik dari arah perubahan maupun pangkat ketergantungannya."
    }
  },
  {
    bab: 3, tag: "Bab 3 · Dispersi dipolar",
    q: "Dalam model relaksasi Debye, $\\varepsilon(\\omega) = \\varepsilon_\\infty + \\frac{\\varepsilon_s - \\varepsilon_\\infty}{1 + i\\omega\\tau}$. Bagian imajiner $\\varepsilon''$ (rugi dielektrik) mencapai maksimum ketika …",
    ops: ["$\\omega\\tau = 0$", "$\\omega\\tau = 0,5$", "$\\omega\\tau = 1$", "$\\omega\\tau = 2$", "$\\omega\\tau \\to \\infty$"],
    ans: 2,
    whyRight: "Memisahkan bagian riil dan imajiner menghasilkan $\\varepsilon''(\\omega) = (\\varepsilon_s - \\varepsilon_\\infty)\\frac{\\omega\\tau}{1 + (\\omega\\tau)^2}$. Fungsi $\\frac{x}{1+x^2}$ mencapai puncak maksimum saat $x = \\omega\\tau = 1$.",
    whyWrong: {
      A: "Saat $\\omega\\tau = 0$ (medan statis), dipol mengikuti medan dengan sempurna sehingga rugi dielektrik $\\varepsilon'' = 0$.",
      B: "Saat $\\omega\\tau = 0{,}5$, nilai $\\frac{0{,}5}{1{,}25} = 0{,}4$, masih lebih kecil daripada nilai puncak $0{,}5$ saat $\\omega\\tau = 1$.",
      D: "Saat $\\omega\\tau = 2$, nilai $\\frac{2}{5} = 0{,}4$, sudah melewati puncak.",
      E: "Saat $\\omega\\tau \\to \\infty$, dipol sama sekali tidak sempat bergerak mengikuti medan sehingga $\\varepsilon'' \\to 0$."
    }
  },
  {
    bab: 3, tag: "Bab 3 · Dispersi dipolar",
    fig: 37,
    q: "Gambar menunjukkan bagian riil konstanta dielektrik $\\varepsilon'$ terhadap $\\log\\omega$. Penurunan $\\varepsilon'$ yang ditandai 1, 2, dan 3 berturut-turut terjadi karena polarisasi … tidak lagi dapat mengikuti medan.",
    ops: [
      "elektronik, ionik, dipolar",
      "ionik, dipolar, elektronik",
      "dipolar, ionik, elektronik",
      "dipolar, elektronik, ionik",
      "elektronik, dipolar, ionik"
    ],
    ans: 2,
    whyRight: "Seiring frekuensi naik dari rendah ke tinggi: (1) di daerah gelombang mikro polarisasi dipolar berhenti mengikuti medan; (2) di daerah inframerah polarisasi ionik mengalami resonansi lalu berhenti; (3) di daerah ultraviolet polarisasi elektronik berhenti mengikuti medan.",
    whyWrong: {
      A: "Urutannya terbalik; elektronik adalah yang paling ringan dan bertahan hingga frekuensi tertinggi (UV).",
      B: "Polarisasi dipolar lebih lambat daripada ionik karena melibatkan rotasi seluruh molekul, sehingga dipolar jatuh lebih dulu di gelombang mikro.",
      D: "Ionik jatuh di inframerah (2), bukan di ultraviolet (3).",
      E: "Elektronik tidak jatuh di frekuensi gelombang mikro (1)."
    }
  },
  {
    bab: 3, tag: "Bab 3 · Polarisasi dipolar dalam padatan",
    q: "Dibandingkan dalam cairan, polarisasi dipolar dalam padatan umumnya jauh lebih lemah atau lambat. Penyebabnya adalah …",
    ops: [
      "molekul dalam padatan tidak memiliki momen dipol",
      "rotasi dipol terhambat; dipol hanya dapat berpindah antara beberapa orientasi tertentu yang dipisahkan penghalang energi",
      "medan lokal dalam padatan selalu nol",
      "elektron dalam padatan tidak dapat bergeser",
      "padatan selalu bersifat konduktor"
    ],
    ans: 1,
    whyRight: "Dalam kisi kristal padat, molekul/ion polar terkekang oleh gaya antaratom tetangga sehingga rotasinya terhambat; reorientasi dipol hanya dapat terjadi lewat lompatan termal melewati penghalang energi potensial.",
    whyWrong: {
      A: "Banyak padatan molekuler/ionik tetap memiliki momen dipol permanen, hanya saja geraknya terkekang.",
      C: "Medan lokal dalam dielektrik padat tidak nol (mengikuti koreksi Lorentz).",
      D: "Pergeseran awan elektron (polarisasi elektronik) tetap terjadi dengan bebas pada semua dielektrik padat.",
      E: "Bahan dielektrik padat justru bersifat isolator, bukan konduktor."
    }
  },
  {
    bab: 3, tag: "Bab 3 · Polarisasi ionik",
    q: "Polarisasi ionik berasal dari pergeseran relatif ion positif dan negatif dalam kisi. Frekuensi resonansinya umumnya berada di daerah …",
    ops: ["gelombang radio", "inframerah", "cahaya tampak", "ultraviolet", "sinar-X"],
    ans: 1,
    whyRight: "Getaran relatif subkisi ion positif dan negatif (fonon optik) memiliki massa ion yang besar dan konstanta pegas kisi yang khas, sehingga frekuensi resonansinya berada di daerah inframerah ($\\sim 10^{12}$–$10^{13}\\text{ Hz}$).",
    whyWrong: {
      A: "Gelombang radio berada jauh di bawah frekuensi resonansi getaran kisi.",
      C: "Cahaya tampak terlalu cepat bagi ion untuk berosilasi; hanya elektron yang beresonansi di rentang optik/UV.",
      D: "Ultraviolet adalah daerah resonansi transisi elektronik, bukan getaran ion.",
      E: "Sinar-X memiliki frekuensi jauh lebih tinggi lagi (eksitasi elektron kulit dalam)."
    }
  },
  {
    bab: 3, tag: "Bab 3 · Polarizabilitas elektronik",
    q: "Pada frekuensi optik hanya polarisasi elektronik yang berperan, sehingga konstanta dielektrik frekuensi tinggi berkaitan dengan indeks bias $n$. Bahan dengan $n = 1,5$ memiliki $\\varepsilon_\\infty$ sebesar …",
    hint: "$\\varepsilon_\\infty = n^2$",
    ops: ["$1,22$", "$1,5$", "$2,25$", "$3,0$", "$4,5$"],
    ans: 2,
    whyRight: "Dari relasi Maxwell untuk bahan non-magnetik pada frekuensi optik, $\\varepsilon_\\infty = n^2 = (1{,}5)^2 = 2{,}25$.",
    whyWrong: {
      A: "$1{,}22$ adalah $\\sqrt{1{,}5}$, keliru mengakarkan $n$ bukan mengkuadratkan.",
      B: "$1{,}5$ adalah nilai indeks bias $n$ itu sendiri, bukan $n^2$.",
      D: "$3{,}0$ adalah $2n$, bukan $n^2$.",
      E: "$4{,}5$ adalah $3n$, tidak sesuai hubungan $\\varepsilon_\\infty = n^2$."
    }
  },
  {
    bab: 3, tag: "Bab 3 · Piezoelektrik",
    q: "Syarat struktural agar suatu kristal dapat bersifat piezoelektrik adalah …",
    ops: [
      "memiliki pusat simetri (sentrosimetris)",
      "tidak memiliki pusat simetri (non-sentrosimetris)",
      "berstruktur kubus sederhana",
      "bersifat logam",
      "memiliki momen magnet permanen"
    ],
    ans: 1,
    whyRight: "Agar tekanan mekanik menimbulkan polarisasi listrik neto (perpindahan pusat muatan positif dan negatif secara tak simetris), struktur kristal tidak boleh memiliki pusat inversi (non-sentrosimetris).",
    whyWrong: {
      A: "Pada kristal sentrosimetris, tekanan seragam menggeser ion secara simetris terhadap pusat inversi sehingga polarisasi neto tetap nol.",
      C: "Kubus sederhana memiliki pusat simetri sehingga tidak dapat bersifat piezoelektrik.",
      D: "Logam memiliki elektron bebas yang langsung menapis (*screen*) medan listrik internal sehingga tidak menjadi dielektrik piezoelektrik.",
      E: "Piezoelektrik adalah sifat kelistrikan-mekanik, tidak mensyaratkan momen magnet permanen."
    }
  },
  {
    bab: 3, tag: "Bab 3 · Feroelektrik",
    q: "Pernyataan yang benar tentang bahan feroelektrik (misalnya $\\text{BaTiO}_3$) adalah …",
    ops: [
      "tidak pernah memiliki polarisasi tanpa medan luar",
      "memiliki polarisasi spontan yang dapat dibalik oleh medan listrik dan menunjukkan histeresis; di atas suhu Curie menjadi paraelektrik",
      "polarisasinya hanya muncul ketika diberi tekanan mekanik",
      "konstanta dielektriknya selalu bernilai 1",
      "polarisasinya tidak bergantung pada suhu"
    ],
    ans: 1,
    whyRight: "Ciri khas bahan feroelektrik adalah adanya polarisasi spontan di bawah suhu Curie $T_C$ yang arahnya dapat dibalik oleh medan listrik luar (membentuk kurva histeresis $P\\text{–}E$), dan bertransisi ke fase paraelektrik di atas $T_C$.",
    whyWrong: {
      A: "Feroelektrik justru memiliki polarisasi spontan meskipun medan listrik luar nol ($P_r \\neq 0$).",
      C: "Polarisasi yang hanya muncul saat ditekan adalah definisi piezoelektrik non-feroelektrik.",
      D: "Konstanta dielektrik feroelektrik sangat besar (ribuan), jauh di atas 1.",
      E: "Polarisasi spontan feroelektrik bergantung kuat pada suhu dan lenyap di suhu Curie $T_C$."
    }
  },
  {
    bab: 3, tag: "Bab 3 · Feroelektrik",
    fig: 43,
    q: "Gambar menunjukkan kurva histeresis $P\\text{–}E$ bahan feroelektrik. Titik yang menyatakan polarisasi remanen $P_r$ dan medan koersif $E_c$ berturut-turut adalah …",
    ops: ["a dan b", "b dan c", "c dan a", "a dan c", "c dan b"],
    ans: 1,
    whyRight: "Polarisasi remanen $P_r$ adalah polarisasi sisa saat medan listrik $E=0$ (titik $b$ di sumbu-$P$). Medan koersif $E_c$ adalah medan balik yang diperlukan untuk membuat $P=0$ (titik $c$ di sumbu-$E$).",
    whyWrong: {
      A: "Titik $a$ adalah kondisi saturasi pada medan tinggi, bukan polarisasi remanen.",
      C: "Titik $c$ berada di sumbu $E$ ($P=0$) sehingga merupakan $E_c$, bukan $P_r$.",
      D: "$a$ adalah polarisasi jenuh, bukan $P_r$.",
      E: "Urutannya terbalik: $c$ adalah $E_c$ dan $b$ adalah $P_r$."
    }
  },
  {
    bab: 3, tag: "Bab 3 · Feroelektrik",
    fig: 44,
    q: "Gambar menunjukkan konstanta dielektrik $\\varepsilon_r$ bahan feroelektrik terhadap suhu. Pernyataan yang tepat adalah …",
    ops: [
      "puncak terjadi pada suhu Debye dan di atasnya bahan menjadi logam",
      "puncak terjadi pada suhu Curie $T_C$; di atas $T_C$ bahan paraelektrik dan $\\varepsilon_r \\propto \\frac{1}{T - T_C}$",
      "di bawah $T_C$ bahan kehilangan seluruh polarisasinya",
      "di atas $T_C$, $\\varepsilon_r$ tidak bergantung pada suhu",
      "puncak menunjukkan suhu leleh kristal"
    ],
    ans: 1,
    whyRight: "Pada suhu transisi Curie $T_C$, kerentanan dielektrik feroelektrik melonjak tajam membentuk puncak. Di atas $T_C$ bahan memasuki fase paraelektrik dan mengikuti hukum Curie–Weiss $\\varepsilon_r \\propto \\frac{1}{T - T_C}$.",
    whyWrong: {
      A: "Suhu transisi feroelektrik adalah suhu Curie $T_C$, bukan suhu Debye, dan bahan tetap isolator/paraelektrik.",
      C: "Justru di bawah $T_C$ bahan memiliki polarisasi spontan (fase feroelektrik).",
      D: "Grafik di atas $T_C$ jelas menurun terhadap suhu mengikuti $1/(T-T_C)$.",
      E: "$T_C$ adalah suhu transisi fase struktur/dielektrik, umumnya jauh di bawah suhu leleh."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Tinjauan formula dasar",
    q: "Suatu bahan memiliki suseptibilitas magnetik $\\chi = 2\\times 10^{-5}$. Permeabilitas relatifnya adalah …",
    hint: "$\\mathbf{M} = \\chi \\mathbf{H}$ dan $\\mathbf{B} = \\mu_0(\\mathbf{H} + \\mathbf{M}) = \\mu_0(1 + \\chi)\\mathbf{H}$, sehingga $\\mu_r = 1 + \\chi$",
    ops: ["$0,99998$", "$1,00002$", "$2\\times 10^{-5}$", "$1,2$", "$3$"],
    ans: 1,
    whyRight: "Permeabilitas relatif memenuhi $\\mu_r = 1 + \\chi = 1 + 2\\times 10^{-5} = 1{,}00002$.",
    whyWrong: {
      A: "$0{,}99998$ adalah $1 - \\chi$, yang hanya terjadi jika $\\chi$ bernilai negatif (diamagnetik).",
      C: "$2\\times 10^{-5}$ adalah nilai $\\chi$ itu sendiri, lupa menambahkan $1$.",
      D: "$1{,}2$ terjadi jika salah membaca orde pangkat $2\\times 10^{-1}$, bukan $2\\times 10^{-5}$.",
      E: "$3$ diperoleh jika salah menjumlahkan $1 + 2$ tanpa faktor $10^{-5}$."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Kerentanan magnetik",
    q: "Bahan yang memiliki suseptibilitas magnetik $\\chi$ kecil, bernilai negatif, dan hampir tidak bergantung suhu tergolong bahan …",
    ops: ["diamagnetik", "paramagnetik", "feromagnetik", "antiferomagnetik", "ferimagnetik"],
    ans: 0,
    whyRight: "Bahan diamagnetik selalu menentang medan magnet luar (sesuai hukum Lenz pada gerak orbital elektron) sehingga $\\chi < 0$, nilainya kecil ($\\sim -10^{-5}$), dan hampir tidak bergantung pada suhu.",
    whyWrong: {
      B: "Paramagnetik memiliki $\\chi > 0$ dan bergantung pada suhu (hukum Curie $\\chi \\propto 1/T$, kecuali Pauli).",
      C: "Feromagnetik memiliki $\\chi$ positif sangat besar dan bergantung kuat pada suhu serta medan.",
      D: "Antiferomagnetik memiliki $\\chi > 0$ dengan puncak khas di suhu Néel $T_N$.",
      E: "Ferimagnetik memiliki magnetisasi spontan besar dan $\\chi > 0$ seperti feromagnetik."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Klasifikasi bahan",
    q: "Bahan yang atom-atomnya memiliki momen magnet permanen tetapi tidak saling berinteraksi, sehingga tanpa medan luar momennya berorientasi acak, digolongkan sebagai …",
    ops: ["diamagnetik", "feromagnetik", "paramagnetik", "antiferomagnetik", "ferimagnetik"],
    ans: 2,
    whyRight: "Pada bahan paramagnetik, setiap atom memiliki momen magnet permanen namun interaksi pertukaran antaratom dapat diabaikan; akibat agitasi termal, orientasinya acak ketika $B=0$.",
    whyWrong: {
      A: "Atom bahan diamagnetik tidak memiliki momen magnet permanen neto.",
      B: "Pada feromagnetik, interaksi pertukaran kuat menyearahkan momen-momen secara paralel tanpa medan luar.",
      D: "Pada antiferomagnetik, interaksi pertukaran menyearahkan momen tetangga secara antiparalel teratur.",
      E: "Pada ferimagnetik, terdapat interaksi pertukaran antiparalel yang teratur antar dua subkisi berbeda."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Klasifikasi bahan",
    fig: 48,
    q: "Gambar (1)–(4) menunjukkan susunan momen magnet atom tanpa medan luar (di bawah suhu kritisnya masing-masing). Jenis bahan yang digambarkan berturut-turut adalah …",
    ops: [
      "feromagnetik, antiferomagnetik, ferimagnetik, paramagnetik",
      "paramagnetik, feromagnetik, antiferomagnetik, ferimagnetik",
      "feromagnetik, ferimagnetik, antiferomagnetik, paramagnetik",
      "antiferomagnetik, feromagnetik, paramagnetik, ferimagnetik",
      "feromagnetik, antiferomagnetik, paramagnetik, ferimagnetik"
    ],
    ans: 0,
    whyRight: "(1) Semua panah sejajar searah = feromagnetik; (2) panah selang-seling atas-bawah sama panjang = antiferomagnetik; (3) panah selang-seling panjang-pendek berlawanan = ferimagnetik; (4) panah arah acak = paramagnetik.",
    whyWrong: {
      B: "(1) jelas teratur searah (feromagnetik), bukan acak (paramagnetik).",
      C: "Menukar (2) dan (3) keliru karena (2) sama panjang (saling meniadakan = antiferomagnetik) sedangkan (3) berbeda panjang (ferimagnetik).",
      D: "(1) sejajar searah bukan antiparalel.",
      E: "(3) tersusun teratur antiparalel tak sama besar (ferimagnetik), bukan acak (paramagnetik)."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Kerentanan magnetik",
    fig: 49,
    q: "Gambar menunjukkan $1/\\chi$ terhadap $T$ pada daerah suhu tinggi untuk tiga bahan. Garis 1, 2, dan 3 berturut-turut mewakili bahan …",
    ops: [
      "feromagnetik, paramagnetik, antiferomagnetik",
      "paramagnetik, feromagnetik, antiferomagnetik",
      "paramagnetik, antiferomagnetik, feromagnetik",
      "antiferomagnetik, feromagnetik, paramagnetik",
      "antiferomagnetik, paramagnetik, feromagnetik"
    ],
    ans: 1,
    whyRight: "Dari hukum Curie–Weiss $1/\\chi = (T - \\theta)/C$: garis 1 melewati titik asal $(0,0)$ ($\\theta = 0$), khas bahan paramagnetik; garis 2 memotong sumbu $T$ di $+\\theta > 0$ ($\\chi = C/(T-\\theta)$), khas bahan feromagnetik; dan garis 3 diekstrapolasi memotong sumbu $T$ di $-\\theta < 0$ ($\\chi = C/(T+\\theta)$), khas bahan antiferomagnetik.",
    whyWrong: {
      A: "Garis 1 melewati titik $(0,0)$ sehingga merupakan paramagnetik, bukan feromagnetik.",
      C: "Garis 2 memotong sumbu $T$ positif ($+\\theta$) yang merupakan ciri feromagnetik, bukan antiferomagnetik.",
      D: "Garis 1 adalah paramagnetik (memotong di $0$), bukan antiferomagnetik (yang memotong di $-\\theta$).",
      E: "Garis 1 adalah paramagnetik dan garis 3 adalah antiferomagnetik, sehingga urutannya terbalik."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Diamagnetisme Langevin",
    q: "Suseptibilitas diamagnetik Langevin: $\\chi = -\\frac{\\mu_0 N Z e^2}{6m}\\langle r^2\\rangle$. Jika rata-rata kuadrat jari-jari orbit $\\langle r^2\\rangle$ menjadi 2 kali, besar $|\\chi|$ menjadi …",
    hint: "$|\\chi| \\propto \\langle r^2 \\rangle$",
    ops: ["$1/2$ kali", "tetap", "$\\sqrt{2}$ kali", "$2$ kali", "$4$ kali"],
    ans: 3,
    whyRight: "Karena $|\\chi|$ berbanding lurus dengan $\\langle r^2\\rangle$, jika $\\langle r^2\\rangle$ menjadi 2 kali semula maka $|\\chi|$ juga menjadi $2$ kali semula.",
    whyWrong: {
      A: "$1/2$ kali keliru karena $|\\chi|$ berbanding lurus, bukan berbanding terbalik dengan $\\langle r^2\\rangle$.",
      B: "Perubahan $\\langle r^2\\rangle$ langsung mengubah $|\\chi|$ secara proporsional.",
      C: "$\\sqrt{2}$ kali terjadi jika $\\langle r^2\\rangle$ masuk di dalam akar, padahal pangkatnya 1.",
      E: "$4$ kali terjadi jika yang digandakan adalah jari-jari $r$ (sehingga $r^2$ jadi $4$ kali), sedangkan di soal yang menjadi $2$ kali sudah $\\langle r^2\\rangle$-nya."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Paramagnetisme",
    q: "Bahan paramagnetik mengikuti hukum Curie $\\chi = \\frac{C}{T}$. Jika suhunya dinaikkan dari $100\\text{ K}$ menjadi $300\\text{ K}$, suseptibilitasnya menjadi …",
    hint: "$\\chi \\propto \\dfrac{1}{T}$",
    ops: ["$9$ kali", "$3$ kali", "tetap", "$1/3$ kali", "$1/9$ kali"],
    ans: 3,
    whyRight: "Dari $\\chi = C/T$, saat $T$ naik 3 kali lipat ($100\\text{ K} \\to 300\\text{ K}$), suseptibilitas $\\chi$ turun menjadi $1/3$ kali semula.",
    whyWrong: {
      A: "$9$ kali keliru baik arah maupun kuadratnya.",
      B: "$3$ kali akan terjadi jika $\\chi \\propto T$, padahal berbanding terbalik.",
      C: "Paramagnetisme Curie bergantung kuat pada suhu, tidak konstan.",
      E: "$1/9$ kali akan terjadi jika $\\chi \\propto 1/T^2$, padahal berbanding terbalik pangkat 1."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Magnetisme dalam logam",
    q: "Paramagnetisme Pauli pada logam hampir tidak bergantung suhu karena …",
    ops: [
      "semua elektron konduksi dapat membalik spinnya",
      "hanya elektron di sekitar energi Fermi yang dapat membalik spin searah medan",
      "elektron konduksi tidak memiliki spin",
      "inti atom mendominasi magnetisasi",
      "logam tidak memiliki elektron bebas"
    ],
    ans: 1,
    whyRight: "Akibat prinsip larangan Pauli, elektron jauh di bawah $E_F$ tidak bisa membalik spin karena keadaan di pita lawan sudah terisi penuh. Hanya elektron dalam lapisan tipis di sekitar $E_F$ (sekitar $\\mu_B B$) yang dapat berpindah, dan jumlahnya hampir tidak bergantung pada $T$ selama $k_BT \\ll E_F$.",
    whyWrong: {
      A: "Jika semua elektron dapat membalik spin, akan berlaku hukum Curie $\\chi \\propto 1/T$, bukan paramagnetisme Pauli.",
      C: "Elektron konduksi memiliki spin $1/2$ dan momen magnet $\\mu_B$.",
      D: "Momen magnet inti atom ~2000 kali lebih kecil dari momen magnet elektron.",
      E: "Logam justru dicirikan oleh lautan elektron bebas/konduksi."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Magnetisme dalam logam",
    fig: 53,
    q: "Gambar menunjukkan kerapatan keadaan elektron konduksi $\\text{spin}\\uparrow$ (sejajar $B$) dan $\\text{spin}\\downarrow$ pada logam dalam medan magnet $B$. Kedua sub-pita bergeser $\\mp \\mu_B B$ dan terisi hingga $E_F$ yang sama. Daerah berwarna jingga menyatakan …",
    ops: [
      "seluruh elektron konduksi yang menyumbang magnetisasi",
      "elektron di sekitar $E_F$ yang berpindah ke spin sejajar medan; jumlahnya $\\propto g(E_F)\\mu_B B$, sehingga $\\chi$ Pauli hampir tidak bergantung suhu",
      "elektron inti atom yang terpolarisasi",
      "elektron yang tereksitasi termal sebanyak $\\propto k_BT$",
      "hole pada pita valensi"
    ],
    ans: 1,
    whyRight: "Pita jingga tepat di bawah $E_F$ pada sisi $\\text{spin}\\uparrow$ menunjukkan kelebihan elektron yang berpindah dari $\\text{spin}\\downarrow$ agar level Fermi setimbang. Banyaknya elektron ini $\\approx g(E_F)\\mu_B B$, menghasilkan $\\chi_{\\text{Pauli}} \\approx \\mu_0\\mu_B^2 g(E_F)$ yang hampir konstan terhadap suhu.",
    whyWrong: {
      A: "Elektron yang berada jauh di bawah $E_F$ saling meniadakan antara $\\text{spin}\\uparrow$ dan $\\text{spin}\\downarrow$, sehingga tidak menyumbang magnetisasi neto.",
      C: "Diagram menggambarkan pita elektron konduksi, bukan elektron inti yang terikat dalam kulit tertutup.",
      D: "Lebar daerah jingga ditentukan oleh pergeseran energi magnetik $\\mu_B B$, bukan oleh energi termal $k_BT$.",
      E: "Diagram ini adalah kerapatan keadaan elektron konduksi logam, bukan pita valensi semikonduktor."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Feromagnetisme pada insulator",
    q: "Dalam teori medan molekuler Weiss, suseptibilitas bahan feromagnetik di atas suhu Curie $T_C$ mengikuti …",
    ops: [
      "$\\chi = \\frac{C}{T}$",
      "$\\chi = \\frac{C}{T - T_C}$, yaitu hukum Curie–Weiss",
      "$\\chi = CT$",
      "$\\chi$ bernilai negatif konstan",
      "$\\chi = C\\exp\\left(-\\frac{T_C}{T}\\right)$"
    ],
    ans: 1,
    whyRight: "Dengan menambahkan medan molekuler Weiss $B_E = \\lambda M$ ke hukum Curie, diperoleh suseptibilitas feromagnetik di fase paramagnetiknya ($T > T_C$): $\\chi = \\frac{C}{T - T_C}$ (hukum Curie–Weiss).",
    whyWrong: {
      A: "$\\chi = C/T$ adalah hukum Curie untuk paramagnet ideal tanpa interaksi pertukaran.",
      C: "Suseptibilitas menurun saat $T$ naik, tidak berbanding lurus dengan $T$.",
      D: "Nilai negatif konstan adalah sifat diamagnetik, bukan feromagnetik di atas $T_C$.",
      E: "Bentuk eksponensial ini keliru; saat $T \\to T_C^+$ suseptibilitas justru divergen secara aljabar sebagai $1/(T-T_C)$."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Antiferomagnetisme",
    q: "Ciri yang benar dari bahan antiferomagnetik adalah …",
    ops: [
      "momen-momen sejajar searah sehingga magnetisasinya besar",
      "momen tetangga antiparalel sama besar sehingga magnetisasi neto nol, dan suseptibilitas mencapai puncak pada suhu Néel $T_N$",
      "atom-atomnya tidak memiliki momen magnet",
      "suseptibilitasnya selalu negatif",
      "magnetisasinya tidak bergantung pada suhu"
    ],
    ans: 1,
    whyRight: "Pada bahan antiferomagnetik di bawah suhu Néel $T_N$, dua subkisi bermomen sama besar tersusun antiparalel sehingga magnetisasi spontannya nol ($M=0$), dan kurva $\\chi(T)$ menunjukkan puncak tajam di $T_N$.",
    whyWrong: {
      A: "Momen sejajar searah dengan magnetisasi besar adalah ciri bahan feromagnetik.",
      C: "Atom bahan antiferomagnetik memiliki momen magnet permanen yang teratur, hanya saling meniadakan.",
      D: "Suseptibilitas antiferomagnetik bernilai positif ($\\chi > 0$), bukan negatif seperti diamagnetik.",
      E: "Suseptibilitas antiferomagnetik bergantung jelas pada suhu dengan puncak maksimum di $T_N$."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Ferimagnetisme",
    q: "Ferit seperti $\\text{Fe}_3\\text{O}_4$ memiliki magnetisasi spontan neto walaupun momen kedua subkisinya antiparalel. Hal ini karena …",
    ops: [
      "momen kedua subkisi sama besar",
      "momen kedua subkisi tidak sama besar sehingga tidak saling meniadakan",
      "tidak ada interaksi pertukaran antarion",
      "elektronnya bebas seperti pada logam",
      "suhu Curie-nya nol"
    ],
    ans: 1,
    whyRight: "Pada bahan ferimagnetik (seperti ferit $\\text{Fe}_3\\text{O}_4$), momen magnet subkisi A dan subkisi B berlawanan arah tetapi besarnya tidak sama, sehingga tersisa magnetisasi spontan neto.",
    whyWrong: {
      A: "Jika momen kedua subkisi sama besar, hasilnya saling meniadakan (antiferomagnetik).",
      C: "Justru interaksi pertukaran tak langsung (*superexchange*) yang kuat menyebabkan penyusunan antiparalel antar subkisi.",
      D: "Ferit umumnya berupa oksida isolator/semikonduktor, bukan logam berlektron bebas.",
      E: "Ferit memiliki suhu Curie yang tinggi (ratusan derajat Celsius), bukan nol."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Feromagnetisme dalam logam",
    q: "Momen magnet per atom besi ($\\approx 2,2\\mu_B$) bukan bilangan bulat. Hal ini paling tepat dijelaskan oleh …",
    ops: [
      "model ion terlokalisasi murni",
      "diamagnetisme Langevin",
      "model pita (elektron itinerant): pita $d$ terbelah menjadi sub-pita $\\text{spin}\\uparrow$ dan $\\text{spin}\\downarrow$ yang terisi tidak seimbang",
      "hukum Curie",
      "efek Hall"
    ],
    ans: 2,
    whyRight: "Dalam logam transisi seperti Fe, elektron $3d$ bersifat terdelokalisasi (itinerant) membentuk pita energi. Interaksi pertukaran membelah pita $3d$ menjadi sub-pita $\\text{spin}\\uparrow$ dan $\\text{spin}\\downarrow$ hingga energi Fermi yang sama, menghasilkan selisih pengisian pecahan ($\\approx 2{,}2\\mu_B$/atom).",
    whyWrong: {
      A: "Model ion terlokalisasi murni hanya menghasilkan bilangan bulat Bohr magneton (atau kelipatan faktor-$g$ ion terisolasi).",
      B: "Diamagnetisme Langevin menghasilkan efek yang sangat lemah dan negatif, tidak menjelaskan feromagnetisme Fe.",
      D: "Hukum Curie berlaku untuk paramagnet, bukan feromagnetisme logam pada suhu kamar.",
      E: "Efek Hall adalah fenomena transpor dalam medan magnet, bukan asal-usul momen magnet intrinsik Fe."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Domain feromagnetik",
    q: "Bahan feromagnetik terbagi menjadi domain-domain magnetik terutama untuk …",
    ops: [
      "meningkatkan energi magnetostatik",
      "meminimalkan energi total, terutama energi magnetostatik (medan bocor) bahan",
      "menghilangkan interaksi pertukaran",
      "mengubah bahan menjadi paramagnetik",
      "menaikkan suhu Curie"
    ],
    ans: 1,
    whyRight: "Kristal berdomain tunggal memiliki medan magnet luar (medan bocor) yang menyimpan energi magnetostatik sangat besar. Dengan terbagi menjadi domain-domain berarah berbeda, medan bocor dan energi total sistem diminimalkan.",
    whyWrong: {
      A: "Pembentukan domain justru menurunkan energi magnetostatik secara drastis, bukan meningkatkannya.",
      C: "Interaksi pertukaran tetap sangat kuat di dalam setiap domain (dan di dinding domain).",
      D: "Masing-masing domain tetap termagnetisasi penuh (feromagnetik) di bawah $T_C$.",
      E: "Suhu Curie $T_C$ ditentukan oleh kekuatan interaksi pertukaran atomik, bukan oleh ukuran/jumlah domain."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Domain feromagnetik",
    fig: 59,
    q: "Gambar menunjukkan tiga konfigurasi domain dalam kristal feromagnetik (garis putus-putus = medan bocor). Konfigurasi dengan energi magnetostatik paling kecil adalah …",
    ops: [
      "(1), karena hanya terdiri atas satu domain",
      "(2), karena terdapat dua domain antiparalel",
      "(3), karena domain penutup membuat fluks magnet tertutup di dalam bahan",
      "(1) dan (2) sama kecilnya",
      "ketiganya sama besar"
    ],
    ans: 2,
    whyRight: "Pada konfigurasi (3), domain penutup (*closure domains*) mengarahkan fluks magnet berputar tertutup di dalam kristal sehingga hampir tidak ada medan bocor di luar bahan dan energi magnetostatiknya paling kecil.",
    whyWrong: {
      A: "Konfigurasi (1) memiliki satu domain yang menghasilkan medan bocor terluas dan energi magnetostatik paling besar.",
      B: "Konfigurasi (2) memang memperkecil medan bocor dibanding (1), tetapi masih ada medan bocor di ujung atas dan bawah.",
      D: "Energi magnetostatik (1) jauh lebih besar daripada (2).",
      E: "Ketiganya memiliki distribusi medan luar yang berbeda jauh."
    }
  },
  {
    bab: 4, tag: "Bab 4 · Domain feromagnetik",
    fig: 60,
    q: "Gambar menunjukkan kurva histeresis $B\\text{–}H$ dua bahan feromagnetik, A dan B. Pemilihan bahan yang tepat adalah …",
    ops: [
      "A untuk magnet permanen, B untuk inti transformator",
      "B untuk magnet permanen, A untuk inti transformator",
      "keduanya cocok untuk magnet permanen",
      "keduanya cocok untuk inti transformator",
      "A dan B sama-sama bahan paramagnetik"
    ],
    ans: 1,
    whyRight: "Bahan B memiliki kurva histeresis lebar dengan koersivitas dan remanensi besar (magnet keras) sehingga cocok untuk magnet permanen. Bahan A memiliki kurva sempit dengan rugi histeresis kecil (magnet lunak) sehingga cocok untuk inti transformator.",
    whyWrong: {
      A: "Terbalik; jika A dipakai untuk magnet permanen, magnetisasinya mudah hilang karena koersivitasnya kecil; jika B dipakai untuk transformator, rugi panas histeresisnya sangat besar.",
      C: "Bahan A terlalu mudah didemagnetisasi untuk dijadikan magnet permanen.",
      D: "Bahan B memiliki luas loop histeresis besar sehingga akan memboroskan energi sebagai panas pada transformator AC.",
      E: "Bahan paramagnetik tidak memiliki kurva histeresis; kedua kurva jelas milik bahan feromagnetik."
    }
  }
];
