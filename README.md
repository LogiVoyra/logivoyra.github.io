# LogiVoyra Academy website

Static English-language website. No build step, backend, or framework is needed.

## Open or publish
Open `index.html` in a browser after extracting the ZIP, or serve this folder using a static hosting service. For a local server, run `python -m http.server 8000` in the folder and visit `http://localhost:8000`. Keep the `assets` directory and JS/CSS files alongside the HTML. Google Fonts is optional; system fallback fonts work offline.

## Edit
- `index.html`: section copy, navigation, SEO metadata and photograph captions.
- `styles.css`: palette, layout, typography and responsive design.
- `config.js`: authorized contact and official verification fields.
- `assets/`: optimized WebP photographs from the supplied original materials.

## Official verification
The site starts with a clearly marked pending state. After the company owner approves the statement and supplies a signed PDF, put that PDF in a `documents` folder, enter the authorized owner name, position, date, statement, business contact and relative PDF path in `config.js`, and only then set `approved` to `true`. The PDF link activates only when these fields are supplied. Signature/stamp information must reflect the actual signed PDF. Verify the PDF link after deployment. The configuration does not independently authenticate any document or endorsement.

## Publication checklist
- Obtain authorization from everyone pictured or their appropriate parent/guardian where needed, and from the organizations for any material requiring permission. Authorization was not independently confirmed; this is an unpublished draft.
- Review every photo at full size for personal information, registration plates, documents, and other confidential material. The office documents/screen have been obscured and the truck plate masked; sensitive source document close-ups were not included.
- Replace the small logo cropped from the supplied laptop photograph with the official high-resolution logo file if available.
- Confirm the stated impact figures (five schools, approximately 600–700 students) and wording with the founder before publication; supplied figures were not independently audited.
- Add only authorized public contact information and approved verification materials. No formal ABADA partnership, sponsorship or accreditation is claimed.

## Image provenance
School PDF (`pdf24_преобразованный.pdf`): pages 38 (hero), 1 (group), 17 (guidance), 7 (classroom), 24 (student work), 28 (calculation).
Industry PDF (`Logistics .pdf`): pages 22 (office), 3 (truck), 1 (cab).
ABADA/office original photos: 1000145213 (ABADA project), 1000145203 (handshake), 1000145211 (founder and logo crop).
All site photographs are derived from the provided materials; no stock or generated photos. The original PDFs and unselected photos are not included in this website package.
