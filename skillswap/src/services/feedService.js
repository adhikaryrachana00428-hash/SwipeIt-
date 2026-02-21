import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  doc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  getDoc,
} from 'firebase/firestore';
import { db } from '../firebase';

const POSTS = 'posts';

export async function createPost(userId, userName, content) {
  const ref = await addDoc(collection(db, POSTS), {
    userId,
    userName: userName || 'Anonymous',
    content: content.trim(),
    likes: [],
    comments: [],
    createdAt: new Date().toISOString(),
  });
  return ref.id;
}

export async function getPosts(limitCount = 50) {
  try {
    const q = query(
      collection(db, POSTS),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) {
    // If index not created yet, fetch without orderBy
    const snap = await getDocs(collection(db, POSTS));
    const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
    return list.slice(0, limitCount);
  }
}

export async function toggleLike(postId, userId) {
  const ref = doc(db, POSTS, postId);
  const snap = await getDoc(ref);
  if (!snap.exists()) return;
  const likes = snap.data().likes || [];
  const hasLiked = likes.includes(userId);
  if (hasLiked) {
    await updateDoc(ref, { likes: arrayRemove(userId) });
  } else {
    await updateDoc(ref, { likes: arrayUnion(userId) });
  }
  return !hasLiked;
}

export async function addComment(postId, userId, userName, text) {
  const ref = doc(db, POSTS, postId);
  const comment = {
    userId,
    userName: userName || 'Anonymous',
    text: text.trim(),
    createdAt: new Date().toISOString(),
  };
  await updateDoc(ref, { comments: arrayUnion(comment) });
  return comment;
}
