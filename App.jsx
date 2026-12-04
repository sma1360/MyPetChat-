import React, { useState } from 'react';

function App() {
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState(1); // 1 = وارد کردن شماره، 2 = کد تایید
  const [code, setCode] = useState('');

  const handleSendCode = (e) => {
    e.preventDefault();
    if (phone.length >= 11) {
      setStep(2);
    } else {
      alert('لطفاً شماره موبایل معتبر وارد کنید');
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    alert('ورود با موفقیت انجام شد! (نسخه نمایشی)');
  };

  return (
    <div style={{ fontFamily: 'Vazirmatn, Tahoma, sans-serif', direction: 'rtl', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(160deg, #FFF5F8, #FFF)' }}>
      
      <div style={{ width: '100%', maxWidth: '430px', padding: '24px', textAlign: 'center', background: '#fff', borderRadius: '24px', boxShadow: '0 8px 32px rgba(217, 95, 142, 0.1)' }}>
        
        {/* لوگو */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ width: '96px', height: '96px', margin: '0 auto', borderRadius: '34px', background: 'linear-gradient(135deg, #FF6B9D, #8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', boxShadow: '0 8px 16px rgba(229, 73, 138, 0.3)' }}>
            🐾
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#D95F8E', margin: '16px 0 4px', direction: 'ltr' }}>My Pet Chat</h1>
          <p style={{ fontSize: '18px', fontWeight: 800, color: '#3B2A33', margin: 0 }}>مای پت چت</p>
          <p style={{ fontSize: '14px', color: '#8E7782', marginTop: '8px' }}>شبکه‌ی صاحبان پت، کنار هم</p>
        </div>

        {/* مرحله ۱: وارد کردن شماره */}
        {step === 1 && (
          <form onSubmit={handleSendCode} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <input
              type="tel"
              placeholder="09xx xxx xxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{ padding: '14px', borderRadius: '16px', border: '1px solid #F3DCE5', background: '#FFF5F8', fontSize: '16px', textAlign: 'center', direction: 'ltr' }}
              maxLength={11}
            />
            <button type="submit" style={{ padding: '14px', borderRadius: '24px', border: 'none', background: 'linear-gradient(135deg, #D95F8E, #B9A2F0)', color: '#fff', fontSize: '16px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 12px rgba(217, 95, 142, 0.3)' }}>
              دریافت کد تأیید
            </button>
            <p style={{ fontSize: '12px', color: '#8E7782', marginTop: '8px' }}>فقط شماره موبایل؛ بدون کد ملی و مدارک</p>
          </form>
        )}

        {/* مرحله ۲: وارد کردن کد */}
        {step === 2 && (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <input
              type="tel"
              placeholder="09xx xxx xxxx"
              value={phone}
              disabled
              style={{ padding: '14px', borderRadius: '16px', border: '1px solid #F3DCE5', background: '#eee', fontSize: '16px', textAlign: 'center', direction: 'ltr' }}
            />
            <input
              type="text"
              placeholder="کد تأیید پیامک‌شده"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              style={{ padding: '14px', borderRadius: '16px', border: '1px solid #F3DCE5', background: '#FFF5F8', fontSize: '16px', textAlign: 'center' }}
              maxLength={6}
            />
            <button type="submit" style={{ padding: '14px', borderRadius: '24px', border: 'none', background: 'linear-gradient(135deg, #D95F8E, #B9A2F0)', color: '#fff', fontSize: '16px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 12px rgba(217, 95, 142, 0.3)' }}>
              ورود
            </button>
            <p style={{ fontSize: '12px', color: '#8E7782', marginTop: '8px' }}>نسخه نمایشی: هر کدی را بزنید وارد می‌شوید.</p>
          </form>
        )}

        {/* چیپ‌ها */}
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '24px', flexWrap: 'wrap' }}>
          <span style={{ padding: '8px 16px', borderRadius: '20px', background: '#FFF5F8', border: '1px solid #F3DCE5', fontSize: '13px' }}>🚨 گمشده‌یاب</span>
          <span style={{ padding: '8px 16px', borderRadius: '20px', background: '#FFF5F8', border: '1px solid #F3DCE5', fontSize: '13px' }}>💗 دفترچه‌ی سلامت</span>
          <span style={{ padding: '8px 16px', borderRadius: '20px', background: '#FFF5F8', border: '1px solid #F3DCE5', fontSize: '13px' }}>🛍️ بازارچه</span>
        </div>

      </div>
    </div>
  );
}

export default App;