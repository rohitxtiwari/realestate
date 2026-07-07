// server.js
// Plain Node.js (no Express/frameworks) REST API for the Real Estate Property Portal.
// Run with: node server.js   (defaults to http://localhost:4000)

const http = require('http');
const crypto = require('crypto');
const { readTable, writeTable, nextId } = require('./db');

const PORT = process.env.PORT || 4000;

// ---------- helpers ----------

function sendJSON(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => (data += chunk));
    req.on('end', () => {
      if (!data) return resolve({});
      try {
        resolve(JSON.parse(data));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
  return { salt, hash };
}

function verifyPassword(password, salt, hash) {
  const check = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
  return check === hash;
}

// ---------- route handlers ----------

async function handleProperties(req, res, query) {
  let properties = readTable('properties');

  if (query.location) {
    const q = query.location.toLowerCase();
    properties = properties.filter(
      (p) =>
        p.city.toLowerCase().includes(q) ||
        p.state.toLowerCase().includes(q) ||
        p.locality.toLowerCase().includes(q)
    );
  }
  if (query.type) {
    properties = properties.filter((p) => p.type.toLowerCase() === query.type.toLowerCase());
  }
  if (query.listingType) {
    properties = properties.filter(
      (p) => p.listingType.toLowerCase() === query.listingType.toLowerCase()
    );
  }
  if (query.minPrice) {
    properties = properties.filter((p) => p.price >= Number(query.minPrice));
  }
  if (query.maxPrice) {
    properties = properties.filter((p) => p.price <= Number(query.maxPrice));
  }
  if (query.bedrooms) {
    properties = properties.filter((p) => p.bedrooms >= Number(query.bedrooms));
  }
  if (query.amenities) {
    const wanted = query.amenities.split(',').map((a) => a.trim().toLowerCase());
    properties = properties.filter((p) =>
      wanted.every((a) => p.amenities.some((pa) => pa.toLowerCase() === a))
    );
  }

  sendJSON(res, 200, { count: properties.length, results: properties });
}

async function handlePropertyById(req, res, id) {
  const properties = readTable('properties');
  const property = properties.find((p) => p.id === id);
  if (!property) return sendJSON(res, 404, { error: 'Property not found' });
  sendJSON(res, 200, property);
}

async function handleCreateProperty(req, res) {
  const body = await readBody(req);
  const required = ['title', 'type', 'listingType', 'price', 'city', 'state'];
  const missing = required.filter((f) => !body[f]);
  if (missing.length) {
    return sendJSON(res, 400, { error: `Missing fields: ${missing.join(', ')}` });
  }

  const properties = readTable('properties');
  const newProperty = {
    id: nextId(properties),
    title: body.title,
    type: body.type,
    listingType: body.listingType,
    price: Number(body.price),
    city: body.city,
    state: body.state,
    locality: body.locality || '',
    area_sqft: Number(body.area_sqft) || 0,
    bedrooms: Number(body.bedrooms) || 0,
    bathrooms: Number(body.bathrooms) || 0,
    floors: Number(body.floors) || 1,
    amenities: Array.isArray(body.amenities) ? body.amenities : [],
    description: body.description || '',
    images: Array.isArray(body.images) ? body.images : [],
    agent: body.agent || {},
    postedOn: new Date().toISOString().slice(0, 10),
  };

  properties.push(newProperty);
  writeTable('properties', properties);
  sendJSON(res, 201, newProperty);
}

async function handleCreateInquiry(req, res) {
  const body = await readBody(req);
  const required = ['propertyId', 'name', 'phoneOrEmail', 'message'];
  const missing = required.filter((f) => !body[f]);
  if (missing.length) {
    return sendJSON(res, 400, { error: `Missing fields: ${missing.join(', ')}` });
  }

  const inquiries = readTable('inquiries');
  const newInquiry = {
    id: nextId(inquiries),
    propertyId: body.propertyId,
    name: body.name,
    phoneOrEmail: body.phoneOrEmail,
    message: body.message,
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  inquiries.push(newInquiry);
  writeTable('inquiries', inquiries);
  sendJSON(res, 201, newInquiry);
}

async function handleListInquiries(req, res) {
  const inquiries = readTable('inquiries');
  const properties = readTable('properties');
  const withProperty = inquiries.map((i) => ({
    ...i,
    property: properties.find((p) => p.id === i.propertyId) || null,
  }));
  sendJSON(res, 200, { count: withProperty.length, results: withProperty });
}

async function handleRegister(req, res) {
  const body = await readBody(req);
  const { name, email, password, role } = body;
  if (!name || !email || !password) {
    return sendJSON(res, 400, { error: 'name, email and password are required' });
  }

  const users = readTable('users');
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return sendJSON(res, 409, { error: 'An account with this email already exists' });
  }

  const { salt, hash } = hashPassword(password);
  const newUser = {
    id: nextId(users),
    name,
    email,
    role: role === 'agent' ? 'agent' : 'buyer',
    salt,
    hash,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  writeTable('users', users);

  const { salt: _s, hash: _h, ...safeUser } = newUser;
  sendJSON(res, 201, safeUser);
}

async function handleLogin(req, res) {
  const body = await readBody(req);
  const { email, password } = body;
  const users = readTable('users');
  const user = users.find((u) => u.email.toLowerCase() === (email || '').toLowerCase());
  if (!user || !verifyPassword(password || '', user.salt, user.hash)) {
    return sendJSON(res, 401, { error: 'Invalid email or password' });
  }
  const { salt, hash, ...safeUser } = user;
  sendJSON(res, 200, safeUser);
}

async function handleAnalytics(req, res) {
  const properties = readTable('properties');
  const inquiries = readTable('inquiries');
  const users = readTable('users');

  const byCity = {};
  const byType = {};
  for (const p of properties) {
    byCity[p.city] = (byCity[p.city] || 0) + 1;
    byType[p.type] = (byType[p.type] || 0) + 1;
  }

  sendJSON(res, 200, {
    totalProperties: properties.length,
    totalInquiries: inquiries.length,
    totalUsers: users.length,
    newInquiries: inquiries.filter((i) => i.status === 'new').length,
    propertiesByCity: byCity,
    propertiesByType: byType,
  });
}

// ---------- router ----------

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = parsedUrl.pathname;
  const query = Object.fromEntries(parsedUrl.searchParams.entries());

  if (req.method === 'OPTIONS') {
    return sendJSON(res, 204, {});
  }

  try {
    if (pathname === '/api/properties' && req.method === 'GET') {
      return await handleProperties(req, res, query);
    }
    if (pathname === '/api/properties' && req.method === 'POST') {
      return await handleCreateProperty(req, res);
    }
    const propertyMatch = pathname.match(/^\/api\/properties\/([^/]+)$/);
    if (propertyMatch && req.method === 'GET') {
      return await handlePropertyById(req, res, propertyMatch[1]);
    }
    if (pathname === '/api/inquiries' && req.method === 'POST') {
      return await handleCreateInquiry(req, res);
    }
    if (pathname === '/api/inquiries' && req.method === 'GET') {
      return await handleListInquiries(req, res);
    }
    if (pathname === '/api/users/register' && req.method === 'POST') {
      return await handleRegister(req, res);
    }
    if (pathname === '/api/users/login' && req.method === 'POST') {
      return await handleLogin(req, res);
    }
    if (pathname === '/api/analytics' && req.method === 'GET') {
      return await handleAnalytics(req, res);
    }

    sendJSON(res, 404, { error: 'Route not found' });
  } catch (err) {
    console.error(err);
    sendJSON(res, 500, { error: 'Internal server error' });
  }
});

server.listen(PORT, () => {
  console.log(`Real Estate Portal API (vanilla JS) running on http://localhost:${PORT}`);
});
