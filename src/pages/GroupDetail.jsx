import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  KeyboardArrowLeftOutlined,
  BarChartOutlined,
  CloseOutlined,
  ChevronLeftOutlined,
  ChevronRightOutlined,
  MoreVertOutlined,
  PersonOutlined,
  AccessTimeOutlined,
  CheckCircleOutlined,
  AddOutlined
} from '@mui/icons-material';

var TABS = ["Ma'lumotlar", 'Guruh darsliklari', 'Akademik davomati'];

var calendarDays = [
  { day: 'May', num: '2', active: true },
  { day: 'May', num: '5', active: true },
  { day: 'May', num: '7', active: true },
  { day: 'May', num: '9', active: true },
  { day: 'May', num: '12', active: true },
  { day: 'May', num: '14', active: true },
  { day: 'May', num: '16', active: true },
  { day: 'May', num: '19', active: false },
  { day: 'May', num: '21', active: false },
  { day: 'May', num: '23', active: false },
  { day: 'May', num: '26', active: false },
  { day: 'May', num: '28', active: false },
  { day: 'May', num: '30', active: false },
];

var BASE = 'https://najot-edu.softwareengineer.uz/api/v1';

function GroupDetail() {
  var navigate = useNavigate();
  var params = useParams();
  var id = params.id;
  var [activeTab, setActiveTab] = useState("Ma'lumotlar");
  var [activeSubTab, setActiveSubTab] = useState('Uyga vazifa');
  var [group, setGroup] = useState(null);
  var [students, setStudents] = useState([]);
  var [homeworks, setHomeworks] = useState([]);
  var [homeworksLoading, setHomeworksLoading] = useState(false);
  var [loading, setLoading] = useState(true);
  var [error, setError] = useState(null);

  useEffect(function () {
    var token = localStorage.getItem('accessToken');
    if (!token) {
      setError('Token topilmadi');
      setLoading(false);
      return;
    }

    var headers = { 'Authorization': 'Bearer ' + token };

    // Fetch group detail - try multiple endpoints
    Promise.allSettled([
      fetch(BASE + '/groups/' + id, { headers: headers }),
      fetch(BASE + '/groups/one/' + id, { headers: headers }),
    ]).then(function (results) {
      // Find first successful response
      var successResult = null;
      var promises = [];

      results.forEach(function (result, index) {
        if (result.status === 'fulfilled' && result.value.ok) {
          promises.push(result.value.json().then(function (data) {
            if (!successResult && data) {
              successResult = data;
            }
          }));
        }
      });

      return Promise.all(promises).then(function () {
        return successResult;
      });
    }).then(function (data) {
      if (data) {
        setGroup(data);
      } else {
        setError('Guruh topilmadi');
      }
      setLoading(false);
    }).catch(function (err) {
      setError('Xatolik: ' + err.message);
      setLoading(false);
    });

    // Fetch group students
    fetch(BASE + '/groups/one/students/' + id, { headers: headers })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (data) {
        if (Array.isArray(data)) setStudents(data);
        else if (data && data.students) setStudents(data.students);
      })
      .catch(function () { });

    // Fetch homeworks for this group
    setHomeworksLoading(true);
    fetch(BASE + '/homework/' + id, { headers: headers })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (data) {
        var list = Array.isArray(data) ? data : (data.data || data.homeworks || []);
        setHomeworks(list);
        setHomeworksLoading(false);
      })
      .catch(function () { setHomeworksLoading(false); });

  }, [id]);

  if (loading) {
    return React.createElement('div', {
      style: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }
    }, React.createElement('p', { style: { color: '#6b7280', fontSize: '14px' } }, 'Yuklanmoqda...'));
  }

  if (error || !group) {
    return React.createElement('div', {
      style: { display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '300px', gap: '12px' }
    },
      React.createElement('p', { style: { color: '#ef4444', fontSize: '14px' } }, error || 'Guruh topilmadi'),
      React.createElement('button', {
        onClick: function () { navigate('/classes'); },
        style: { padding: '8px 16px', background: '#7c4dff', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' }
      }, 'Orqaga qaytish')
    );
  }

  // Extract data from API response
  var groupName = group.name || group.group_name || 'Guruh';
  var isActive = group.is_active !== false;
  var teacherName = 'Noma\'lum';
  if (group.teachers && group.teachers.length > 0) {
    teacherName = group.teachers[0].full_name || group.teachers[0].name || 'Noma\'lum';
  }
  var courseName = '-';
  if (group.course && typeof group.course === 'object') {
    courseName = group.course.name || '-';
  } else if (group.course_name) {
    courseName = group.course_name;
  } else if (typeof group.course === 'string') {
    courseName = group.course;
  }
  var maxStudents = group.max_student || group.max_students || 20;
  var currentStudents = students.length || (group.students ? group.students.length : 0);
  var totalLessons = group.total_lessons || 20;
  var duration = group.duration || group.duration_month || 6;

  var paramsList = [
    { label: 'Kurs:', value: String(courseName) },
    { label: "O'rta yosh:", value: String(group.average_age || 21) },
    { label: "O'quvchilar sig'imi:", value: String(maxStudents) },
    { label: "Mavjud o'quvchilar:", value: String(currentStudents) },
    { label: "O'quv oyidagi darslar soni:", value: String(totalLessons) },
    { label: 'Kurs davomiyligi (oy):', value: String(duration) },
    { label: 'Jami darslar soni:', value: String(totalLessons) },
  ];

  var schedules = group.schedules || [];

  return (
    <div style={{ minHeight: '100%', background: '#f1f5f9' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={function () { navigate('/classes'); }}
            style={{
              width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: '8px', border: 'none', background: 'transparent', cursor: 'pointer', color: '#1a1a2e'
            }}
          >
            <KeyboardArrowLeftOutlined style={{ fontSize: 22 }} />
          </button>
          <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 700, color: '#1a1a2e' }}>
            {groupName}
          </h1>
          <span style={{
            padding: '3px 10px', borderRadius: '6px',
            background: isActive ? '#dcfce7' : '#fee2e2',
            color: isActive ? '#16a34a' : '#ef4444',
            fontSize: '12px', fontWeight: 700
          }}>
            {isActive ? 'Aktiv' : 'Arxiv'}
          </span>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 16px',
          background: 'white', border: '1px solid #e5e7eb', borderRadius: '10px',
          fontSize: '13px', fontWeight: 600, color: '#374151', cursor: 'pointer',
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)'
        }}>
          <BarChartOutlined style={{ fontSize: 18, color: '#6b7280' }} />
          Statistika
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid #e5e7eb', marginBottom: '24px' }}>
        {TABS.map(function (tab) {
          var active = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={function () { setActiveTab(tab); }}
              style={{
                marginRight: '32px', paddingBottom: '14px', background: 'transparent',
                border: 'none', borderBottom: active ? '2.5px solid #7c4dff' : '2.5px solid transparent',
                fontSize: '14.5px', fontWeight: 600, cursor: 'pointer',
                color: active ? '#7c4dff' : '#6b7280', outline: 'none'
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Ma'lumotlar Tab */}
      {activeTab === "Ma'lumotlar" && (
        <div>
          {/* Two cards grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '20px' }}>

            {/* Guruh mentorlari */}
            <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 1px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
              <div style={{ background: '#3b7cf7', padding: '13px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ color: 'white', fontWeight: 700, fontSize: '14px' }}>Guruh mentorlari</span>
                <CloseOutlined style={{ fontSize: 17, color: 'rgba(255,255,255,0.75)', cursor: 'pointer' }} />
              </div>
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 'fit-content' }}>
                  <div style={{
                    width: '62px', height: '62px', borderRadius: '50%', overflow: 'hidden',
                    border: '2px solid #e5e7eb', marginBottom: '8px'
                  }}>
                    <img
                      src={'https://ui-avatars.com/api/?name=' + encodeURIComponent(teacherName) + '&background=1a1a2e&color=fff&size=128'}
                      alt={teacherName}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <span style={{ color: '#10b981', fontWeight: 700, fontSize: '12px', marginBottom: '2px' }}>Teacher</span>
                  <span style={{ color: '#1a1a2e', fontWeight: 700, fontSize: '13.5px' }}>{teacherName}</span>
                </div>
              </div>
            </div>

            {/* Parametrlar */}
            <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 1px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
              <div style={{ background: '#3b7cf7', padding: '13px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ color: 'white', fontWeight: 700, fontSize: '14px' }}>Parametrlar</span>
                <CloseOutlined style={{ fontSize: 17, color: 'rgba(255,255,255,0.75)', cursor: 'pointer' }} />
              </div>
              <div style={{ padding: '20px' }}>
                {paramsList.map(function (p, i) {
                  return (
                    <div key={i} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '9px 0', fontSize: '13.5px',
                      borderBottom: i < paramsList.length - 1 ? '1px solid #f3f4f6' : 'none'
                    }}>
                      <span style={{ color: '#6b7280', fontWeight: 500 }}>{p.label}</span>
                      <span style={{ color: '#1a1a2e', fontWeight: 700 }}>{p.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Dars jadvali */}
          <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 1px 8px rgba(0,0,0,0.06)', padding: '24px' }}>
            <h2 style={{ fontSize: '16.5px', fontWeight: 700, color: '#1a1a2e', marginBottom: '20px', marginTop: 0 }}>Dars jadvali</h2>

            <div style={{ borderTop: '1px solid #f1f1f5', marginBottom: '24px' }}>
              {schedules.length > 0 ? schedules.map(function (s, i) {
                return (
                  <div key={i} style={{
                    display: 'flex', flexWrap: 'wrap', alignItems: 'center',
                    padding: '14px 0', borderBottom: '1px solid #f1f1f5',
                    fontSize: '13px', gap: '16px'
                  }}>
                    <span style={{ minWidth: '160px', fontWeight: 700, color: '#3b7cf7', cursor: 'pointer' }}>
                      {s.teacher_name || s.teacher || teacherName}
                    </span>
                    <span style={{ minWidth: '110px', color: '#4b5563', fontWeight: 500 }}>
                      {s.days || s.week_days || 'Du/Se/Ch/Pa/Ju'}
                    </span>
                    <span style={{ minWidth: '160px', color: '#4b5563', fontWeight: 500 }}>
                      {(s.start_time || '09:30') + ' dan - ' + (s.end_time || '12:30') + ' gacha'}
                    </span>
                    <span style={{ minWidth: '180px', color: '#4b5563', fontWeight: 500 }}>
                      {(s.start_date || '') + ' - ' + (s.end_date || '')}
                    </span>
                    <span style={{ color: '#4b5563', fontWeight: 500, marginLeft: 'auto' }}>
                      {s.room_name || s.room || ''}
                    </span>
                  </div>
                );
              }) : (
                <div style={{ padding: '14px 0', color: '#9ca3af', fontSize: '13px' }}>
                  Dars jadvali hali qo'shilmagan
                </div>
              )}
            </div>

            {/* Yana ko'rsatish */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
              <button style={{
                padding: '8px 20px', background: 'white', border: '1px solid #d1d5db',
                borderRadius: '8px', fontSize: '13px', fontWeight: 600,
                color: '#4b5563', cursor: 'pointer'
              }}>
                Yana ko'rsatish (9)
              </button>
            </div>

            {/* Month paginator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <button style={{
                width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: '50%', border: '1px solid #e5e7eb', background: 'white', cursor: 'pointer', color: '#6b7280'
              }}>
                <ChevronLeftOutlined style={{ fontSize: 18 }} />
              </button>
              <span style={{ fontSize: '14px', fontWeight: 700, color: '#1a1a2e' }}>1-o'quv oyi</span>
              <button style={{
                width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: '50%', border: '1px solid #e5e7eb', background: 'white', cursor: 'pointer', color: '#6b7280'
              }}>
                <ChevronRightOutlined style={{ fontSize: 18 }} />
              </button>
            </div>

            {/* Calendar day chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
              {calendarDays.map(function (c, i) {
                return (
                  <div key={i} style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    width: '44px', height: '50px', borderRadius: '8px',
                    fontSize: '11.5px', fontWeight: 700,
                    border: '1px solid ' + (c.active ? '#cbd5e1' : '#e5e7eb'),
                    background: c.active ? '#e2e8f0' : 'white',
                    color: c.active ? '#475569' : '#9ca3af',
                    userSelect: 'none'
                  }}>
                    <span>{c.day}</span>
                    <span>{c.num}</span>
                  </div>
                );
              })}
            </div>

            {/* Barchasini ko'rish */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button style={{
                padding: '9px 24px', background: 'white', border: '1px solid #d1d5db',
                borderRadius: '8px', fontSize: '13px', fontWeight: 600,
                color: '#4b5563', cursor: 'pointer'
              }}>
                Barchasini ko'rish
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Guruh darsliklari' && (
        <div>
          {/* Sub header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 700, color: '#1a1a2e' }}>Guruh darsliklari</h2>
              <div style={{ display: 'flex', gap: '0', background: '#f3f4f6', borderRadius: '8px', padding: '3px' }}>
                {['Uyga vazifa', 'Videolar', 'Imtihonlar', 'Jurnal'].map(function (st) {
                  var isAct = activeSubTab === st;
                  return (
                    <button
                      key={st}
                      onClick={function () { setActiveSubTab(st); }}
                      style={{
                        padding: '7px 16px', borderRadius: '6px', border: 'none',
                        fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                        background: isAct ? '#1a1a2e' : 'transparent',
                        color: isAct ? 'white' : '#6b7280',
                        transition: 'all 0.2s'
                      }}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>
            <button style={{
              display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 20px',
              background: '#16a34a', border: 'none', borderRadius: '10px',
              fontSize: '13px', fontWeight: 600, color: 'white', cursor: 'pointer'
            }}
            onClick={function() { navigate(`/classes/${id}/homework/create`); }}>
              <AddOutlined style={{ fontSize: 18 }} />
              Qo'shish
            </button>
          </div>

          {/* Table */}
          <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 1px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #f1f1f5' }}>
                  <th style={{ padding: '14px 20px', textAlign: 'left', fontWeight: 600, color: '#9ca3af', fontSize: '12.5px', width: '50px' }}>#</th>
                  <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600, color: '#7c4dff', fontSize: '12.5px' }}>Mavzu</th>
                  <th style={{ padding: '14px 16px', textAlign: 'center', fontWeight: 600, color: '#9ca3af', fontSize: '12.5px', width: '60px' }}>
                    <PersonOutlined style={{ fontSize: 17, color: '#9ca3af' }} />
                  </th>
                  <th style={{ padding: '14px 16px', textAlign: 'center', fontWeight: 600, color: '#9ca3af', fontSize: '12.5px', width: '60px' }}>
                    <AccessTimeOutlined style={{ fontSize: 17, color: '#f59e0b' }} />
                  </th>
                  <th style={{ padding: '14px 16px', textAlign: 'center', fontWeight: 600, color: '#9ca3af', fontSize: '12.5px', width: '60px' }}>
                    <CheckCircleOutlined style={{ fontSize: 17, color: '#16a34a' }} />
                  </th>
                  <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600, color: '#6b7280', fontSize: '12.5px' }}>Berilgan vaqt</th>
                  <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600, color: '#6b7280', fontSize: '12.5px' }}>Tugash vaqti</th>
                  <th style={{ padding: '14px 16px', textAlign: 'left', fontWeight: 600, color: '#6b7280', fontSize: '12.5px' }}>Dars sanasi</th>
                  <th style={{ padding: '14px 16px', width: '40px' }}></th>
                </tr>
              </thead>
              <tbody>
                {homeworksLoading ? (
                  <tr>
                    <td colSpan={9} style={{ padding: '40px', textAlign: 'center', color: '#9ca3af' }}>Yuklanmoqda...</td>
                  </tr>
                ) : homeworks.length > 0 ? homeworks.map(function (hw, idx) {
                  var title = hw.title || hw.name || hw.topic || 'Nomsiz';
                  var studentsCount = hw.students_count || hw.studentsCount || 5;
                  var pending = hw.pending_count || hw.pendingCount || 0;
                  var checked = hw.checked_count || hw.checkedCount || 0;

                  var createdAt = '';
                  if (hw.created_at || hw.createdAt) {
                    try {
                      var d = new Date(hw.created_at || hw.createdAt);
                      createdAt = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
                    } catch (e) { createdAt = hw.created_at || hw.createdAt || ''; }
                  }

                  var deadline = '';
                  if (hw.deadline || hw.end_date) {
                    try {
                      var dd = new Date(hw.deadline || hw.end_date);
                      deadline = dd.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + dd.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
                    } catch (e) { deadline = hw.deadline || hw.end_date || ''; }
                  }

                  var lessonDate = '';
                  if (hw.lesson_date || hw.lessonDate || hw.date) {
                    try {
                      var ld = new Date(hw.lesson_date || hw.lessonDate || hw.date);
                      lessonDate = ld.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
                    } catch (e) { lessonDate = hw.lesson_date || hw.lessonDate || hw.date || ''; }
                  }

                  return (
                    <tr key={hw.id || idx} style={{ borderBottom: '1px solid #f5f5f7', transition: 'background 0.15s' }}
                        onMouseEnter={function(e){ e.currentTarget.style.background='#fafafa'; }}
                        onMouseLeave={function(e){ e.currentTarget.style.background='white'; }}>
                      <td style={{ padding: '16px 20px', color: '#6b7280', fontWeight: 500 }}>{idx + 1}</td>
                      <td style={{ padding: '16px 16px', color: '#1a1a2e', fontWeight: 600 }}>{title}</td>
                      <td style={{ padding: '16px 16px', textAlign: 'center', color: '#374151', fontWeight: 600 }}>{studentsCount}</td>
                      <td style={{ padding: '16px 16px', textAlign: 'center', color: '#374151', fontWeight: 600 }}>{pending}</td>
                      <td style={{ padding: '16px 16px', textAlign: 'center', color: '#374151', fontWeight: 600 }}>{checked}</td>
                      <td style={{ padding: '16px 16px', color: '#4b5563', fontWeight: 500 }}>{createdAt}</td>
                      <td style={{ padding: '16px 16px', color: '#4b5563', fontWeight: 500 }}>{deadline}</td>
                      <td style={{ padding: '16px 16px', color: '#4b5563', fontWeight: 500 }}>{lessonDate}</td>
                      <td style={{ padding: '16px 16px', textAlign: 'center' }}>
                        <MoreVertOutlined style={{ fontSize: 18, color: '#9ca3af', cursor: 'pointer' }} />
                      </td>
                    </tr>
                  );
                }) : (
                  <tr>
                    <td colSpan={9} style={{ padding: '40px', textAlign: 'center', color: '#9ca3af', fontSize: '13px' }}>
                      Hali darsliklar qo'shilmagan
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'Akademik davomati' && (
        <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 1px 8px rgba(0,0,0,0.06)', padding: '32px', textAlign: 'center', color: '#9ca3af', fontSize: '14px' }}>
          Akademik davomati ma'lumotlari hali qo'shilmagan
        </div>
      )}
    </div>
  );
}

export default GroupDetail;
