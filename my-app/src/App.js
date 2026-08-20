
import ProfileCard from './Components/ProfileCard';
import './App.css';

const members = [
  { id: 1, name: 'วริศราภรณ์', nickname: 'ต้นน้ำ',
    major: 'เทคโนโลยีสารสนเทศ', favorites: ['สีฟ้า', 'แมว'] },
  { id: 2, name: 'เพลงพิณ', nickname: 'เพลง',
    major: 'เทคโนโลยีสารสนเทศ', favorites: ['สีชมพู', 'เล่นเกม'] },
  { id: 3, name: 'ณัฐกฤตา', nickname: 'โอปอ',
    major: 'เทคโนโลยีสารสนเทศ', favorites: ['สีดำ', 'ดูหนัง'] }
];

function App() {
  return (
    <div className="container">
      <h1>สมาชิกกลุ่มของเรา</h1>
      <div className="card-row">
        {members.map((m) => (
          <ProfileCard
            key={m.id}
            name={m.name}
            nickname={m.nickname}
            major={m.major}
            favorites={m.favorites}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
/*import Header from './Components/Header';
import MovieList from './Components/MovieList';
import Footer from './Components/Footer';
import Greeting from './Components/Greeting';
import Card from './Components/Card';


const students = [
  { id: 1, name: 'ฝน',   year: 3 },
  { id: 2, name: 'เต้ย', year: 2 },
  { id: 3, name: 'มายด์', year: 4 },
];



function App() {
  return (
    <div>
      <Card title="ประกาศ">
    <p>สัปดาห์หน้าเรียนเรื่อง <b>State & Forms</b></p>
    <p>อย่าลืม push การบ้านขึ้น GitHub!</p>
      <h1>รายชื่อนักศึกษา</h1>
      {students.map((s) => (
        <Greeting key={s.id} name={s.name} year={s.year} />
      ))}
      </Card>
    </div>
  );
}

export default App;*/