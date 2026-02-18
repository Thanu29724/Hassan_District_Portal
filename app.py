from flask import Flask, render_template, request, redirect, url_for, flash
import sqlite3
import os

app = Flask(__name__)
app.secret_key = 'hassan_district_secret_key'  # Required for flash messages

DB_NAME = 'database.db'

def init_db():
    """Initialize the database with the citizens table."""
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS citizens (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            address TEXT,
            taluk TEXT NOT NULL,
            remarks TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/taluks')
def taluks():
    return render_template('taluks.html')

@app.route('/tourist')
def tourist():
    return render_template('tourist.html')

@app.route('/transport')
def transport():
    return render_template('transport.html')

@app.route('/culture')
def culture():
    return render_template('culture.html')

@app.route('/map')
def map_page():
    return render_template('map.html')

@app.route('/faq')
def faq():
    return render_template('faq.html')

@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        name = request.form.get('name')
        email = request.form.get('email')
        phone = request.form.get('phone')
        address = request.form.get('address', '') # Address wasn't in the original form but requested in prompt. I will add it to the form update.
        taluk = request.form.get('taluk')
        remarks = request.form.get('remarks')

        if not name or not email or not phone or not taluk:
            flash('Please fill in all required fields.', 'error')
            return redirect(url_for('register'))

        try:
            conn = sqlite3.connect(DB_NAME)
            cursor = conn.cursor()
            cursor.execute('''
                INSERT INTO citizens (name, email, phone, address, taluk, remarks)
                VALUES (?, ?, ?, ?, ?, ?)
            ''', (name, email, phone, address, taluk, remarks))
            conn.commit()
            conn.close()
            flash('Registration successful! Thank you for registering.', 'success')
            return redirect(url_for('register'))
        except Exception as e:
            flash(f'An error occurred: {e}', 'error')
            return redirect(url_for('register'))

    return render_template('register.html')

@app.route('/admin')
def admin():
    try:
        conn = sqlite3.connect(DB_NAME)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM citizens ORDER BY created_at DESC')
        citizens = cursor.fetchall()
        conn.close()
        return render_template('admin.html', citizens=citizens)
    except Exception as e:
        return f"Database error: {e}"

if __name__ == '__main__':
    init_db()
    app.run(debug=True)
