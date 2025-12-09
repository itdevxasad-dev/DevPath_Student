const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Use lowdb for simple JSON-based database     
// Simple single-file JSON storage helpers (synchronous file ops)
const DB_PATH = path.join(__dirname, 'storage', 'db.json');

const ensureDB = () => {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    if (!fs.existsSync(DB_PATH)) {
        fs.writeFileSync(DB_PATH, JSON.stringify({ users: [], courses: [], enrollments: [] }, null, 2));
    }
};

const readAll = () => {
    try {
        ensureDB();
        const raw = fs.readFileSync(DB_PATH, 'utf8');
        return JSON.parse(raw || '{}');
    } catch (err) {
        console.error('Failed to read DB file:', err);
        return { users: [], courses: [], enrollments: [] };
    }
};

const writeAll = (data) => {
    try {
        ensureDB();
        fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
        return true;
    } catch (err) {
        console.error('Failed to write DB file:', err);
        return false;
    }
};

const readData = async (type) => {
    const all = readAll();
    return all[type] || [];
};

const saveData = async (type, data) => {
    const all = readAll();
    all[type] = data;
    return writeAll(all);
};

// Helper function to extract YouTube video ID
const extractVideoId = (url) => {
    const youtubeRegex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/;
    const match = url.match(youtubeRegex);
    return match ? match[1] : null;
};

// ============= USERS API =============

app.get('/api/users', async (req, res) => {
    const users = await readData('users');
    res.json({
        success: true,
        count: users.length,
        data: users.map(user => ({
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            fullName: user.fullName,
            email: user.email,
            phone: user.phone,
            city: user.city,
            gender: user.gender,
            registeredAt: user.registeredAt
        }))
    });
});

app.get('/api/users/:id', async (req, res) => {
    const users = await readData('users');
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, data: user });
});

app.delete('/api/users/:id', async (req, res) => {
    const users = await readData('users');
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }

    const deletedUser = users.splice(userIndex, 1);
    await saveData('users', users);

    res.json({
        success: true,
        message: 'User deleted successfully',
        data: deletedUser[0]
    });
});

app.post('/api/users/register', async (req, res) => {
    const { firstName, lastName, email, password, phone, city, gender } = req.body;

    // require name, password and at least one contact (email or phone)
    if (!firstName || !lastName || !password || (!email && !phone)) {
        return res.status(400).json({ success: false, message: 'Missing required fields (firstName, lastName, password and email or phone)' });
    }

    // normalize phone if provided
    let normalizedPhone = null;
    if (phone) {
        const digits = String(phone).replace(/\D/g, '');
        if (digits.length === 9) {
            normalizedPhone = '+998' + digits;
        } else if (digits.length === 12 && digits.startsWith('998')) {
            normalizedPhone = '+' + digits;
        } else if (digits.length === 13 && digits.startsWith('998')) {
            // in case leading plus included and counted
            normalizedPhone = '+' + digits.slice(1);
        } else {
            // invalid phone format - still allow if email provided, but do not store canonical phone
            normalizedPhone = null;
        }
    }

    const users = await readData('users');

    // check duplicates by email or phone
    if (email) {
        const existingByEmail = users.find(u => u.email && u.email.toLowerCase() === String(email).toLowerCase());
        if (existingByEmail) return res.status(409).json({ success: false, message: 'Email already registered' });
    }

    if (normalizedPhone) {
        const existingByPhone = users.find(u => u.phone === normalizedPhone);
        if (existingByPhone) return res.status(409).json({ success: false, message: 'Phone already registered' });
    }

    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        firstName,
        lastName,
        fullName: `${firstName} ${lastName}`,
        email: email || null,
        password,
        phone: normalizedPhone || (phone ? String(phone) : null),
        city: city || null,
        gender: gender || null,
        registeredAt: new Date().toISOString(),
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    await saveData('users', users);

    res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
            id: newUser.id,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            email: newUser.email,
            phone: newUser.phone
        }
    });
});

app.post('/api/users/login', async (req, res) => {
    const { email, phone, password } = req.body;

    if (!password) {
        return res.status(400).json({ success: false, message: 'Password required' });
    }

    if (!email && !phone) {
        return res.status(400).json({ success: false, message: 'Email or phone required' });
    }

    const users = await readData('users');
    let user = null;

    if (email) {
        user = users.find(u => u.email === email && u.password === password);
    } else if (phone) {
        user = users.find(u => u.phone === phone && u.password === password);
    }

    if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    res.json({
        success: true,
        message: 'Login successful',
        data: {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone,
            fullName: user.fullName
        }
    });
});

// ============= COURSES API =============

app.get('/api/courses', async (req, res) => {
    const courses = await readData('courses');
    res.json({
        success: true,
        count: courses.length,
        data: courses
    });
});

app.get('/api/courses/:id', async (req, res) => {
    const courses = await readData('courses');
    const course = courses.find(c => c.id === parseInt(req.params.id));

    if (!course) {
        return res.status(404).json({ success: false, message: 'Course not found' });
    }

    res.json({ success: true, data: course });
});

