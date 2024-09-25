import { createUserWithEmailAndPassword } from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';
import { auth, db } from './config.js'; 

async function createAdmin() {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, "admin2000@gmail.com", "admin2000");
    const user = userCredential.user;

    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      isAdmin: true,  // This is the important field
    });

    console.log("Admin user created successfully");
  } catch (error) {
    console.error("Error creating admin user:", error);
  }
}

createAdmin();
