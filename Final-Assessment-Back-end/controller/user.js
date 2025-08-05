const {Pool } = require('pg');
const config = require('dotenv').config;
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');



config();


const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'fproject',
    password: 'NcbsAbtlo4',
    port: 5432,
})


async function createUser(req, res) {
    try {
        const { username,  email, password } = req.body;

       

        if (error) {
            const message = error.details[0].message;
            const err = new Error(message);
            err.statusCode = 400;
            throw err;
        }

        let repeatuser = await pool.query('SELECT * FROM userDB WHERE ' + 'emailaddress ==' + email)

        if (repeatuser) throw new Error('user already exist');

        const saltRound = 10;
        const salt = await bcrypt.genSalt(saltRound);
        const hashedPassword = await bcrypt.hash(password, salt);
        const userID = Math.random().toString(16).slice(2);
        
       
        const usercreated = await pool.query('INSERT INTO userDB(username, emailaddress, id, pword) VALUES (' + username, email, userID, hashedPassword + ')' );


        res.json({
            message: 'user created successfully',
            succeeded: true,
            data: usercreated,
        });
    } catch (error) {
        const message = error?.message;
        const statusCode = error?.statusCode;
        res.status(statusCode ?? 400).json({
            message,
            succeeded: false,
            data: null,
        });
    }
}

async function loginUser(req, res) {

    try {
        const { email, password } = req.body;



        const user = await pool.query('SELECT * FROM userDB WHERE emailaddress==' +email);

        if (!user) throw new Error('user not found');

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) throw new Error('invalid password');

       

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.json({
            message: 'login successful',
            succeeded: true,
            data: { user, token },
        });
    } catch (error) {
        const message = error?.message;
        const statusCode = error?.statusCode;
        res.status(statusCode ?? 400).json({
            message,
            succeeded: false,
            data: null,
        });
    }
}

async function getUser(req, res) {
    try {
        const userId = req.params.id;

        const user = await pool.query('SELECT * FROM userDB WHERE id===' + userId)
        if (!user) throw new Error('user not found');
        res.json({
            message: 'user retrieved successfully',
            succeeded: true,
            data: user,
        });
    } catch (error) {
        const message = error?.message;
        const statusCode = error?.statusCode;
        res.status(statusCode ?? 400).json({
            message,
            succeeded: false,
            data: null,
        });
    }
}


async function deleteUser(req, res) {
    try {
        const userId = req.user.id;

        const user = await pool.query('DELETE FROM userDB where id===' + userId);
        if (!user) throw new Error('user not found');
        res.json({
            message: 'user deleted successfully',
            succeeded: true,
            data: null,
        });
    } catch (error) {
        const message = error?.message;
        const statusCode = error?.statusCode;
        res.status(statusCode ?? 400).json({
            message,
            succeeded: false,
            data: null,
        });
    }
}
exports.createUser = createUser;
exports.loginUser = loginUser;
exports.getUser = getUser;
exports.deleteUser = deleteUser;
