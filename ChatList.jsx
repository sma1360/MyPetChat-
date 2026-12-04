import React from 'react';

const chats = [
  { id: 1, name: 'پشمک و لوسی 🌸', avatar: '🐰', lastMsg: 'وای چه خوب! پارک آزادی بریم فردا؟', time: '۱۲:۴۰', unread: 2, pinned: true },
  { id: 2, name: 'صاحبان گربه‌ی پرشین 💖', avatar: '🐱', lastMsg: 'من از شامپوی ملایم گیاهی استفاده می‌کنم...', time: '۱۱:۱۵', unread: 12 },
  { id: 3, name: 'پرسش و پاسخ سلامت پت 🩺', avatar: '💗', lastMsg: 'اگه بیشتر از ۲۴ ساعت شد حتماً ببرینش دامپزشک', time: 'دیروز', unread: 5 },
  { id: 4, name: 'کلینیک دامپزشکی مهر', avatar: '🩺', lastMsg: 'یادآوری: کمپین واکسن رایگان هاری این هفته', time: 'دوشنبه', unread: 0 },
  { id: 5, name: 'پت‌شاپ پنجه 🧸', avatar: '🛍️', lastMsg: 'تخفیف ویژه‌ی لباس و تخت گربه 🎀', time: 'شنبه', unread: 0 },
  { id: 6, name: 'سارا (کیوی 🦜)', avatar: '🦜', lastMsg: 'کیوی امروز اسم منو یاد گرفت!', time: 'جمعه', unread: 0 },
];

function ChatList({ onLogout }) {
  return (
    <div style={{ fontFamily: 'Tahoma, sans-serif', direction: 'rtl', minHeight: '100vh', backgroundColor: '#FFF5F8' }}>
      
      {/* هدر */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', background: 'linear-gradient(135deg, #FF6B9D, #8B5CF6)', color: '#fff', position: 'sticky', top: 0, zIndex: 10 }}>
        <button onClick={onLogout} style={{ border: 0, background: 'none', color: 'inherit', fontSize: '20px', cursor: 'pointer', padding: '4px 8px' }}>🚪</button>
        <b style={{ flex: 1, fontSize: '18px' }}>🐾 مای پت چت</b>
        <button style={{ border: 0, background: 'none', color: 'inherit', fontSize: '20px', cursor: 'pointer' }}>🔔</button>
      </div>

      {/* تب‌ها */}
      <div style={{ display: 'flex', gap: '4px', padding: '0 8px', backgroundColor: '#D95F8E' }}>
        {['همه', 'خصوصی', 'گروه‌ها', 'کانال‌ها'].map((tab, i) => (
          <button key={i} style={{ flex: 1, border: 0, background: 'none', color: i === 0 ? '#fff' : '#ffffffb0', fontSize: '13px', padding: '9px 10px', borderBottom: i === 0 ? '3px solid #fff' : '3px solid transparent', cursor: 'pointer' }}>
            {tab}
          </button>
        ))}
      </div>

      {/* لیست چت‌ها */}
      <div style={{ paddingBottom: '20px' }}>
        {chats.map((chat) => (
          <div key={chat.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', borderBottom: '1px solid #F3DCE5', backgroundColor: chat.pinned ? '#FFF5F8' : '#fff' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '27px', background: 'linear-gradient(135deg, #FFD6E4, #E3D6FF)', flexShrink: 0 }}>
              {chat.avatar}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <b style={{ fontSize: '14px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{chat.name}</b>
                <span style={{ fontSize: '11px', color: '#8E7782' }}>{chat.time}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                <span style={{ fontSize: '13px', color: '#8E7782', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{chat.lastMsg}</span>
                {chat.unread > 0 && (
                  <span style={{ backgroundColor: '#D95F8E', color: '#fff', borderRadius: '12px', minWidth: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', padding: '0 6px', marginRight: '8px' }}>
                    {chat.unread}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* دکمه شناور */}
      <button style={{ position: 'fixed', bottom: '20px', left: '20px', width: '58px', height: '58px', borderRadius: '50%', border: 0, background: 'linear-gradient(135deg, #D95F8E, #B9A2F0)', color: '#fff', fontSize: '26px', boxShadow: '0 6px 16px rgba(217, 95, 142, 0.4)', cursor: 'pointer' }}>
        ✏️
      </button>
    </div>
  );
}

export default ChatList;