<div align="center">

# QR Studio

**Turn any link, WiFi credential, email, or note into a crisp scannable QR code in seconds.**

Built with Python, Flask, and a custom botanical illustration interface by **[Bhavya Padaliya](https://github.com/bhavyapadaliya24)**.

[![Python](https://img.shields.io/badge/Python-3.10%2B-007d94?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.x-07232b?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![Vercel Ready](https://img.shields.io/badge/Vercel-Ready-f56876?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![GitHub](https://img.shields.io/badge/GitHub-bhavyapadaliya24-57e7dd?style=for-the-badge&logo=github&logoColor=07232b)](https://github.com/bhavyapadaliya24)

</div>

---

## Highlights

| Feature | What It Does |
| :--- | :--- |
| **In Memory QR Generation** | Renders PNG QR codes directly in memory with `io.BytesIO` and base64 data URIs so nothing is written to disk and repeat requests never serve stale cached images |
| **Quick Fill Chips** | One click presets populate the input field for **URL**, **Email**, **WiFi**, or **Message** formats |
| **Crisp PNG Download** | Client side canvas exporter adds a clean white quiet zone around the QR code (`qrcode.png`) so phones scan reliably |
| **Input Validation** | Rejects empty or whitespace only submissions cleanly and displays an inline alert banner |
| **Responsive UI** | Adapts smoothly across desktop, tablet, and compact mobile screens (`<= 400px`) |
| **Serverless Ready** | Preconfigured with `requirements.txt` and `vercel.json` for zero config deployment on Vercel |

---

## How It Works

```mermaid
flowchart LR
    A["User enters text or clicks a preset chip"] --> B["POST / with form field 'text'"]
    B --> C{"Non empty input?"}
    C -- "Yes" --> D["qrcode.make(text) saved to BytesIO"]
    D --> E["Base64 PNG data URI passed as qr_image"]
    E --> F["QR Card + Download PNG button"]
    C -- "No" --> G["Inline error banner rendered"]
```

---

## Supported Input Examples

Click any quick fill chip in the interface or type your own payload directly:

| Type | Example Payload | Use Case |
| :--- | :--- | :--- |
| **URL** | `https://github.com/bhavyapadaliya24` | Share websites, portfolios, or repositories |
| **Email** | `mailto:hello@example.com` | Open a pre addressed draft in mail apps |
| **WiFi** | `WIFI:T:WPA;S:MyNetwork;P:SecretPass;;` | Let guests join WiFi with a single camera scan |
| **Message** | `Hello from Bhavya Padaliya!` | Encode plain text notes, codes, or reminders |

> [!TIP]
> Downloaded PNG files automatically include a `20px` white quiet zone margin so QR scanners recognize the edges even on dark backgrounds or printed stickers.

---

## Project Structure

```text
qrcode-gen/
├── app.py                 # Flask entry point and base64 QR generator
├── requirements.txt       # Python dependencies (Flask + qrcode[pil])
├── vercel.json            # Vercel rewrite routing all requests to app.py
├── static/
│   ├── css/
│   │   └── style.css      # Teal & coral editorial UI + responsive breakpoints
│   └── js/
│       └── main.js        # Quick fill chips, input focus triggers, and PNG export
└── templates/
    └── index.html         # Jinja2 template wired to Flask routes & static assets
```

---

## Run Locally

1. **Clone the repository**

```bash
git clone https://github.com/bhavyapadaliya24/qrcode-gen.git
cd qrcode-gen
```

2. **Create a virtual environment (recommended)**

```bash
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Or on macOS / Linux:

```bash
source .venv/bin/activate
```

3. **Install dependencies**

```bash
pip install -r requirements.txt
```

4. **Start the Flask server**

```bash
python app.py
```

Visit `http://127.0.0.1:5000` in your browser.

---

## Deploy to Vercel

1. Push your repository to GitHub.
2. Open the [Vercel Dashboard](https://vercel.com/) and click **Add New Project**.
3. Select `bhavyapadaliya24/qrcode-gen` and keep the default settings.
4. Click **Deploy**!

> [!NOTE]
> `vercel.json` routes incoming traffic directly to `app.py`, and because QR generation runs completely in memory without writing files to `static/`, it works cleanly on Vercel's read only serverless filesystem.

---

<div align="center">

### Author

**Bhavya Padaliya**  
[github.com/bhavyapadaliya24](https://github.com/bhavyapadaliya24)

</div>
