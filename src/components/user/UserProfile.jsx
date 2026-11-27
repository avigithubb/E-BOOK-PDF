import React, { useState, useEffect } from 'react';
import { User, KeyRound, Image as ImageIcon, CheckCircle2, AlertCircle, Mail, Shield, BookOpen } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { jwtDecode } from 'jwt-decode';
import { AppLayout, PageIntro } from '../../_shared/AppLayout';
import { Field } from '../../_shared/PageBits';
import { Link } from 'react-router-dom';

export function Dashboard() {
  const [userData, setUserData] = useState(null);
  const { token } = useAuth?.() || { token: null };
  const [newImg, setNewImg] = useState('');
  const [newPass, setNewPass] = useState('');
  const [imgMsg, setImgMsg] = useState({ type: '', msg: '' });
  const [passMsg, setPassMsg] = useState({ type: '', msg: '' });
  const [updatingPass, setUpdatingPass] = useState(false);
  const [updatingImg, setUpdatingImg] = useState(false);

  useEffect(() => {
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        fetch(`https://avle30zmf0.execute-api.ap-south-1.amazonaws.com/Prod/get-user?user_id=${decodedToken.user_id}`)
          .then((res) => res.json())
          .then((data) => {
            if (data?.message) {
              setUserData(data.message);
            }
          })
          .catch(() => {});
      } catch {}
    }
  }, [token]);

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!newPass) return;
    setUpdatingPass(true);
    setPassMsg({ type: '', msg: '' });

    try {
      const res = await fetch('https://avle30zmf0.execute-api.ap-south-1.amazonaws.com/Prod/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          new_password: newPass,
        }),
      });
      const data = await res.json();
      setPassMsg({
        type: 'success',
        msg: data?.message || 'Password changed successfully!',
      });
      setNewPass('');
    } catch {
      setPassMsg({
        type: 'error',
        msg: 'Unable to update password. Please try again.',
      });
    } finally {
      setUpdatingPass(false);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setNewImg(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImgSubmit = async (e) => {
    e.preventDefault();
    if (!newImg) return;
    setUpdatingImg(true);
    setImgMsg({ type: '', msg: '' });

    try {
      const res = await fetch('https://avle30zmf0.execute-api.ap-south-1.amazonaws.com/Prod/change-img', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          new_img: newImg,
        }),
      });
      const data = await res.json();
      if (data?.message === 'success') {
        setImgMsg({ type: 'success', msg: 'Profile avatar updated successfully!' });
        if (userData) {
          setUserData({ ...userData, user_img: newImg.split(',')[1] || newImg });
        }
      } else {
        setImgMsg({ type: 'error', msg: data?.message || 'Error updating avatar.' });
      }
    } catch {
      setImgMsg({ type: 'error', msg: 'Could not upload avatar.' });
    } finally {
      setUpdatingImg(false);
    }
  };

  return (
    <AppLayout>
      <PageIntro
        eyebrow="Student Account"
        title="Your reading room profile."
        copy="Manage your student account settings, update password credentials, and view your reading activity."
      />
      <main className="py-10 sm:py-14 max-w-4xl mx-auto space-y-8">
        {/* User Card */}
        <div className="overflow-hidden rounded-[30px] border border-[#c6dbea] bg-white/70 shadow-[0_18px_40px_rgba(16,42,67,.06)]">
          <div className="h-28 bg-gradient-to-r from-[#183b3b] via-[#123b66] to-[#1769aa] p-6 text-right">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
              <Shield size={13} /> Active Student Member
            </span>
          </div>

          <div className="px-6 pb-8 sm:px-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-12 mb-6">
              <div className="relative h-24 w-24 rounded-full border-4 border-white bg-[#d8ebfb] shadow-md overflow-hidden flex items-center justify-center text-[#1769aa]">
                {userData?.user_img ? (
                  <img
                    src={`data:image/png;base64,${userData.user_img}`}
                    alt="User avatar"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <User size={40} />
                )}
              </div>

              <div className="flex gap-3">
                <Link
                  to="/mypdfs"
                  className="focus inline-flex items-center gap-1.5 rounded-full border border-[#b9d3e7] bg-white px-4 py-2 text-xs font-bold text-[#102a43] hover:bg-[#e8f4ff]"
                >
                  <BookOpen size={14} className="text-[#1769aa]" /> My PDFs
                </Link>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[#1769aa]">Student Name</p>
                <h3 className="serif mt-1 text-2xl font-bold text-[#102a43]">
                  {userData?.name || 'RDVV Student'}
                </h3>
                <p className="mt-1 text-xs text-[#5d7287]">@{userData?.username || 'scholar'}</p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[#1769aa]">Email Address</p>
                <p className="serif mt-1 text-lg font-semibold text-[#102a43] flex items-center gap-2">
                  <Mail size={16} className="text-[#5d7287]" />
                  {userData?.email || 'student@university.edu'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Forms */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Avatar Upload */}
          <div className="rounded-[28px] border border-[#c6dbea] bg-white/70 p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <ImageIcon className="text-[#1769aa]" size={20} />
              <h4 className="serif text-xl font-semibold text-[#102a43]">Change Profile Photo</h4>
            </div>

            {imgMsg.msg && (
              <div
                className={`mb-4 flex items-center gap-2 rounded-xl p-3 text-xs font-semibold ${
                  imgMsg.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}
              >
                {imgMsg.type === 'success' ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
                {imgMsg.msg}
              </div>
            )}

            <form onSubmit={handleImgSubmit} className="space-y-4">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                required
                className="block w-full text-xs text-[#5d7287] file:mr-3 file:rounded-full file:border-0 file:bg-[#d8ebfb] file:px-4 file:py-2 file:text-xs file:font-bold file:text-[#1769aa] hover:file:bg-[#b9dcf5]"
              />
              <button
                type="submit"
                disabled={updatingImg}
                className="focus w-full rounded-full bg-[#183b3b] py-2.5 text-xs font-bold text-white transition hover:bg-[#1769aa] disabled:opacity-60"
              >
                {updatingImg ? 'Uploading...' : 'Update Avatar'}
              </button>
            </form>
          </div>

          {/* Password Change */}
          <div className="rounded-[28px] border border-[#c6dbea] bg-white/70 p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <KeyRound className="text-[#1769aa]" size={20} />
              <h4 className="serif text-xl font-semibold text-[#102a43]">Update Password</h4>
            </div>

            {passMsg.msg && (
              <div
                className={`mb-4 flex items-center gap-2 rounded-xl p-3 text-xs font-semibold ${
                  passMsg.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}
              >
                {passMsg.type === 'success' ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
                {passMsg.msg}
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <Field
                label="New Password"
                name="new_pass"
                type="password"
                placeholder="Enter new password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                required
              />
              <button
                type="submit"
                disabled={updatingPass}
                className="focus w-full rounded-full bg-[#183b3b] py-2.5 text-xs font-bold text-white transition hover:bg-[#1769aa] disabled:opacity-60"
              >
                {updatingPass ? 'Updating...' : 'Save New Password'}
              </button>
            </form>
          </div>
        </div>
      </main>
    </AppLayout>
  );
}

export default Dashboard;