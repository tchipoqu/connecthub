from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

users = {}
posts = []
messages = []

@app.route("/signup", methods=["POST"])
def signup():
    data = request.json
    username = data["username"]
    password = data["password"]

    if username in users:
        return jsonify({"message": "User already exists"}), 400

    users[username] = {
        "password": password,
        "profile": "",
        "connections": []
    }

    return jsonify({"message": "Account created successfully!"})


@app.route("/login", methods=["POST"])
def login():
    data = request.json
    username = data["username"]
    password = data["password"]

    if username in users and users[username]["password"] == password:
        return jsonify({"message": "Login successful!", "username": username})

    return jsonify({"message": "Invalid login"}), 401


@app.route("/profile", methods=["POST"])
def profile():
    data = request.json
    username = data["username"]
    profile_text = data["profile"]

    users[username]["profile"] = profile_text

    return jsonify({"message": "Profile updated!"})


@app.route("/users", methods=["GET"])
def get_users():
    return jsonify(users)


@app.route("/post", methods=["POST"])
def post():
    data = request.json
    posts.append({
        "username": data["username"],
        "text": data["text"]
    })
    return jsonify({"message": "Post shared!"})


@app.route("/posts", methods=["GET"])
def get_posts():
    return jsonify(posts)


@app.route("/message", methods=["POST"])
def message():
    data = request.json
    messages.append({
        "from": data["from"],
        "to": data["to"],
        "text": data["text"]
    })
    return jsonify({"message": "Message sent!"})


@app.route("/messages", methods=["GET"])
def get_messages():
    return jsonify(messages)


if __name__ == "__main__":
    app.run(debug=True)