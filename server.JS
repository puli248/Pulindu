require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const crypto = require('crypto');
const bcrypt = require('bcrypt');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'pb_store',
    waitForConnections: true,
    connectionLimit: 10,
}).promise();

// ── Helper function to generate order reference ─────────────────
function generateOrderRef(orderId) {
    return 'PB' + orderId.toString().padStart(8, '0');
}

// ── LOGIN endpoint ─────────────────────────────────────────────
app.post('/api/login', async(req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password required' });
    }

    try {
        const [rows] = await db.query(
            'SELECT user_id, email, first_name, last_name, password_hash, role FROM users WHERE email = ?', [email]
        );

        if (rows.length === 0) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const user = rows[0];

        // Verify password using bcrypt
        const isValid = await bcrypt.compare(password, user.password_hash);

        if (!isValid) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Generate session token
        const token = crypto.randomBytes(32).toString('hex');
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);

        // Store session in user_sessions table
        await db.query(
            'INSERT INTO user_sessions (user_id, token, created_at, expires_at) VALUES (?, ?, NOW(), ?)', [user.user_id, token, expiresAt]
        );

        res.json({
            success: true,
            token,
            user: {
                id: user.user_id,
                email: user.email,
                firstName: user.first_name,
                lastName: user.last_name,
                role: user.role
            }
        });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

// ── REGISTER endpoint ──────────────────────────────────────────
app.post('/api/register', async(req, res) => {
    const { email, password, firstName, lastName, phone } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password required' });
    }

    if (password.length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const [result] = await db.query(
            `INSERT INTO users (email, password_hash, first_name, last_name, phone, role, created_at) 
             VALUES (?, ?, ?, ?, ?, 'customer', NOW())`, [email, hashedPassword, firstName || '', lastName || '', phone || null]
        );

        const token = crypto.randomBytes(32).toString('hex');
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);

        await db.query(
            'INSERT INTO user_sessions (user_id, token, created_at, expires_at) VALUES (?, ?, NOW(), ?)', [result.insertId, token, expiresAt]
        );

        res.json({
            success: true,
            token,
            user: {
                id: result.insertId,
                email: email,
                firstName: firstName || '',
                lastName: lastName || '',
                role: 'customer'
            }
        });
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            res.status(400).json({ error: 'Email already exists' });
        } else {
            console.error('Register error:', err);
            res.status(500).json({ error: 'Server error' });
        }
    }
});

// ── LOGOUT endpoint ────────────────────────────────────────────
app.post('/api/logout', async(req, res) => {
    const { token } = req.body;

    if (token) {
        await db.query('DELETE FROM user_sessions WHERE token = ?', [token]);
    }

    res.json({ success: true, message: 'Logged out successfully' });
});

