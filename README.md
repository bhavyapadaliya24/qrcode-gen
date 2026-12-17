# QR Studio

A Flask web application for generating scannable QR codes from any URL, message, or WiFi credential, built by **Bhavya Padaliya**.

GitHub: https://github.com/bhavyapadaliya24

## Features

* Instant server side QR code generation in memory using Python `qrcode` and base64 data URIs (no temporary files written to disk)
* Clean `POST` form with quick fill templates for URLs, Email, WiFi, and text notes
* Client side PNG export with quiet zone padding for crisp downloads
* Responsive layout designed for desktop, tablet, and mobile viewports
* Ready for serverless deployment on Vercel

## Project Structure

```text
qrcode-gen/
├── app.py
├── requirements.txt
├── vercel.json
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
└── templates/
    └── index.html
```

## Local Setup

1. Clone the repository:

```bash
git clone https://github.com/bhavyapadaliya24/qrcode-gen.git
cd qrcode-gen
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Run the Flask development server:

```bash
python app.py
```

Open `http://127.0.0.1:5000` in your browser.

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repository into your Vercel dashboard.
3. Vercel detects `requirements.txt` and `vercel.json` automatically and deploys `app.py` with no extra configuration required.

## Author

**Bhavya Padaliya**  
GitHub: [@bhavyapadaliya24](https://github.com/bhavyapadaliya24)
