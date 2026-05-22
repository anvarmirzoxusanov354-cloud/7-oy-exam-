import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SearchOutlined } from '@mui/icons-material';

const AddStudentsToGroup = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudents, setSelectedStudents] = useState([]);

  // Mock student data
  const allStudents = [
    { id: 1, name: 'All Valiyev' },
    { id: 2, name: 'Salim Godimov' },
    { id: 3, name: 'Bobur' },
    { id: 4, name: 'Qodir Salimov' },
  ];

  // Filter students based on search query
  const filteredStudents = allStudents.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Toggle student selection
  const toggleStudent = (studentId) => {
    setSelectedStudents(prev =>
      prev.includes(studentId)
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  // Handle save
  const handleSave = () => {
    console.log('Selected students:', selectedStudents);
    navigate(`/classes/${id}`);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-[16px] shadow-[0_10px_40px_rgba(0,0,0,0.15)] max-w-[480px] w-full overflow-hidden">
        {/* ── Modal Header ── */}
        <div className="px-6 py-6">
          <h2 className="m-0 text-[20px] font-bold text-[#1a1a2e] mb-2">Talaba qo'shish</h2>
          <p className="m-0 text-[13px] text-[#6b7280]">Bitta yoki bir nechta talabani tanlang</p>
        </div>

        {/* ── Divider ── */}
        <div className="border-t border-[#e5e7eb]"></div>

        {/* ── Search Input ── */}
        <div className="px-6 py-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Talaba qidirish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 pl-10 bg-[#f9fafb] border border-[#e5e7eb] rounded-[10px] text-[13px] text-[#1a1a2e] placeholder-[#9ca3af] focus:outline-none focus:border-[#7c4dff] focus:bg-white transition-colors"
            />
            <SearchOutlined
              style={{
                fontSize: 16,
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9ca3af',
              }}
            />
          </div>
        </div>

        {/* ── Students List ── */}
        <div className="max-h-[300px] overflow-y-auto border-t border-[#e5e7eb]">
          {filteredStudents.length > 0 ? (
            <div className="divide-y divide-[#e5e7eb]">
              {filteredStudents.map(student => (
                <div
                  key={student.id}
                  onClick={() => toggleStudent(student.id)}
                  className="px-6 py-3 hover:bg-[#f9fafb] transition-colors cursor-pointer flex items-center gap-3"
                >
                  <input
                    type="checkbox"
                    checked={selectedStudents.includes(student.id)}
                    onChange={(e) => {
                      e.stopPropagation();
                      toggleStudent(student.id);
                    }}
                    className="w-4 h-4 rounded border-[#d1d5db] text-[#7c4dff] cursor-pointer accent-[#7c4dff]"
                  />
                  <span className="text-[13px] text-[#1a1a2e] font-medium">{student.name}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-8 text-center text-[#9ca3af] text-[13px]">
              Talabalar topilmadi
            </div>
          )}
        </div>

        {/* ── Divider ── */}
        <div className="border-t border-[#e5e7eb]"></div>

        {/* ── Action Buttons ── */}
        <div className="px-6 py-4 flex gap-3 justify-end bg-[#f9fafb]">
          <button
            onClick={() => navigate(`/classes/${id}`)}
            className="px-6 py-2 rounded-[10px] border border-[#d1d5db] bg-white text-[#1a1a2e] font-semibold text-[13px] hover:bg-[#f3f4f6] transition-colors cursor-pointer"
          >
            Bekor qilish
          </button>
          <button
            onClick={handleSave}
            disabled={selectedStudents.length === 0}
            className="px-6 py-2 rounded-[10px] bg-gradient-to-r from-[#7c4dff] to-[#5b7fff] text-white font-semibold text-[13px] hover:shadow-md transition-all cursor-pointer border-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Saqlash
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddStudentsToGroup;
