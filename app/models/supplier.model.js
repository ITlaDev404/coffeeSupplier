const mariadb = require("mariadb");
const dbConfig = require("../config/config");

const pool = mariadb.createPool({
    host: dbConfig.APP_DB_HOST,
    user: dbConfig.APP_DB_USER,
    password: dbConfig.APP_DB_PASSWORD,
    database: dbConfig.APP_DB_NAME,
    connectionLimit: 5
});

const Supplier = function (supplier) {
    this.id = supplier.id;
    this.name = supplier.name;
    this.address = supplier.address;
    this.city = supplier.city;
    this.state = supplier.state;
    this.email = supplier.email;
    this.phone = supplier.phone;
};

Supplier.create = async (newSupplier, result) => {
    try {
        const conn = await pool.getConnection();
        const res = await conn.query("INSERT INTO suppliers SET ?", newSupplier);
        conn.release();
        result(null, { id: res.insertId, ...newSupplier });
    } catch (err) {
        result(err, null);
    }
};

Supplier.getAll = async result => {
    try {
        const conn = await pool.getConnection();
        const res = await conn.query("SELECT * FROM suppliers");
        conn.release();
        result(null, res);
    } catch (err) {
        result(err, null);
    }
};

Supplier.findById = async (supplierId, result) => {
    try {
        const conn = await pool.getConnection();
        const res = await conn.query("SELECT * FROM suppliers WHERE id = ?", [supplierId]);
        conn.release();
        if (res.length) {
            result(null, res[0]);
        } else {
            result({ kind: "not_found" }, null);
        }
    } catch (err) {
        result(err, null);
    }
};

Supplier.updateById = async (id, supplier, result) => {
    try {
        const conn = await pool.getConnection();
        const res = await conn.query(
            "UPDATE suppliers SET name = ?, city = ?, address = ?, email = ?, phone = ?, state = ? WHERE id = ?",
            [supplier.name, supplier.city, supplier.address, supplier.email, supplier.phone, supplier.state, id]
        );
        conn.release();
        if (res.affectedRows === 0) {
            result({ kind: "not_found" }, null);
        } else {
            result(null, { id: id, ...supplier });
        }
    } catch (err) {
        result(err, null);
    }
};

Supplier.delete = async (id, result) => {
    try {
        const conn = await pool.getConnection();
        const res = await conn.query("DELETE FROM suppliers WHERE id = ?", [id]);
        conn.release();
        if (res.affectedRows === 0) {
            result({ kind: "not_found" }, null);
        } else {
            result(null, res);
        }
    } catch (err) {
        result(err, null);
    }
};

Supplier.removeAll = async result => {
    try {
        const conn = await pool.getConnection();
        const res = await conn.query("DELETE FROM suppliers");
        conn.release();
        result(null, res);
    } catch (err) {
        result(err, null);
    }
};

module.exports = Supplier;