// ── VERIFY token endpoint ──────────────────────────────────────
app.post('/api/verify', async(req, res) => {
    const { token } = req.body;

    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }

    try {
        const [rows] = await db.query(
            `SELECT s.*, u.user_id, u.email, u.first_name, u.last_name, u.role 
             FROM user_sessions s
             JOIN users u ON s.user_id = u.user_id
             WHERE s.token = ? AND s.expires_at > NOW()`, [token]
        );

        if (rows.length === 0) {
            return res.status(401).json({ error: 'Invalid or expired token' });
        }

        res.json({
            valid: true,
            user: {
                id: rows[0].user_id,
                email: rows[0].email,
                firstName: rows[0].first_name,
                lastName: rows[0].last_name,
                role: rows[0].role
            }
        });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// ── Get all products (FROM DATABASE) ─────────────────────────
app.get('/api/products', async(req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.*, c.name AS category_name
            FROM products p
            JOIN categories c ON p.category_id = c.category_id
            WHERE p.is_active = 1
        `);

        // Transform to frontend-friendly format
        const products = rows.map(p => ({
            id: p.product_id,
            name: p.name,
            category: p.category_name,
            price: parseFloat(p.price),
            originalPrice: null,
            rating: 4.5,
            reviews: 0,
            stock: p.stock || 0,
            isNew: false,
            isSale: false,
            badge: '',
            description: p.description,
            image: p.image_url || 'https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&q=80',
            gallery: p.image_url ? [p.image_url] : ['https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&q=80'],
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['Black', 'White']
        }));

        console.log(`✓ Returning ${products.length} products from database`);
        res.json(products);
    } catch (err) {
        console.error('Products error:', err);
        res.status(500).json({ error: err.message });
    }
});

// ── Get single product from database ─────────────────────────
app.get('/api/products/:id', async(req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.*, c.name AS category_name
            FROM products p
            JOIN categories c ON p.category_id = c.category_id
            WHERE p.product_id = ?
        `, [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }

        const p = rows[0];
        const product = {
            id: p.product_id,
            name: p.name,
            category: p.category_name,
            price: parseFloat(p.price),
            originalPrice: null,
            rating: 4.5,
            reviews: 0,
            stock: p.stock || 0,
            isNew: false,
            isSale: false,
            badge: '',
            description: p.description,
            image: p.image_url,
            gallery: p.image_url ? [p.image_url] : [],
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['Black', 'White']
        };

        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ── Place order ───────────────────────────────────────────────
app.post('/api/orders', async(req, res) => {
    const { customer, items, subtotal, shipping, total } = req.body;

    if (!items || items.length === 0) {
        return res.status(400).json({ error: 'No items in order.' });
    }

    if (!customer || !customer.email) {
        return res.status(400).json({ error: 'Customer information required.' });
    }

    const conn = await db.getConnection();
    try {
        await conn.beginTransaction();

        // Find or create user
        let userId = null;
        const [existingUser] = await conn.query(
            'SELECT user_id FROM users WHERE email = ?', [customer.email]
        );

        if (existingUser.length > 0) {
            userId = existingUser[0].user_id;
        } else {
            const [userResult] = await conn.query(
                `INSERT INTO users (email, first_name, last_name, phone, role, created_at) 
                 VALUES (?, ?, ?, ?, 'customer', NOW())`, [customer.email, customer.firstName || '', customer.lastName || '', customer.phone || null]
            );
            userId = userResult.insertId;
        }

        // Create address if provided
        let addressId = null;
        if (customer.address) {
            const [addressResult] = await conn.query(
                `INSERT INTO user_addresses (user_id, address_line, city, postal_code, country, created_at) 
                 VALUES (?, ?, ?, ?, 'Sri Lanka', NOW())`, [userId, customer.address, customer.city || '', customer.postcode || '']
            );
            addressId = addressResult.insertId;
        }

        const shippingAddress = `${customer.address || ''}, ${customer.city || ''}${customer.postcode ? ', ' + customer.postcode : ''}`.trim();

        // Insert order
        const [orderResult] = await conn.query(
            `INSERT INTO orders (user_id, address_id, subtotal, total_amount, payment_method, status, created_at, shipping_address)
             VALUES (?, ?, ?, ?, ?, 'pending', NOW(), ?)`, [userId, addressId, subtotal, total, customer.paymentMethod || 'cash_on_delivery', shippingAddress]
        );

        const orderId = orderResult.insertId;

        // Insert order items
        for (const item of items) {
            // Try to find existing product by ID or name
            let dbProductId = null;

            const [existingProduct] = await conn.query(
                'SELECT product_id, stock FROM products WHERE product_id = ? OR name = ?', [item.id, item.name]
            );

            if (existingProduct.length > 0) {
                dbProductId = existingProduct[0].product_id;
                // Update stock using the correct column name 'stock'
                await conn.query(
                    `UPDATE products SET stock = GREATEST(stock - ?, 0)
                     WHERE product_id = ?`, [item.quantity, dbProductId]
                );
            } else {
                // Product doesn't exist, insert it
                const [insertResult] = await conn.query(
                    `INSERT INTO products (name, price, description, stock, category_id, is_active, created_at) 
                     VALUES (?, ?, ?, ?, 1, 1, NOW())`, [item.name, item.price, item.description || '', item.quantity]
                );
                dbProductId = insertResult.insertId;
                console.log(`Created new product: ${item.name} with ID ${dbProductId}`);
            }

            // Insert into order_items
            await conn.query(
                `INSERT INTO order_items (order_id, product_id, product_name, quantity, unit_price)
                 VALUES (?, ?, ?, ?, ?)`, [orderId, dbProductId, item.name, item.quantity, item.price]
            );
        }

        await conn.commit();

        const ref = generateOrderRef(orderId);
        res.status(201).json({
            success: true,
            message: 'Order placed successfully.',
            order_id: orderId,
            ref
        });

    } catch (err) {
        await conn.rollback();
        console.error('Order error:', err);
        res.status(500).json({ error: err.message });
    } finally {
        conn.release();
    }
});

// ── Get user orders ───────────────────────────────────────────
app.get('/api/orders/user/:userId', async(req, res) => {
    try {
        const [orders] = await db.query(`
            SELECT o.*, 
                   (SELECT COUNT(*) FROM order_items WHERE order_id = o.order_id) as item_count
            FROM orders o
            WHERE o.user_id = ?
            ORDER BY o.created_at DESC
        `, [req.params.userId]);

        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ── Get order details with items ──────────────────────────────
app.get('/api/orders/:orderId', async(req, res) => {
    try {
        const [order] = await db.query(`
            SELECT o.*, 
                   u.first_name, u.last_name, u.email, u.phone,
                   a.address_line, a.city, a.postal_code
            FROM orders o
            JOIN users u ON o.user_id = u.user_id
            LEFT JOIN user_addresses a ON o.address_id = a.address_id
            WHERE o.order_id = ?
        `, [req.params.orderId]);

        if (order.length === 0) {
            return res.status(404).json({ error: 'Order not found' });
        }

        const [items] = await db.query(`
            SELECT oi.*
            FROM order_items oi
            WHERE oi.order_id = ?
        `, [req.params.orderId]);

        res.json({
            order: order[0],
            items: items
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ── Get user profile ──────────────────────────────────────────
app.get('/api/user/profile/:userId', async(req, res) => {
    try {
        const [user] = await db.query(
            'SELECT user_id, email, first_name, last_name, phone, role, created_at FROM users WHERE user_id = ?', [req.params.userId]
        );

        if (user.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        const [addresses] = await db.query(
            'SELECT * FROM user_addresses WHERE user_id = ? ORDER BY created_at DESC', [req.params.userId]
        );

        res.json({
            user: user[0],
            addresses: addresses
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ── Health check ──────────────────────────────────────────────
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, async() => {
    try {
        const [rows] = await db.query('SELECT COUNT(*) as count FROM products');
        console.log(`\n╔══════════════════════════════════════════════════════════╗`);
        console.log(`║              PB STORE SERVER IS RUNNING                  ║`);
        console.log(`╠══════════════════════════════════════════════════════════╣`);
        console.log(`║  🚀 Server: http://localhost:${PORT}                         ║`);
        console.log(`║  📦 Products in DB: ${rows[0].count}                         ║`);
        console.log(`╠══════════════════════════════════════════════════════════╣`);
        console.log(`║  📦 ENDPOINTS:                                           ║`);
        console.log(`║     POST /api/login        - User login                  ║`);
        console.log(`║     POST /api/register     - User registration          ║`);
        console.log(`║     POST /api/logout       - User logout                 ║`);
        console.log(`║     POST /api/verify       - Verify token                ║`);
        console.log(`║     GET  /api/products     - Get all products            ║`);
        console.log(`║     GET  /api/products/:id - Get single product          ║`);
        console.log(`║     POST /api/orders       - Place order                 ║`);
        console.log(`║     GET  /api/orders/user/:userId - Get user orders      ║`);
        console.log(`║     GET  /api/orders/:orderId - Get order details        ║`);
        console.log(`║     GET  /api/user/profile/:userId - Get user profile    ║`);
        console.log(`║     GET  /api/health       - Server health check         ║`);
        console.log(`╚══════════════════════════════════════════════════════════╝\n`);
    } catch (err) {
        console.log(`\n⚠️  Database connection error: ${err.message}`);
        console.log(`   Make sure MySQL is running and .env file is configured correctly\n`);
    }
});