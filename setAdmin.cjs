// setAdmin.cjs
const admin = require('firebase-admin');

// Path to your service account key file
const serviceAccount = require('./serviceAccountKey.json');

// Initialize the Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  // Optional but good practice: specify your project ID
  projectId: 'rajiv-portfolio-13607' // Replace with your actual Project ID
});

// IMPORTANT: Replace this with the UID of the user you want to make an admin
const userUID = '0KyO46SxLZPuTVB1OOOjTy1QE6t2';

admin.auth().setCustomUserClaims(userUID, {
  admin: true
})
.then(() => {
  console.log(`✅ Admin claim set successfully for user: ${userUID}!`);
})
.catch((error) => {
  console.error('❌ Error setting admin claim:', error.message);
});