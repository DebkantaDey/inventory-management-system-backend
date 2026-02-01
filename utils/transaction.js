const mongoose = require('mongoose');


module.exports = async (fn) => {
const session = await mongoose.startSession();
session.startTransaction();
try {
const result = await fn(session);
await session.commitTransaction();
return result;
} catch (e) {
await session.abortTransaction();
throw e;
} finally {
session.endSession();
}
};