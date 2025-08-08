from flask import Flask, jsonify, request
import mysql.connector
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="temp_pass",
    database="experience_assets"
)
cursor = db.cursor(dictionary=True)

@app.route('/api/inventory')
def get_inventory():
    company = request.args.get('company')
    if company:
        cursor.execute("SELECT * FROM inventory WHERE company = %s", (company,))
    else:
        cursor.execute("SELECT * FROM inventory")
    items = cursor.fetchall()
    return jsonify(items)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
