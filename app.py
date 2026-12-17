import base64
import io
import qrcode
from flask import Flask, render_template, request

app = Flask(__name__)


@app.route('/', methods=['POST', 'GET'])
def index():
    qr_image = None
    text = ''
    error = None

    if request.method == 'POST':
        text = request.form.get('text', '').strip()
        if text:
            img = qrcode.make(text)
            buf = io.BytesIO()
            img.save(buf)
            encoded = base64.b64encode(buf.getvalue()).decode('ascii')
            qr_image = f'data:image/png;base64,{encoded}'
        else:
            error = 'Please enter some text or a link first.'

    return render_template('index.html', qr_image=qr_image, text=text, error=error)


if __name__ == '__main__':
    app.run(debug=True)
