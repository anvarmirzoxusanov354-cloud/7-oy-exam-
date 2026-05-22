import { useState, useEffect } from 'react';
import { 
  GroupOutlined, 
  MenuBookOutlined, 
  SchoolOutlined, 
  CardGiftcardOutlined,
  PeopleAltOutlined,
  ExpandMore
} from '@mui/icons-material';
import { Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';

const BASE = 'https://najot-edu.softwareengineer.uz/api/v1';

const StatCard = ({ icon: Icon, label, value, loading }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50 flex flex-col items-center transition-all hover:shadow-md">
    <Icon className="text-purple-400 mb-2" />
    <span className="text-[10px] text-gray-400 font-bold uppercase mb-1">{label}</span>
    {loading ? (
      <div className="w-8 h-7 bg-gray-100 rounded animate-pulse mt-0.5" />
    ) : (
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    )}
  </div>
);

const Dashboard = () => {
  const [counts, setCounts] = useState({
    students: null,
    teachers: null,
    groups: null,
    courses: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) { setLoading(false); return; }

    const headers = { Authorization: `Bearer ${token}` };

    // Barcha kerakli endpointlardan parallel ravishda ma'lumot olamiz
    Promise.all([
      // GET /api/v1/students — talabalar soni
      fetch(`${BASE}/students?page=1&limit=1`, { headers })
        .then(r => r.ok ? r.json() : null)
        .catch(() => null),

      // GET /api/v1/teachers — o'qituvchilar soni
      fetch(`${BASE}/teachers`, { headers })
        .then(r => r.ok ? r.json() : null)
        .catch(() => null),

      // GET /api/v1/groups/all — guruhlar soni
      fetch(`${BASE}/groups/all`, { headers })
        .then(r => r.ok ? r.json() : null)
        .catch(() => null),

      // GET /api/v1/courses — kurslar soni
      fetch(`${BASE}/courses`, { headers })
        .then(r => r.ok ? r.json() : null)
        .catch(() => null),
    ]).then(([studentsData, teachersData, groupsData, coursesData]) => {
      // Students count
      let studentsCount = 0;
      if (studentsData) {
        if (typeof studentsData.total === 'number') studentsCount = studentsData.total;
        else if (typeof studentsData.count === 'number') studentsCount = studentsData.count;
        else if (Array.isArray(studentsData)) studentsCount = studentsData.length;
        else if (Array.isArray(studentsData.data)) studentsCount = studentsData.data.length;
        else if (studentsData.data && typeof studentsData.data.total === 'number') studentsCount = studentsData.data.total;
        else if (studentsData.data && Array.isArray(studentsData.data.items)) studentsCount = studentsData.data.items.length;
        else if (studentsData.data && typeof studentsData.data.count === 'number') studentsCount = studentsData.data.count;
      }

      // Teachers count
      let teachersCount = 0;
      if (teachersData) {
        if (Array.isArray(teachersData)) teachersCount = teachersData.length;
        else if (Array.isArray(teachersData.data)) teachersCount = teachersData.data.length;
        else if (Array.isArray(teachersData.teachers)) teachersCount = teachersData.teachers.length;
        else if (Array.isArray(teachersData.items)) teachersCount = teachersData.items.length;
        else if (typeof teachersData.total === 'number') teachersCount = teachersData.total;
        else if (teachersData.data && Array.isArray(teachersData.data.items)) teachersCount = teachersData.data.items.length;
      }
      // localStorage ga saqlash (boshqa sahifalar uchun)
      localStorage.setItem('teachersCount', teachersCount);

      // Groups count
      let groupsCount = 0;
      if (groupsData) {
        if (Array.isArray(groupsData)) groupsCount = groupsData.length;
        else if (Array.isArray(groupsData.data)) groupsCount = groupsData.data.length;
        else if (Array.isArray(groupsData.groups)) groupsCount = groupsData.groups.length;
        else if (Array.isArray(groupsData.items)) groupsCount = groupsData.items.length;
        else if (typeof groupsData.total === 'number') groupsCount = groupsData.total;
        else if (groupsData.data && Array.isArray(groupsData.data.items)) groupsCount = groupsData.data.items.length;
      }

      // Courses count
      let coursesCount = 0;
      if (coursesData) {
        if (Array.isArray(coursesData)) coursesCount = coursesData.length;
        else if (Array.isArray(coursesData.data)) coursesCount = coursesData.data.length;
        else if (Array.isArray(coursesData.courses)) coursesCount = coursesData.courses.length;
        else if (Array.isArray(coursesData.items)) coursesCount = coursesData.items.length;
        else if (typeof coursesData.total === 'number') coursesCount = coursesData.total;
      }

      setCounts({ students: studentsCount, teachers: teachersCount, groups: groupsCount, courses: coursesCount });
      setLoading(false);
    });
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-1">Salom, creator!</h1>
        <p className="text-gray-400 text-sm">Najotedu platformasiga xush kelibsiz!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          icon={GroupOutlined}
          label="Guruhlar"
          value={counts.groups ?? 0}
          loading={loading}
        />
        <StatCard
          icon={MenuBookOutlined}
          label="Kurslar"
          value={counts.courses ?? 0}
          loading={loading}
        />
        <StatCard
          icon={SchoolOutlined}
          label="Talabalar"
          value={counts.students ?? 0}
          loading={loading}
        />
        <StatCard
          icon={CardGiftcardOutlined}
          label="Sovg'alar"
          value={3}
          loading={false}
        />
        <StatCard
          icon={PeopleAltOutlined}
          label="O'qituvchilar"
          value={counts.teachers ?? 0}
          loading={loading}
        />
      </div>

      <div className="shadow-sm">
        <Accordion sx={{ borderRadius: '16px !important', '&:before': { display: 'none' }, border: '1px solid #f9fafb' }}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls="panel1a-content"
            id="panel1a-header"
            sx={{ px: 3, py: 1 }}
          >
            <Typography sx={{ fontSize: '14px', fontWeight: 'bold', color: '#374151' }}>Dars Jadvali</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ py: 10, display: 'flex', justifyContent: 'center' }}>
            <Typography sx={{ color: '#9ca3af', fontSize: '14px' }}>
              Ma'lumotlar mavjud emas
            </Typography>
          </AccordionDetails>
        </Accordion>
      </div>
    </div>
  );
};

export default Dashboard;

