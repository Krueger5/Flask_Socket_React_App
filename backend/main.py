import cowsay

cowsay.stegosaurus("Server Online!")

from flask import Flask, request
from flask_socketio import SocketIO, emit
from flask_cors import CORS

app = Flask(__name__)
# CORS(app, resources={r"/*": {"origins": "*"}})
socketio = SocketIO(app, cors_allowed_origins="*")

@app.route("/")
def index():
	return ("Index Page")

@socketio.on("connect")
def connect():
	print(f"User {request.sid} connected")
	emit("data", {'data': f"Youre connected ({request.sid})"})
	emit("data", {'BData': f"User {request.sid} connected"}, broadcast=True)

@socketio.on("disconnect")
def disconnect():
	print(f"User {request.sid} disconnected")
	emit("data", {'BData': f"User {request.sid} disconnected"}, broadcast=True)

if __name__ == "__main__":
	socketio.run(app, debug=True, port=5001)

