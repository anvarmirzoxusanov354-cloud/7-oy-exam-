import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { KeyboardArrowLeftOutlined, CloudUploadOutlined } from '@mui/icons-material';

const CreateHomework = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');

  const subjects = [
    'Matematika',
    'Rus tili',
    "O'zbek tili",
    'Ingliz tili',
    'Tarix',
    'Geografiya',
    'Biologiya',
    'Kimyo',
    'Fizika',
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Handle file
    }
  };

  const handleSave = async () => {
    setError('');
    if (!subject.trim() || !description.trim()) {
      setError('Iltimos, barcha maydonlarni to\'ldiring');
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch('https://najot-edu.softwareengineer.uz/api/v1/homework', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer ' + token,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          group_id: id,
          title: subject,
          content: description,
          description: description,
        }),
      });

      if (response.ok) {
        setLoading(false);
        navigate(`/classes/${id}`);
      } else {
        setError('Xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.');
        setLoading(false);
      }
    } catch (error) {
      console.error('Error:', error);
      setError('Xatolik yuz berdi. Iltimos, internet ulanishini tekshiring.');
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#ffffff' }}>
      {/* Header with back button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px', paddingBottom: '24px', borderBottom: '1px solid #e5e7eb' }}>
        <button
          onClick={() => navigate(`/classes/${id}`)}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            color: '#6b7280',
            fontSize: '24px'
          }}
        >
          <KeyboardArrowLeftOutlined style={{ fontSize: 28 }} />
        </button>
        <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: '#1a1a2e' }}>Yangi uyga vazifa yaratish</h1>
      </div>

      {/* Error Message */}
      {error && (
        <div style={{
          marginBottom: '24px',
          padding: '12px 16px',
          background: '#fee2e2',
          border: '1px solid #fecaca',
          borderRadius: '8px',
          color: '#dc2626',
          fontSize: '13px',
          fontWeight: 500
        }}>
          {error}
        </div>
      )}

      {/* Form Container */}
      <div style={{ maxWidth: '800px' }}>
        {/* Mavzu Field */}
        <div style={{ marginBottom: '32px' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#1a1a2e', marginBottom: '8px' }}>
            <span style={{ color: '#ef4444' }}>*</span> Mavzu
          </label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px',
              background: '#f9fafb',
              border: '1px solid #e5e7eb',
              borderRadius: '10px',
              fontSize: '13px',
              color: '#1a1a2e',
              outline: 'none',
              boxSizing: 'border-box',
              transition: 'all 0.2s',
              cursor: 'pointer',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#7c4dff';
              e.target.style.background = 'white';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb';
              e.target.style.background = '#f9fafb';
            }}
          >
            <option value="">Mavzulardan birini tanlang</option>
            {subjects.map((subj, idx) => (
              <option key={idx} value={subj}>
                {subj}
              </option>
            ))}
          </select>
        </div>

        {/* Izoh Field */}
        <div style={{ marginBottom: '32px' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#1a1a2e', marginBottom: '8px' }}>
            <span style={{ color: '#ef4444' }}>*</span> Izoh
          </label>
          <div style={{ border: '1px solid #e5e7eb', borderRadius: '10px', overflow: 'hidden' }}>
            {/* Toolbar */}
            <div style={{
              background: '#f9fafb',
              borderBottom: '1px solid #e5e7eb',
              padding: '12px 16px',
              display: 'flex',
              gap: '4px',
              alignItems: 'center',
              flexWrap: 'wrap'
            }}>
              <button
                type="button"
                style={{
                  padding: '6px 10px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#1a1a2e',
                  borderRadius: '4px',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}
                title="Bold"
              >
                H1
              </button>
              <button
                type="button"
                style={{
                  padding: '6px 10px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#1a1a2e',
                  borderRadius: '4px',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}
                title="Heading 2"
              >
                H2
              </button>
              <select style={{
                padding: '6px 8px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                fontSize: '13px',
                color: '#1a1a2e',
                outline: 'none'
              }}>
                <option>Sans Serif</option>
              </select>
              <select style={{
                padding: '6px 8px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                fontSize: '13px',
                color: '#1a1a2e',
                outline: 'none'
              }}>
                <option>Normal</option>
              </select>
              <button
                type="button"
                style={{
                  padding: '6px 10px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#1a1a2e',
                  borderRadius: '4px',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}
                title="Bold"
              >
                B
              </button>
              <button
                type="button"
                style={{
                  padding: '6px 10px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontStyle: 'italic',
                  color: '#1a1a2e',
                  borderRadius: '4px',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}
                title="Italic"
              >
                I
              </button>
              <button
                type="button"
                style={{
                  padding: '6px 10px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  textDecoration: 'underline',
                  color: '#1a1a2e',
                  borderRadius: '4px',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}
                title="Underline"
              >
                U
              </button>
              <button
                type="button"
                style={{
                  padding: '6px 10px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  color: '#1a1a2e',
                  borderRadius: '4px',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}
                title="Strikethrough"
              >
                <del>S</del>
              </button>
              <button
                type="button"
                style={{
                  padding: '6px 10px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  color: '#1a1a2e',
                  borderRadius: '4px',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}
                title="Quote"
              >
                "
              </button>
              <button
                type="button"
                style={{
                  padding: '6px 10px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  color: '#1a1a2e',
                  borderRadius: '4px',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}
                title="List"
              >
                ≡
              </button>
              <button
                type="button"
                style={{
                  padding: '6px 10px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  color: '#1a1a2e',
                  borderRadius: '4px',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}
                title="Ordered List"
              >
                1.
              </button>
              <button
                type="button"
                style={{
                  padding: '6px 10px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  color: '#1a1a2e',
                  borderRadius: '4px',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}
                title="Align"
              >
                ⟨
              </button>
            </div>
            {/* Textarea */}
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Vazifa haqida batafsil ma'lumot kiriting..."
              style={{
                width: '100%',
                padding: '16px',
                minHeight: '200px',
                fontSize: '13px',
                color: '#1a1a2e',
                border: 'none',
                outline: 'none',
                resize: 'vertical',
                boxSizing: 'border-box',
                fontFamily: 'inherit'
              }}
            />
          </div>
        </div>

        {/* File Upload Area */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          style={{
            border: dragActive ? '2px dashed #7c4dff' : '2px dashed #d1d5db',
            borderRadius: '10px',
            padding: '40px',
            textAlign: 'center',
            background: dragActive ? '#f3f0ff' : 'transparent',
            transition: 'all 0.2s',
            marginBottom: '32px',
            cursor: 'pointer'
          }}
        >
          <CloudUploadOutlined style={{
            fontSize: 40,
            color: '#9ca3af',
            marginBottom: '12px'
          }} />
          <p style={{
            margin: '0 0 8px 0',
            fontSize: '13px',
            color: '#6b7280',
            fontWeight: 500
          }}>
            Faylni tanglash yoki shu yerga tashlang
          </p>
          <p style={{
            margin: 0,
            fontSize: '12px',
            color: '#9ca3af'
          }}>
            PNG, JPG, GIF, PDF hangchasi qabul qilinadi. Maksimal hajmi 5MB
          </p>
        </div>

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'flex-end',
          paddingTop: '24px',
          borderTop: '1px solid #e5e7eb'
        }}>
          <button
            onClick={() => navigate(`/classes/${id}`)}
            disabled={loading}
            style={{
              padding: '10px 24px',
              borderRadius: '10px',
              border: '1px solid #d1d5db',
              background: 'white',
              color: '#1a1a2e',
              fontWeight: 600,
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'background 0.2s',
              opacity: loading ? 0.5 : 1
            }}
            onMouseEnter={(e) => !loading && (e.target.style.background = '#f3f4f6')}
            onMouseLeave={(e) => (e.target.style.background = 'white')}
          >
            Bekor qilish
          </button>
          <button
            onClick={handleSave}
            disabled={loading || !subject.trim() || !description.trim()}
            style={{
              padding: '10px 24px',
              borderRadius: '10px',
              background: !subject.trim() || !description.trim() ? '#9ca3af' : 'linear-gradient(to right, #16a34a, #15803d)',
              color: 'white',
              fontWeight: 600,
              fontSize: '13px',
              border: 'none',
              cursor: (!subject.trim() || !description.trim() || loading) ? 'not-allowed' : 'pointer',
              transition: 'box-shadow 0.2s',
              opacity: (!subject.trim() || !description.trim() || loading) ? 0.7 : 1
            }}
            onMouseEnter={(e) => {
              if (subject.trim() && description.trim() && !loading) {
                e.target.style.boxShadow = '0 4px 12px rgba(22, 163, 74, 0.3)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = 'none';
            }}
          >
            {loading ? 'Saqlanmoqda...' : 'E\'lon qilish'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateHomework;
