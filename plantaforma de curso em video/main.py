from flask import Flask , render_template , request , redirect
from flask_socketio import SocketIO , emit
import os
import mysql

app = Flask(__name__)
IO = SocketIO(app)


@app.route("/")
def inicio():
    return redirect("home")

@app.route("/home")
def home():
    return render_template("admin.html")

if __name__ == "__main__":
    app.run(debug=True)