from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
import jwt
import datetime
from functools import wraps
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.config['SECRET_KEY'] = 'ganti-dengan-kunci-rahasia-aman'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)


class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password_hash = db.Column(db.String(200), nullable=False)


class Karyawan(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    nip = db.Column(db.String(20), unique=True, nullable=False)
    nama = db.Column(db.String(120), nullable=False)
    jabatan = db.Column(db.String(100), nullable=False)
    gaji_pokok = db.Column(db.Integer, nullable=False)
    tunjangan = db.Column(db.Integer, default=0)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)

    @property
    def total_gaji(self):
        return self.gaji_pokok + self.tunjangan


def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        if 'Authorization' in request.headers:
            parts = request.headers['Authorization'].split()
            if len(parts) == 2 and parts[0] == 'Bearer':
                token = parts[1]
        if not token:
            return jsonify({'message': 'token dibutuhkan'}), 401
        try:
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=['HS256'])
            current_user = User.query.get(data['user_id'])
        except Exception:
            return jsonify({'message': 'token tidak valid'}), 401
        return f(current_user, *args, **kwargs)
    return decorated


@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    if not data or not data.get('username') or not data.get('password'):
        return jsonify({'message': 'username dan password dibutuhkan'}), 400
    if User.query.filter_by(username=data['username']).first():
        return jsonify({'message': 'username sudah terdaftar'}), 400
    user = User(
        username=data['username'],
        password_hash=generate_password_hash(data['password'])
    )
    db.session.add(user)
    db.session.commit()
    return jsonify({'message': 'registrasi berhasil'}), 201


@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(username=data.get('username')).first()
    if not user or not check_password_hash(user.password_hash, data.get('password', '')):
        return jsonify({'message': 'username atau password salah'}), 401
    token = jwt.encode({
        'user_id': user.id,
        'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
    }, app.config['SECRET_KEY'], algorithm='HS256')
    return jsonify({'token': token})


@app.route('/karyawan', methods=['GET'])
@token_required
def get_karyawan(current_user):
    daftar = Karyawan.query.filter_by(user_id=current_user.id).all()
    return jsonify([{
        'id': k.id,
        'nip': k.nip,
        'nama': k.nama,
        'jabatan': k.jabatan,
        'gaji_pokok': k.gaji_pokok,
        'tunjangan': k.tunjangan,
        'total_gaji': k.total_gaji
    } for k in daftar])


@app.route('/karyawan', methods=['POST'])
@token_required
def post_karyawan(current_user):
    data = request.get_json()
    if not data or not data.get('nip') or not data.get('nama') or not data.get('jabatan') or not data.get('gaji_pokok'):
        return jsonify({'message': 'nip, nama, jabatan, dan gaji_pokok dibutuhkan'}), 400
    if Karyawan.query.filter_by(nip=data['nip']).first():
        return jsonify({'message': 'nip sudah terdaftar'}), 400
    karyawan = Karyawan(
        nip=data['nip'],
        nama=data['nama'],
        jabatan=data['jabatan'],
        gaji_pokok=int(data['gaji_pokok']),
        tunjangan=int(data.get('tunjangan', 0)),
        user_id=current_user.id
    )
    db.session.add(karyawan)
    db.session.commit()
    return jsonify({'message': 'karyawan ditambahkan', 'id': karyawan.id}), 201


@app.route('/karyawan/<int:karyawan_id>', methods=['GET'])
@token_required
def get_karyawan_by_id(current_user, karyawan_id):
    k = Karyawan.query.filter_by(id=karyawan_id, user_id=current_user.id).first()
    if not k:
        return jsonify({'message': 'karyawan tidak ditemukan'}), 404
    return jsonify({
        'id': k.id,
        'nip': k.nip,
        'nama': k.nama,
        'jabatan': k.jabatan,
        'gaji_pokok': k.gaji_pokok,
        'tunjangan': k.tunjangan,
        'total_gaji': k.total_gaji
    })


@app.route('/karyawan/<int:karyawan_id>', methods=['PUT'])
@token_required
def put_karyawan(current_user, karyawan_id):
    k = Karyawan.query.filter_by(id=karyawan_id, user_id=current_user.id).first()
    if not k:
        return jsonify({'message': 'karyawan tidak ditemukan'}), 404
    data = request.get_json()
    if data.get('nip'):
        k.nip = data['nip']
    k.nama = data.get('nama', k.nama)
    k.jabatan = data.get('jabatan', k.jabatan)
    if data.get('gaji_pokok') is not None:
        k.gaji_pokok = int(data['gaji_pokok'])
    if data.get('tunjangan') is not None:
        k.tunjangan = int(data['tunjangan'])
    db.session.commit()
    return jsonify({'message': 'karyawan diperbarui'})


@app.route('/karyawan/<int:karyawan_id>', methods=['DELETE'])
@token_required
def delete_karyawan(current_user, karyawan_id):
    k = Karyawan.query.filter_by(id=karyawan_id, user_id=current_user.id).first()
    if not k:
        return jsonify({'message': 'karyawan tidak ditemukan'}), 404
    db.session.delete(k)
    db.session.commit()
    return jsonify({'message': 'karyawan dihapus'})


with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(debug=True)
