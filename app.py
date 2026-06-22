from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

# Use Audius Discovery Provider directly
AUDIUS_API = "https://discoveryprovider.audius.co"

@app.route('/search', methods=['GET'])
def search_audius():
    query = request.args.get('q')
    if not query:
        return jsonify({'error': 'Missing query parameter "q"'}), 400

    # Make request to Audius
    res = requests.get(f"{AUDIUS_API}/v1/tracks/search", params={'query': query, 'app_name': 'spotify-clone'})
    if res.status_code != 200:
        return jsonify({'error': 'Failed to fetch from Audius'}), 500

    data = res.json()
    tracks = []

    for item in data['data'][:5]:
        tracks.append({
            'name': item['title'],
            'artist': item['user']['name'],
            'image': item['artwork']['150x150'] if item['artwork'] else None,
            'stream_url': f"{AUDIUS_API}/v1/tracks/{item['id']}/stream",
            'audius_url': item['permalink']
        })

    return jsonify(tracks)

if __name__ == '__main__':
    app.run(debug=True)
