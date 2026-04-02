from flask import Flask, render_template, request, redirect, session

app = Flask(__name__)
app.secret_key = "secret"

@app.route('/')
def step1():
    return render_template('step1.html')

@app.route('/step2', methods=['POST'])
def step2():
    session['personal'] = request.form.to_dict()
    return render_template('step2.html')

@app.route('/step3', methods=['POST'])
def step3():
    session['education'] = request.form.to_dict()
    return render_template('step3.html')

@app.route('/step4', methods=['POST'])
def step4():
    session['experience'] = request.form.to_dict()
    return render_template('step4.html')

@app.route('/resume', methods=['POST'])
def resume():
    session['projects'] = request.form.to_dict()
    return render_template('resume.html',
        personal=session.get('personal'),
        education=session.get('education'),
        experience=session.get('experience'),
        projects=session.get('projects')
    )

if __name__ == "__main__":
    app.run(debug=True)