import {
    collection,
    addDoc,
    getDocs,
    getDoc,
    query,
    where,
    doc,
    updateDoc,
    deleteDoc,
    serverTimestamp
} from "firebase/firestore";

import { db } from "./firebase";

const historyCollection = collection(db, "history");

export async function addHistoryItem(uid, result) {
    if (!uid) {
        throw new Error("You must be logged in.");
    }

    if (!result?.resumeText || !result?.analysisType || !result?.analysis) {
        throw new Error("Invalid analysis data.");
    }

    const historyItem = {
        uid: uid,
        title: result.analysisType,
        analysisType: result.analysisType,
        resumeText: result.resumeText,
        analysis: result.analysis,
        createdAt: serverTimestamp()
    };

    const docRef = await addDoc(
        historyCollection,
        historyItem
    );

    return docRef.id;
}

export async function getHistoryItemsByUser(uid) {
    if (!uid) {
        throw new Error("You must be logged in.");
    }

    const historyQuery = query(
        historyCollection,
        where("uid", "==", uid)
    );

    const snapshot = await getDocs(historyQuery);

    const items = snapshot.docs.map((document) => ({
        ...document.data(),
        id: document.id
    }));

    return items.sort((a, b) => {
        const dateA = a.createdAt?.toMillis() ?? 0;
        const dateB = b.createdAt?.toMillis() ?? 0;

        return dateB - dateA;
    });
}

export async function getHistoryItemById(id) {
    if (!id) {
        throw new Error("Invalid analysis ID.");
    }

    const docRef = doc(db, "history", id);
    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) {
        throw new Error("Analysis not found.");
    }

    return {
        ...snapshot.data(),
        id: snapshot.id
    };
}

export async function updateHistoryItem(id, title) {
    if (!id) {
        throw new Error("Invalid analysis ID.");
    }

    if (typeof title !== "string" || !title.trim()) {
        throw new Error("Please enter a title.");
    }

    const cleanTitle = title.trim();

    if (cleanTitle.length > 100) {
        throw new Error(
            "The title cannot exceed 100 characters."
        );
    }

    const docRef = doc(db, "history", id);

    await updateDoc(docRef, {
        title: cleanTitle
    });

    return cleanTitle;
}

export async function deleteHistoryItem(id) {
    if (!id) {
        throw new Error("Invalid analysis ID.");
    }

    const docRef = doc(db, "history", id);

    await deleteDoc(docRef);
}