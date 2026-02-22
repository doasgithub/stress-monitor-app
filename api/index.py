import os
import pickle
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

model = None
model_path = os.path.join(os.path.dirname(__file__), '..', 'model.pkl')

try:
    with open(model_path, 'rb') as f:
        model = pickle.load(f)
except Exception as e:
    print(f"Failed to load model from {model_path}: {e}")

@app.route('/api/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'Invalid JSON payload'}), 400

        hr = data.get('hr')
        gsr = data.get('gsr')
        temp = data.get('temp')
        
        if hr is None or gsr is None or temp is None:
            return jsonify({'error': 'Missing required fields: hr, gsr, temp'}), 400
        
        try:
            hr = float(hr)
            gsr = float(gsr)
            temp = float(temp)
        except ValueError:
            return jsonify({'error': 'Fields must be numeric'}), 400
        
        if model is None:
            return jsonify({'error': 'Model not loaded on server'}), 500

        features = np.array([[hr, gsr, temp]])
        prediction = model.predict(features)[0]
        
        status = "STRESSED 🔴" if prediction == 1 else "RELAXED 🟢"
        
        return jsonify({'status': status}), 200
        
    except Exception as e:
        return jsonify({'error': f'Internal server error: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(port=5328, debug=True)
