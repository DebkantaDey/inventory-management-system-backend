require('dotenv').config();
const mongoose = require('mongoose');
const Tenant = require('../src/models/Tenant');
const User = require('../src/models/User');


(async () => {
await mongoose.connect(process.env.MONGO_URI);


const t1 = await Tenant.create({ name: 'Tenant One' });
const t2 = await Tenant.create({ name: 'Tenant Two' });


await User.create([
{ email: 'owner1@test.com', password: 'password', role: 'Owner', tenantId: t1._id },
{ email: 'staff1@test.com', password: 'password', role: 'Staff', tenantId: t1._id },
{ email: 'owner2@test.com', password: 'password', role: 'Owner', tenantId: t2._id }
]);


console.log('Seed completed');
process.exit();
})();