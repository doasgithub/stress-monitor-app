from http.server import BaseHTTPRequestHandler
import json
import numpy as np
import pickle
import os

# Load model globally to cache between invocations in serverless environment
model = None
model_path = os.path.join(os.path.dirname(__file__), '..', 'model.pkl')

try:
    with open(model_path, 'rb') as f:
        model = pickle.load(f)
except Exception as e:
    print(f"Failed to load model from {model_path}: {e}")

class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data)
            except json.JSONDecodeError:
                self.send_error_response(400, 'Invalid JSON payload')
                return

            hr = data.get('hr')
            gsr = data.get('gsr')
            temp = data.get('temp')
            
            if hr is None or gsr is None or temp is None:
                self.send_error_response(400, 'Missing required fields: hr, gsr, temp')
                return
            
            try:
                hr = float(hr)
                gsr = float(gsr)
                temp = float(temp)
            except ValueError:
                self.send_error_response(400, 'Fields must be numeric')
                return
            
            if model is None:
                self.send_error_response(500, 'Model not loaded on server')
                return

            # Prepare features. Random Forest expects 2D array: [[hr, gsr, temp]]
            features = np.array([[hr, gsr, temp]])
            prediction = model.predict(features)[0]
            
            # Label 1 mapping to Stressed, Label 0 mapping to Relaxed
            status = "STRESSED 🔴" if prediction == 1 else "RELAXED 🟢"
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({'status': status}).encode('utf-8'))
            
        except Exception as e:
            self.send_error_response(500, f'Internal server error: {str(e)}')

    def send_error_response(self, status_code, message):
        self.send_response(status_code)
        self.send_header('Content-type', 'application/json')
        self.end_headers()
        self.wfile.write(json.dumps({'error': message}).encode('utf-8'))
