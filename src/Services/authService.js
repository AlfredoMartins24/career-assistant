import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

export async function register(email, password) {
    const userCredential =
        await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

    return userCredential.user;
}