import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  updateProfile,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { auth, db, googleProvider, storage, handleFirestoreError, OperationType } from '../lib/firebase';

export interface UserProfileData {
  uid: string;
  displayName: string;
  email: string;
  phone: string;
  photoURL: string;
  bio: string;
  savedPostIds: string[];
  favoriteProductIds: string[];
  createdAt?: string;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfileData | null;
  authReady: boolean;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (name: string, email: string, password: string, phone?: string) => Promise<void>;
  sendResetEmail: (email: string) => Promise<void>;
  startPhoneSignIn: (phoneNumber: string, recaptchaContainerId: string) => Promise<ConfirmationResult>;
  logout: () => Promise<void>;
  updateUserProfileData: (updates: Partial<Pick<UserProfileData, 'displayName' | 'phone' | 'bio' | 'photoURL'>>) => Promise<void>;
  uploadAvatarImage: (file: File) => Promise<string>;
  toggleSavedPost: (postId: string) => Promise<boolean>;
  toggleFavoriteProduct: (productId: string) => Promise<boolean>;
  formatAuthError: (err: unknown) => string;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function formatDateFa(val: unknown): string {
  try {
    if (val instanceof Timestamp) {
      return val.toDate().toLocaleDateString('fa-IR');
    }
    if (val instanceof Date) {
      return val.toLocaleDateString('fa-IR');
    }
  } catch {
    // ignore
  }
  return new Date().toLocaleDateString('fa-IR');
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [loading, setLoading] = useState(false);

  const ensureProfile = useCallback(async (fbUser: User, extra?: { name?: string; phone?: string }) => {
    const userRef = doc(db, 'users', fbUser.uid);
    const pubRef = doc(db, 'publicProfiles', fbUser.uid);
    try {
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        const d = snap.data();
        setProfile({
          uid: fbUser.uid,
          displayName: String(d.displayName || fbUser.displayName || 'کاربر Amphitrite'),
          email: String(d.email || fbUser.email || ''),
          phone: String(d.phone || fbUser.phoneNumber || ''),
          photoURL: String(d.photoURL || fbUser.photoURL || '/amphitrite/assets/extracted/avatar-bluedream.jpg'),
          bio: String(d.bio || ''),
          savedPostIds: Array.isArray(d.savedPostIds) ? d.savedPostIds.slice(0, 100) : [],
          favoriteProductIds: Array.isArray(d.favoriteProductIds) ? d.favoriteProductIds.slice(0, 100) : [],
          createdAt: formatDateFa(d.createdAt),
        });
      } else {
        const displayName = (extra?.name || fbUser.displayName || fbUser.email?.split('@')[0] || 'کاربر Amphitrite').slice(0, 80);
        const photoURL = (fbUser.photoURL || '/amphitrite/assets/extracted/avatar-bluedream.jpg').slice(0, 500);
        const newPrivate = {
          uid: fbUser.uid,
          displayName,
          email: (fbUser.email || '').slice(0, 160),
          phone: (extra?.phone || fbUser.phoneNumber || '').slice(0, 32),
          photoURL,
          bio: '',
          savedPostIds: [] as string[],
          favoriteProductIds: [] as string[],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        const newPublic = {
          uid: fbUser.uid,
          displayName,
          photoURL,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        await setDoc(userRef, newPrivate);
        await setDoc(pubRef, newPublic);
        setProfile({
          uid: fbUser.uid,
          displayName,
          email: newPrivate.email,
          phone: newPrivate.phone,
          photoURL,
          bio: '',
          savedPostIds: [],
          favoriteProductIds: [],
          createdAt: new Date().toLocaleDateString('fa-IR'),
        });
      }
    } catch (err) {
      console.error('ensureProfile failed:', err);
      // Graceful fallback for UI display without swallowing Firestore details
      setProfile({
        uid: fbUser.uid,
        displayName: fbUser.displayName || fbUser.email?.split('@')[0] || 'کاربر Amphitrite',
        email: fbUser.email || '',
        phone: fbUser.phoneNumber || '',
        photoURL: fbUser.photoURL || '/amphitrite/assets/extracted/avatar-bluedream.jpg',
        bio: '',
        savedPostIds: [],
        favoriteProductIds: [],
        createdAt: new Date().toLocaleDateString('fa-IR'),
      });
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      setUser(fbUser);
      if (fbUser) {
        await ensureProfile(fbUser);
      } else {
        setProfile(null);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, [ensureProfile]);

  const formatAuthError = useCallback((err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    switch (code) {
      case 'auth/operation-not-allowed':
        return 'این روش ورود هنوز در تنظیمات Firebase Console پروژه فعال نشده است. لطفاً از بخش Authentication > Sign-in method این روش را فعال کنید یا با حساب گوگل وارد شوید.';
      case 'auth/email-already-in-use':
        return 'این ایمیل قبلاً ثبت شده است. لطفاً از بخش ورود استفاده کنید.';
      case 'auth/invalid-email':
        return 'فرمت ایمیل واردشده معتبر نیست.';
      case 'auth/weak-password':
        return 'رمز عبور باید حداقل ۶ کاراکتر باشد.';
      case 'auth/user-not-found':
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
        return 'ایمیل یا رمز عبور اشتباه است.';
      case 'auth/popup-closed-by-user':
        return 'پنجره ورود بسته شد.';
      case 'auth/too-many-requests':
        return 'تعداد تلاش‌ها زیاد بوده است. لطفاً کمی بعد دوباره امتحان کنید.';
      case 'auth/invalid-phone-number':
        return 'شماره تلفن باید با کد کشور وارد شود (مثال: +989123456789).';
      default:
        return err instanceof Error ? err.message : 'خطایی در احراز هویت رخ داد.';
    }
  }, []);

  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      const res = await signInWithPopup(auth, googleProvider);
      await ensureProfile(res.user);
    } finally {
      setLoading(false);
    }
  };

  const loginWithEmail = async (email: string, password: string) => {
    setLoading(true);
    try {
      const res = await signInWithEmailAndPassword(auth, email.trim(), password);
      await ensureProfile(res.user);
    } finally {
      setLoading(false);
    }
  };

  const registerWithEmail = async (name: string, email: string, password: string, phone?: string) => {
    setLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(res.user, { displayName: name.trim() });
      await ensureProfile(res.user, { name: name.trim(), phone: phone?.trim() });
    } finally {
      setLoading(false);
    }
  };

  const sendResetEmail = async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  };

  const startPhoneSignIn = async (phoneNumber: string, recaptchaContainerId: string) => {
    const win = window as unknown as { ampRecaptcha?: RecaptchaVerifier };
    if (win.ampRecaptcha) {
      win.ampRecaptcha.clear();
    }
    const verifier = new RecaptchaVerifier(auth, recaptchaContainerId, {
      size: 'invisible',
    });
    win.ampRecaptcha = verifier;
    return signInWithPhoneNumber(auth, phoneNumber.trim(), verifier);
  };

  const logout = async () => {
    await signOut(auth);
    setProfile(null);
  };

  const updateUserProfileData = async (
    updates: Partial<Pick<UserProfileData, 'displayName' | 'phone' | 'bio' | 'photoURL'>>
  ) => {
    if (!user || !profile) return;
    const payload = {
      displayName: (updates.displayName ?? profile.displayName).trim().slice(0, 80) || 'کاربر Amphitrite',
      phone: (updates.phone ?? profile.phone).trim().slice(0, 32),
      bio: (updates.bio ?? profile.bio).trim().slice(0, 400),
      photoURL: (updates.photoURL ?? profile.photoURL).trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    };
    try {
      await updateDoc(doc(db, 'users', user.uid), payload);
      await updateDoc(doc(db, 'publicProfiles', user.uid), {
        displayName: payload.displayName,
        photoURL: payload.photoURL,
        updatedAt: serverTimestamp(),
      });
      setProfile({
        ...profile,
        displayName: payload.displayName,
        phone: payload.phone,
        bio: payload.bio,
        photoURL: payload.photoURL,
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  const uploadAvatarImage = async (file: File): Promise<string> => {
    if (!user) throw new Error('ابتدا وارد حساب کاربری شوید.');
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const storageRef = ref(storage, `avatars/${user.uid}/${safeName}`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);
    await updateUserProfileData({ photoURL: url });
    return url;
  };

  const toggleSavedPost = async (postId: string): Promise<boolean> => {
    if (!user || !profile) return false;
    const exists = profile.savedPostIds.includes(postId);
    const next = exists
      ? profile.savedPostIds.filter((id) => id !== postId)
      : [...profile.savedPostIds, postId].slice(-100);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        savedPostIds: next,
        updatedAt: serverTimestamp(),
      });
      setProfile({ ...profile, savedPostIds: next });
      return !exists;
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  const toggleFavoriteProduct = async (productId: string): Promise<boolean> => {
    if (!user || !profile) return false;
    const exists = profile.favoriteProductIds.includes(productId);
    const next = exists
      ? profile.favoriteProductIds.filter((id) => id !== productId)
      : [...profile.favoriteProductIds, productId].slice(-100);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        favoriteProductIds: next,
        updatedAt: serverTimestamp(),
      });
      setProfile({ ...profile, favoriteProductIds: next });
      return !exists;
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        loading,
        loginWithGoogle,
        loginWithEmail,
        registerWithEmail,
        sendResetEmail,
        startPhoneSignIn,
        logout,
        updateUserProfileData,
        uploadAvatarImage,
        toggleSavedPost,
        toggleFavoriteProduct,
        formatAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
