# Dashboard de ventas: Excel en Google Drive + HTML en Vercel

Este proyecto permite:

- Guardar los Excel/CSV en Google Drive.
- Publicar el dashboard HTML en Vercel.
- Leer los Excel desde internet usando Google Apps Script como puente.
- Mantener el token y la URL de Apps Script ocultos en variables de entorno de Vercel.

## 1. Estructura recomendada en Google Drive

Crea una carpeta raíz, por ejemplo:

```text
Dashboard_Ventas/
  2026-05-01/
    ventas.xlsx
  2026-05-02/
    ventas.xlsx
  2026-05-03/
    ventas.xlsx
```

También puedes poner varios archivos por día. El sistema lee subcarpetas de forma recursiva.

## 2. Configurar Google Apps Script

1. Entra a https://script.new
2. Crea un proyecto llamado `Dashboard Ventas API`.
3. Pega el contenido de `google-apps-script/Code.gs`.
4. Cambia estas dos líneas:

```javascript
const ROOT_FOLDER_ID = 'PEGA_AQUI_EL_ID_DE_LA_CARPETA_DE_GOOGLE_DRIVE';
const ACCESS_TOKEN = 'CAMBIA_ESTE_TOKEN_LARGO';
```

El `ROOT_FOLDER_ID` se obtiene desde la URL de la carpeta de Google Drive.

Ejemplo:

```text
https://drive.google.com/drive/folders/1ABCDEF123456789
```

El ID sería:

```text
1ABCDEF123456789
```

5. Activa el servicio avanzado:
   - En Apps Script, abre **Servicios**.
   - Presiona **+**.
   - Busca **Drive API**.
   - Agrégalo.

6. Publica como aplicación web:
   - **Implementar** > **Nueva implementación**.
   - Tipo: **Aplicación web**.
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier usuario con el enlace**.
   - Copia la URL de la aplicación web.

## 3. Configurar Vercel

Sube este proyecto a GitHub y luego impórtalo en Vercel, o usa Vercel CLI.

En Vercel agrega estas variables de entorno:

```text
APPS_SCRIPT_URL=https://script.google.com/macros/s/xxxxxxxxxxxxxxxx/exec
APPS_SCRIPT_TOKEN=el_mismo_token_que_colocaste_en_Code.gs
```

Luego despliega el proyecto.

## 4. Uso

1. Sube tus Excel a Google Drive.
2. Abre el dashboard en Vercel.
3. Presiona **Actualizar desde Google Drive**.

## Notas importantes

- Si agregas muchos Excel, la primera carga puede tardar porque Apps Script convierte temporalmente los Excel a Google Sheets para leerlos.
- El resultado se cachea 5 minutos en Apps Script.
- Para forzar lectura nueva, usa el botón **Actualizar desde Google Drive**.
- Si quieres más velocidad, puedes subir los archivos como Google Sheets en vez de Excel.