app.post('/api/courses', async (req, res) => {
    const { youtubeUrl, videoId, title, description, price } = req.body;

    if (!title || !description || !youtubeUrl) {
        return res.status(400).json({ 
            success: false, 
            message: 'Missing required fields: title, description, youtubeUrl' 
        });
    }

    const courses = await readData('courses');
    
    const newCourse = {
        id: courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1,
        title,
        description,
        youtubeUrl,
        videoId: videoId || extractVideoId(youtubeUrl),
        price: parseFloat(price) || 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    courses.push(newCourse);
    await saveData('courses', courses);

    res.status(201).json({
        success: true,
        message: 'Course created successfully',
        data: newCourse
    });
});

app.put('/api/courses/:id', async (req, res) => {
    const { title, description, youtubeUrl, videoId, price } = req.body;
    const courses = await readData('courses');
    const courseIndex = courses.findIndex(c => c.id === parseInt(req.params.id));

    if (courseIndex === -1) {
        return res.status(404).json({ success: false, message: 'Course not found' });
    }

    courses[courseIndex] = {
        ...courses[courseIndex],
        ...(title && { title }),
        ...(description && { description }),
        ...(youtubeUrl && { youtubeUrl }),
        ...(videoId && { videoId }),
        ...(price !== undefined && { price: parseFloat(price) }),
        updatedAt: new Date().toISOString()
    };

    await saveData('courses', courses);

    res.json({
        success: true,
        message: 'Course updated successfully',
        data: courses[courseIndex]
    });
});

app.delete('/api/courses/:id', async (req, res) => {
    const courses = await readData('courses');
    const courseIndex = courses.findIndex(c => c.id === parseInt(req.params.id));

    if (courseIndex === -1) {
        return res.status(404).json({ success: false, message: 'Course not found' });
    }

    const deletedCourse = courses.splice(courseIndex, 1);
    await saveData('courses', courses);

    res.json({
        success: true,
        message: 'Course deleted successfully',
        data: deletedCourse[0]
    });
});

// ============= ENROLLMENTS API =============

app.get('/api/enrollments', async (req, res) => {
    const enrollments = await readData('enrollments');
    res.json({
        success: true,
        count: enrollments.length,
        data: enrollments
    });
});

app.get('/api/enrollments/user/:userId', async (req, res) => {
    const enrollments = await readData('enrollments');
    const userEnrollments = enrollments.filter(e => e.userId === parseInt(req.params.userId));

    res.json({
        success: true,
        count: userEnrollments.length,
        data: userEnrollments
    });
});

app.post('/api/enrollments', async (req, res) => {
    const { userId, courseId, amount, paymentMethod } = req.body;

    if (!userId || !courseId || !amount) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const enrollments = await readData('enrollments');
    const newEnrollment = {
        id: enrollments.length > 0 ? Math.max(...enrollments.map(e => e.id)) + 1 : 1,
        userId,
        courseId,
        amount,
        paymentMethod: paymentMethod || 'unknown',
        status: 'completed',
        enrolledAt: new Date().toISOString(),
        completedAt: null
    };

    enrollments.push(newEnrollment);
    await saveData('enrollments', enrollments);

    res.status(201).json({
        success: true,
        message: 'Course enrollment successful',
        data: newEnrollment
    });
});

// ============= STATISTICS API =============

app.get('/api/stats', async (req, res) => {
    const users = await readData('users');
    const enrollments = await readData('enrollments');
    const courses = await readData('courses');

    const totalUsers = users.length;
    const maleCount = users.filter(u => u.gender === 'Erkak').length;
    const femaleCount = users.filter(u => u.gender === 'Ayol').length;

    const citiesCount = users.reduce((acc, user) => {
        if (user.city) {
            acc[user.city] = (acc[user.city] || 0) + 1;
        }
        return acc;
    }, {});

    const totalEnrollments = enrollments.length;
    const totalRevenue = enrollments.reduce((sum, e) => sum + (e.amount || 0), 0);

    const courseStats = courses.map(course => ({
        id: course.id,
        name: course.name,
        enrollments: enrollments.filter(e => e.courseId === course.id).length
    }));

    res.json({
        success: true,
        data: {
            totalUsers,
            maleUsers: maleCount,
            femaleUsers: femaleCount,
            citiesCount,
            topCities: Object.entries(citiesCount)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
                .map(([city, count]) => ({ city, count })),
            totalEnrollments,
            totalRevenue,
            courseStats
        }
    });
});

// ============= SYNC API =============

app.post('/api/sync', async (req, res) => {
    const { users, courses, enrollments } = req.body;

    let syncedCount = 0;

    if (users && Array.isArray(users)) {
        await saveData('users', users);
        syncedCount++;
    }

    if (courses && Array.isArray(courses)) {
        await saveData('courses', courses);
        syncedCount++;
    }

    if (enrollments && Array.isArray(enrollments)) {
        await saveData('enrollments', enrollments);
        syncedCount++;
    }

    res.json({
        success: true,
        message: 'Data synced successfully',
        syncedCollections: syncedCount
    });
});

// ============= HEALTH CHECK =============

app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'DevPath API Server is running',
        timestamp: new Date().toISOString(),
        endpoints: {
            users: '/api/users',
            register: 'POST /api/users/register',
            login: 'POST /api/users/login',
            courses: '/api/courses',
            enrollments: '/api/enrollments',
            stats: '/api/stats'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(` DevPath API Server running on http://localhost:${PORT}`);
    console.log(` API Endpoints:`);
    console.log(`   - GET  /api/health - Health check`);
    console.log(`   - GET  /api/users - Get all users`);
    console.log(`   - POST /api/users/register - Register new user`);
    console.log(`   - POST /api/users/login - User login`);
    console.log(`   - GET  /api/courses - Get all courses`);
    console.log(`   - GET  /api/enrollments - Get all enrollments`);
    console.log(`   - POST /api/enrollments - Create enrollment`);
    console.log(`   - GET  /api/stats - Get statistics`);
    console.log(`   - POST /api/sync - Sync data`);
});
