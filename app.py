from flask import Flask, render_template

app = Flask(__name__)

SISTER_NAME = "vrunda"
BROTHER_NAME = "Your Brother"


@app.route("/")
def home():
    return render_template(
        "index.html",
        sister_name=SISTER_NAME,
        brother_name=BROTHER_NAME
    )


if __name__ == "__main__":
    app.run(debug=True)