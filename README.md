# NFC Bridge — Sitio oficial de descargas (GitHub Pages)

Página estática ligera para descargar la última versión publicada en GitHub Releases de:

- **NFC Bridge Sync** (`HectorZaGa/nfc-bridge-windows`)
- **NFC Bridge Tools** (`HectorZaGa/nfc-bridge-windows`)
- **NFC Bridge Driver** (`HectorZaGa/nfc-bridge-driver`)
- **NFC Bridge Lite (Android APK)** (`HectorZaGa/nfc-bridge-android`)
- **NFC Bridge Tools (Android APK)** (`HectorZaGa/nfc-bridge-android`)

## Cómo publicarla en GitHub Pages

1. Crea un repositorio en GitHub llamado `nfc-bridge` (por ejemplo `https://github.com/HectorZaGa/nfc-bridge`).
2. Inicializa Git dentro de esta carpeta (`nfc-bridge`) y sube el contenido a `main`:
   ```powershell
   cd "E:\Github\NFC Bridge\nfc-bridge"
   git init -b main
   git add .
   git commit -m "feat: initial NFC Bridge downloads site"
   git remote add origin https://github.com/HectorZaGa/nfc-bridge.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
4. Quedará publicada en `https://hectorzaga.github.io/nfc-bridge/`.

## Funcionamiento

- Consulta la API pública de GitHub Releases directamente desde el navegador (`sessionStorage` con caché de 5 minutos para no agotar el límite de 60 req/h por IP).
- Detecta automáticamente Windows (`x64`, `ARM64`, `x86`) o Android para ofrecer la descarga recomendada arriba y en cada tarjeta.
- Permite incluir **pre-releases** (`-dev`) con el botón superior y consultar todas las variantes y hashes `SHA-256` en un cuadro modal nativo.
