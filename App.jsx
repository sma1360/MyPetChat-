import React, { useState } from 'react';
import ChatList from './ChatList';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState(1);
  const [code, setCode] = useState('');

  const handleSendCode = (e) => {
    e.preventDefault();
    if (phone.length >= 11) setStep(2);
    else alert('لطفاً شماره موبایل معتبر وارد کنید');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setStep(1);
    setPhone('');
    setCode('');
  };

  if (isLoggedIn) {
    return <ChatList onLogout={handleLogout} />;
  }

  return (
    <div style={{ fontFamily: 'Tahoma, sans-serif', direction: 'rtl', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF5F8' }}>
      <div style={{ width: '100%', maxWidth: '430px', padding: '24px', textAlign: 'center', backgroundColor: '#fff', borderRadius: '24px', boxShadow: '0 8px 32px rgba(217, 95, 142, 0.1)' }}>
        
        <div style={{ marginBottom: '24px' }}>
          <div style={{ width: '96px', height: '96px', margin: '0 auto', borderRadius: '34px', background: 'linear-gradient(135deg, #FF6B9D, #8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px' }}>
            🐾
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#D95F8E', margin: '16px 0 4px', direction: 'ltr' }}>My Pet Chat</h1>
          <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#3B2A33', margin: 0 }}>مای پت چت</p>
          <p style={{ fontSize: '14px', color: '#8E7782', marginTop: '8px' }}>شبکه‌ی صاحبان پت، کنار هم</p>
        </div>

        {step === 1 && (
          <form onSubmit={handleSendCode} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <input type="tel" placeholder="09xx xxx xxxx" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ padding: '14px', borderRadius: '16px', border: '1px solid #F3DCE5', backgroundColor: '#FFF5F8', fontSize: '16px', textAlign: 'center', direction: 'ltr' }} maxLength={11} />
            <button type="submit" style={{ padding: '14px', borderRadius: '24px', border: 'none', background: 'linear-gradient(135deg, #D95F8E, #B9A2F0)', color: '#fff', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>دریافت کد تأیید</button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <input type="tel" value={phone} disabled style={{ padding: '14px', borderRadius: '16px', border: '1px solid #F3DCE5', backgroundColor: '#eee', fontSize: '16px', textAlign: 'center', direction: 'ltr' }} />
            <input type="text" placeholder="کد تأیید پیامک‌شده" value={code} onChange={(e) => setCode(e.target.value)} style={{ padding: '14px', borderRadius: '16px', border: '1px solid #F3DCE5', backgroundColor: '#FFF5F8', fontSize: '16px', textAlign: 'center' }} maxLength={6} />
            <button type="submit" style={{ padding: '14px', borderRadius: '24px', border: 'none', background: 'linear-gradient(135deg, #D95F8E, #B9A2F0)', color: '#fff', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>ورود</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default App;