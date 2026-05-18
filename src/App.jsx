import { useState, useEffect } from 'react';
import { 
  Compass, 
  Calendar, 
  Activity, 
  Clock, 
  TrendingUp, 
  User, 
  ShieldAlert, 
  Sparkles, 
  Heart, 
  Coins, 
  Briefcase, 
  GraduationCap, 
  CheckCircle2,
  Info,
  BookOpen,
  MapPin,
  Moon,
  Sun,
  ChevronRight,
  Star
} from 'lucide-react';

export default function App() {
  const [selectedYear, setSelectedYear] = useState('2026');
  const [activeDirection, setActiveDirection] = useState('NE');
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const timelineData = {
    '2026': {
      year: '2026 (10.01 - 12.31)',
      status: 'Ээлтэй, Шинэ эхлэл',
      rating: 95,
      type: 'success',
      desc: 'Ажил амьдралын бүтэмж 80-88% байна. Юуг ч сурч мэдэхэд бэлэн, ажлын байр, шинэ зүйл нээгдэнэ. Амжилтын дээд хязгаар 98-99%-д хүрнэ. Үүлэн өргийг гарч, алсын бараа харах чухал үе.',
      tips: 'Идэвхтэй байвал амьдрал дээгүүр байна. Сайн бүхний хаалга нээлттэй.'
    },
    '2027': {
      year: '2027 он',
      status: 'Тэгш, Тогтвортой',
      rating: 85,
      type: 'stable',
      desc: 'Ажил амьдрал тэгш, туйлын тогтвортой байна. Дотоод тэнцвэрээ хадгалж, сууриа бэхжүүлэх жил.',
      tips: 'Үр дүн сайтай. Гэвч 4-р улиралд болон дараагийн мөчлөгүүдэд анхааралтай байх хэрэгтэй.'
    },
    '2028': {
      year: '2028 он',
      status: 'Амжилттай, Бүтээлч',
      rating: 90,
      type: 'success',
      desc: 'Амжилттай ажиллаж, зорьсон зүйлс бүтэмжтэй байна. Өөрийн авьяас чадвар, хүч хөдөлмөрийг бүрэн дайчлах үе.',
      tips: 'Төслийг амжилттай дуусгах, шинэ хөрөнгө оруулалт хийхэд тохиромжтой.'
    },
    '2029': {
      year: '2029 он',
      status: 'Ая Тухтай',
      rating: 88,
      type: 'stable',
      desc: 'Ажил амьдрал ая тухтай, тайван замаар урагшилна. Сэтгэл санаа тайван, тогтуун байх жил.',
      tips: 'Гэр бүл, хувийн амьдралдаа цаг гаргаж, эрч хүчээ сэлбэхэд тохиромжтой.'
    },
    '2030': {
      year: '2030 он',
      status: 'Анхаарах жил',
      rating: 40,
      type: 'warning',
      desc: 'Эд хөрөнгө буурах, ажил бүтэмжгүй болох, юмс хумигдах хандлагатай. Осол аваар, өвдөж зовох зэрэг сөрөг зүйлс нэлээн хэд дахин тохиож болзошгүй тул маш хянуур байх шаардлагатай.',
      tips: 'Анхаарал сонор сэрэмжээ дээд цэгт нь байлгаж, томоохон эрсдэлтэй алхам, хөрөнгө оруулалтаас татгалз.'
    },
    '2031': {
      year: '2031 он',
      status: 'Шинэ гарц, Сэргэлт',
      rating: 92,
      type: 'success',
      desc: 'Шинэ цаг үе, шинэ гарц гаргалгаа нээгдэж, ирээдүйгээ сайхан болгох, шинэ юмыг эхлүүлэхэд туйлын тааламжтай цаг үе ирнэ.',
      tips: 'Удаан төлөвлөсөн шинэ санаа, бизнесээ зоригтой эхлүүл.'
    },
    '2032': {
      year: '2032 он',
      status: 'Арвин Баян жил',
      rating: 94,
      type: 'success',
      desc: '2031 онтой ижил үр дүнтэй, маш арвин бүтээмжтэй, санхүүгийн хувьд өсөлттэй баян жил болно.',
      tips: 'Хөрөнгө хуримтлуулах, өөрийн байр сууриа улам баталгаажуулах.'
    },
    '2033': {
      year: '2033 он',
      status: 'Амжилтын үүд ба Саад',
      rating: 60,
      type: 'warning',
      desc: 'Амжилтын үүдэнд ирж үр дүн 88-90 хувьтай байх боловч гэнэт мөнгө багасаж, ажил бүтэмжгүй болох, зогсонги байдалд орох зэрэг сорилтууд тулгарна.',
      tips: 'Зарлагаа эрс бууруулж, орлогоо нэмэгдүүлэх тал дээр ухаалаг хэмнэлтэд шилж.'
    },
    '2034-2035': {
      year: '2034, 2035 он',
      status: 'Сэтгэл Хангалуун, Баян',
      rating: 90,
      type: 'success',
      desc: 'Маш баян жилүүд болно. Ерөнхий үр дүн ойролцоо тэнцүү байх ба амьдралдаа сэтгэл хангалуун, тайван амьдрах нөхцөл бүрдэнэ.',
      tips: 'Олсон амжилт, хөрөнгөө бататган, тогтвортой урсгалыг хадгалах.'
    },
    '2036': {
      year: '2036 он',
      status: 'Эрүүл мэндэд анхаарах',
      rating: 50,
      type: 'warning',
      desc: 'Өөрийн болон ойр дотны хүмүүсийн эрүүл мэнд, сэтгэл санааны байдалд онцгойлон анхаарах жил. Санаа зовох асуудлууд гарч болзошгүй.',
      tips: 'Урьдчилан сэргийлэх үзлэгт хамрагдаж, гэр бүлийн харилцаандаа дулаан уур амьсгал бүрдүүл.'
    },
    '2037': {
      year: '2037 он',
      status: 'Дотоод Тэмцэл, Ухаарал',
      rating: 70,
      type: 'stable',
      desc: 'Өөртэйгөө тэмцэлдэх, өөрийгөө танин мэдэх үе. Аливаад туршлага, логикоор хандаж, буруу эсвэл эргэлзээтэй зүйлээс татгалзах нь зөв.',
      tips: 'Мэргэн ухаан, туршлагадаа найдаж, бодлогогүй шийдвэрээс зайлсхий.'
    }
  };

  const compassDirections = {
    'NW_H': {
      title: 'Баруун-Баруун-Хойд (270° - 287°)',
      role: 'Хувийн амьдралын зүг',
      color: 'from-amber-400 to-orange-600',
      glow: 'shadow-amber-500/20',
      points: [
        'Туслах, дэмжих хүн гарч ирнэ',
        'Гэр бүл, хувийн амьдралд баяртай сайн үйлс тохионо',
        'Шинэ зүйл сурах, шинэ хүнтэй танилцах таатай боломж'
      ]
    },
    'NE': {
      title: 'Хойд-Зүүн-Хойд (5° - 50°)',
      role: 'Эд баялаг, Санхүүгийн зүг',
      color: 'from-emerald-400 to-teal-600',
      glow: 'shadow-emerald-500/20',
      points: [
        'Материаллаг зүйлс, өмч хөрөнгө нэмэгдэнэ',
        'Мөнгө, санхүүгийн амжилт даллана',
        'Шинэ ажлын байр, орлогын үүсвэр нээгдэх боломжтой'
      ]
    },
    'NW_S': {
      title: 'Баруун-Хойд (317° - 2°)',
      role: 'Нийгмийн харилцаа, Карьер',
      color: 'from-sky-400 to-blue-600',
      glow: 'shadow-sky-500/20',
      points: [
        'Бусадтай харилцах харилцаа эрс сайжирна',
        'Нийгэмд үзүүлэх үнэлэмж, нэр хүнд өснө',
        'Карьер дээшлэх, гарын үсэг, тамга зурах чухал шийдвэрүүд гарна'
      ]
    },
    'SW': {
      title: 'Урд-Баруун-Урд (83° - 128°)',
      role: 'Анхаарах, Болгоомжлох зүг',
      color: 'from-rose-400 to-red-600',
      glow: 'shadow-rose-500/20',
      points: [
        'Таарахгүй, үл бүтэх хүмүүсээс хол байх',
        'Үл ойлголцол, маргаан зөрчлөөс сэргийлэх',
        'Бие өвдөх, эрчим хүч буурахаас хамгаалж анхааралтай байх'
      ]
    }
  };

  return (
    <div className={`min-h-screen bg-[#05060b] text-slate-200 font-sans selection:bg-indigo-500/30 transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Dynamic Cosmic Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-blue-600/5 blur-[100px] rounded-full"></div>
        
        {/* Animated Stars */}
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              width: Math.random() * 2 + 'px',
              height: Math.random() * 2 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 5 + 's',
              opacity: Math.random() * 0.5 + 0.2
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        
        {/* Glass Header */}
        <header className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Sparkles className="w-3 h-3 mr-2" />
                  Хувийн зурхайн танилцуулга
                </span>
                <span className="text-xs text-slate-500 font-medium">Хугацаа: 2024.10.01 — 2026.10.01</span>
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-2">
                  БАТЧУЛУУН <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200">УНДРАХ</span>
                </h1>
                <p className="text-slate-400 max-w-2xl text-lg leading-relaxed">
                  Улс, байгууллагын нөлөөллөөр ажил амьдралд амжилт гарах, карьер дээшлэх, шинийг сурч мэдэх онцгой ээлтэй мөчлөгийн зураглал.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 bg-white/[0.03] border border-white/5 p-5 rounded-2xl group hover:border-amber-500/30 transition-colors duration-500">
              <div className="relative">
                <div className="absolute inset-0 bg-amber-500/20 blur-xl rounded-full group-hover:bg-amber-500/40 transition-colors"></div>
                <div className="relative p-4 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
                  <Star className="w-8 h-8 animate-[spin_10s_linear_infinite]" />
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold mb-1">Ерөнхий Нөлөөлөл</div>
                <div className="text-lg font-bold text-amber-100">Алба Эрэг одны ивээл</div>
                <div className="text-xs text-slate-400">Ноён нуруу тэгш, сүлд хийморь өндөр</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-2 mt-8">
            {[
              { id: 'overview', label: 'Ерөнхий төлөв', icon: Activity },
              { id: 'compass', label: 'Ээлтэй зүгүүд', icon: Compass },
              { id: 'timeline', label: 'Алсын төлөвлөгөө', icon: Calendar }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all duration-300 border ${
                  activeTab === tab.id
                    ? 'bg-indigo-500 text-white border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.3)]'
                    : 'bg-white/[0.03] text-slate-400 border-white/5 hover:bg-white/[0.06] hover:text-slate-200'
                }`}
              >
                <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'animate-pulse' : ''}`} />
                {tab.label}
              </button>
            ))}
          </nav>
        </header>

        {/* Content Sections */}
        <main className="space-y-12">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              
              {/* Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Хийж буй зүйл', val: '80%', icon: Briefcase, color: 'indigo', desc: 'Одоогийн ажил, төслийн бүтээмж.' },
                  { label: 'Ажлын үр дүн', val: '85%', icon: TrendingUp, color: 'emerald', desc: 'Шийдвэр ба урт хугацааны үр өгөөж.' },
                  { label: 'Санхүүгийн байдал', val: '88%', icon: Coins, color: 'amber', desc: 'Мөнгөн урсгал ба ашиг орлого.' },
                  { label: 'Хувийн амьдрал', val: '90%', icon: Heart, color: 'rose', desc: 'Гэр бүл, дотны хүмүүсийн харилцаа.' }
                ].map((item, i) => (
                  <div key={i} className="group relative bg-white/[0.02] backdrop-blur-md border border-white/10 p-6 rounded-3xl hover:bg-white/[0.04] transition-all duration-500">
                    <div className={`absolute top-0 left-0 w-full h-1 bg-${item.color}-500/50 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                    <div className="flex justify-between items-start mb-6">
                      <div className={`p-3 bg-${item.color}-500/10 text-${item.color}-400 rounded-2xl`}>
                        <item.icon className="w-6 h-6" />
                      </div>
                      <span className="text-3xl font-black text-white">{item.val}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-200 mb-1">{item.label}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed mb-4">{item.desc}</p>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-${item.color}-500 rounded-full group-hover:shadow-[0_0_10px_rgba(var(--color-${item.color}-500),0.5)] transition-all duration-1000`}
                        style={{ width: item.val }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Dependency Panel */}
                <div className="lg:col-span-5 bg-white/[0.02] backdrop-blur-xl border border-white/10 p-8 rounded-3xl flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-3 mb-2">
                      <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                        <Info className="w-5 h-5" />
                      </div>
                      Амьдралын хамаарал
                    </h3>
                    <p className="text-sm text-slate-400 mb-8">Ирэх жилүүдийн амжилтын үндэс суурь хаанаас хамааралтай вэ?</p>
                    
                    <div className="space-y-8">
                      <div>
                        <div className="flex justify-between text-sm font-bold mb-3">
                          <span className="text-indigo-300">Нийгэм, хүрээлэл, харилцаа</span>
                          <span className="text-white">85%</span>
                        </div>
                        <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.4)]" style={{ width: '85%' }}></div>
                        </div>
                        <p className="text-xs text-slate-500 mt-3 leading-relaxed">Нийгмийн харилцааг идэвхжүүлэх, зөв түншүүд болон эргэн тойрны дэмжлэгийг ашиглах нь гол түлхүүр.</p>
                      </div>

                      <div>
                        <div className="flex justify-between text-sm font-bold mb-3">
                          <span className="text-amber-300">Өөрийн хичээл зүтгэл, эрч хүч</span>
                          <span className="text-white">15%</span>
                        </div>
                        <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.4)]" style={{ width: '15%' }}></div>
                        </div>
                        <p className="text-xs text-slate-500 mt-3 leading-relaxed">Ганцаараа зүтгэхээс илүү хамтын ажиллагаа, бусдад нээлттэй байх нь үр дүнг хурдасгана.</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 pt-6 border-t border-white/5 flex items-center gap-4">
                    <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="text-sm text-slate-400">Ерөнхий бүтэмжийн харьцаа: <strong className="text-white">9/10 (90%)</strong></span>
                  </div>
                </div>

                {/* Decision Pillars */}
                <div className="lg:col-span-7 bg-white/[0.02] backdrop-blur-xl border border-white/10 p-8 rounded-3xl">
                  <h3 className="text-xl font-bold text-white flex items-center gap-3 mb-2">
                    <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
                      <User className="w-5 h-5" />
                    </div>
                    Шийдвэр гаргах 4 тулгуур
                  </h3>
                  <p className="text-sm text-slate-400 mb-8">Аливаа чухал алхам хийхдээ дараах хүчин зүйлийг гол хэмжүүр болгоно:</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { icon: Coins, label: 'Санхүү', color: 'indigo', desc: 'Орлого нэмэгдүүлэх, ашигтай хөрөнгө оруулалт.' },
                      { icon: Heart, label: 'Гэр бүл', color: 'rose', desc: 'Уур амьсгал болон ойр дотныхоо дэмжлэг.' },
                      { icon: Briefcase, label: 'Карьер', color: 'amber', desc: 'Алсын мөрөөдөл, зорилго ба ажлын чиг.' },
                      { icon: GraduationCap, label: 'Хөгжил', color: 'emerald', desc: 'Мэдлэг, туршлагаа баяжуулах үйл явц.' }
                    ].map((pillar, i) => (
                      <div key={i} className="group p-5 bg-white/[0.03] border border-white/5 rounded-2xl hover:border-white/10 transition-colors">
                        <div className="flex gap-4">
                          <div className={`p-3 bg-${pillar.color}-500/10 text-${pillar.color}-400 rounded-xl group-hover:scale-110 transition-transform`}>
                            <pillar.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-white mb-1">{pillar.label}</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">{pillar.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex items-center gap-4">
                    <div className="px-3 py-1 bg-amber-500/20 text-amber-300 text-[10px] font-black uppercase tracking-widest rounded-full">Proton Status</div>
                    <p className="text-xs text-amber-200/70 font-medium italic">Гал барилдагатай (Түргэн шуурхай), Хурдан нэгдэж хөгжих шинж чанартай.</p>
                  </div>
                </div>
              </div>

              {/* Timing and Health */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white/[0.02] border border-white/10 p-8 rounded-3xl">
                  <h3 className="text-xl font-bold text-white flex items-center gap-3 mb-6">
                    <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                      <Clock className="w-5 h-5" />
                    </div>
                    Амжилтын цаг хугацаа
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center justify-between group hover:border-amber-500/20 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl group-hover:bg-amber-500/20 transition-colors">
                          <Sun className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-200">Хамгийн идэвхтэй цонх</div>
                          <div className="text-xs text-slate-500">17:55 — 07:40 хүртэл</div>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-amber-500/10 text-amber-400 text-[10px] font-bold uppercase rounded-full border border-amber-500/20">Active</span>
                    </div>
                    <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center justify-between group hover:border-indigo-500/20 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl group-hover:bg-indigo-500/20 transition-colors">
                          <Moon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-200">Оргил үе (Peak)</div>
                          <div className="text-xs text-slate-500">Шөнийн 00:48:30</div>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase rounded-full border border-indigo-500/20">Optimal</span>
                    </div>
                  </div>
                  <p className="mt-6 text-[11px] text-slate-500 leading-relaxed bg-white/[0.02] p-4 rounded-xl border border-white/5">
                    <span className="text-indigo-400 font-bold mr-1">💡 Тэмдэглэл:</span>
                    Эдгээр цагууд нь өдөрт 4-5 минутаар урагшилж явдаг бөгөөд 30 хоногт дунджаар 2 цагаар өөрчлөгддөгийг тооцно уу.
                  </p>
                </div>

                <div className="bg-white/[0.02] border border-white/10 p-8 rounded-3xl">
                  <h3 className="text-xl font-bold text-white flex items-center gap-3 mb-6">
                    <div className="p-2 bg-rose-500/10 rounded-lg text-rose-400">
                      <Activity className="w-5 h-5" />
                    </div>
                    Эрүүл мэндийн сэргийлэлт
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { area: 'Тархи, магнай', risk: 'Стресс, даралт.' },
                      { area: 'Нуруу, мөр', risk: 'Мэдрэлийн судал.' },
                      { area: 'Бөөр, шээс', risk: 'Тогтмол хянах.' },
                      { area: 'Хоолой', risk: 'Булчирхай.' }
                    ].map((h, i) => (
                      <div key={i} className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl">
                        <div className="text-xs font-bold text-rose-300 mb-1">{h.area}</div>
                        <p className="text-[11px] text-slate-500 leading-relaxed">{h.risk}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-2">
                    <span className="text-xs text-slate-500 mr-2">Сэргийлэх:</span>
                    {['Хооллолт', 'Дасгал', 'Амралт'].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-white/5 text-slate-400 text-[10px] font-bold rounded-full border border-white/10">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: COMPASS */}
          {activeTab === 'compass' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center animate-in fade-in slide-in-from-right-4 duration-700">
              <div className="lg:col-span-6 flex flex-col items-center">
                <div className="relative group">
                  {/* Compass Outer Glow */}
                  <div className="absolute inset-[-40px] bg-indigo-500/10 blur-[80px] rounded-full opacity-50 group-hover:opacity-80 transition-opacity"></div>
                  
                  {/* Main Compass UI */}
                  <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full border-8 border-white/5 bg-[#0a0c14] shadow-[0_0_50px_rgba(0,0,0,0.5)] flex items-center justify-center">
                    
                    {/* Ring Details */}
                    <div className="absolute inset-4 rounded-full border border-white/5"></div>
                    <div className="absolute inset-12 rounded-full border border-white/10 border-dashed animate-[spin_60s_linear_infinite]"></div>
                    
                    {/* Direction Buttons */}
                    {[
                      { id: 'NE', pos: 'top-12 right-12', label: 'NE', color: 'emerald' },
                      { id: 'NW_H', pos: 'top-12 left-12', label: 'NW+', color: 'amber' },
                      { id: 'NW_S', pos: 'bottom-24 left-8', label: 'NW', color: 'sky' },
                      { id: 'SW', pos: 'bottom-16 right-20', label: 'SW', color: 'rose' }
                    ].map((d) => (
                      <button
                        key={d.id}
                        onClick={() => setActiveDirection(d.id)}
                        className={`absolute ${d.pos} w-16 h-16 rounded-full flex items-center justify-center font-black text-xs transition-all duration-500 z-20 ${
                          activeDirection === d.id
                            ? `bg-${d.color}-500 text-white shadow-[0_0_25px_rgba(var(--color-${d.color}-500),0.6)] scale-110 border-4 border-white/20`
                            : 'bg-white/5 text-slate-500 border border-white/10 hover:bg-white/10 hover:text-slate-300'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}

                    {/* Compass Needle */}
                    <div 
                      className="absolute w-1.5 h-40 md:h-52 bg-transparent pointer-events-none transition-transform duration-1000 cubic-bezier(0.34, 1.56, 0.64, 1)"
                      style={{
                        transform: `rotate(${
                          activeDirection === 'NE' ? '45' : 
                          activeDirection === 'NW_H' ? '315' : 
                          activeDirection === 'NW_S' ? '290' : '135'
                        }deg)`
                      }}
                    >
                      <div className="h-1/2 w-full bg-gradient-to-t from-white to-amber-400 rounded-full shadow-[0_0_20px_rgba(251,191,36,0.6)]"></div>
                      <div className="h-1/2 w-full bg-white/10 rounded-full"></div>
                    </div>

                    {/* Center Point */}
                    <div className="absolute w-6 h-6 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] border-4 border-slate-900 z-10"></div>
                  </div>
                </div>
                <p className="mt-12 text-slate-500 text-sm font-medium">Чиглэл дээр дарж дэлгэрэнгүй мэдээлэл харна уу.</p>
              </div>

              <div className="lg:col-span-6">
                <div className={`relative bg-white/[0.02] backdrop-blur-2xl border border-white/10 p-8 md:p-10 rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-700`}>
                  <div className={`absolute top-0 left-0 w-3 h-full bg-gradient-to-b ${compassDirections[activeDirection].color}`}></div>
                  
                  <div className="pl-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-2 h-2 rounded-full animate-ping bg-${activeDirection === 'SW' ? 'rose' : 'emerald'}-400`}></div>
                      <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">{compassDirections[activeDirection].role}</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black text-white mb-8">{compassDirections[activeDirection].title}</h2>

                    <div className="space-y-4">
                      {compassDirections[activeDirection].points.map((p, i) => (
                        <div key={i} className="flex gap-5 p-5 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/[0.08] transition-colors">
                          <div className={`mt-1 p-1 rounded-lg ${activeDirection === 'SW' ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                            {activeDirection === 'SW' ? <ShieldAlert className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
                          </div>
                          <p className="text-slate-200 font-medium leading-relaxed">{p}</p>
                        </div>
                      ))}
                    </div>

                    <div className={`mt-10 p-6 rounded-2xl border ${
                      activeDirection === 'SW' 
                        ? 'bg-rose-500/10 border-rose-500/20 text-rose-200/80' 
                        : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200/80'
                    }`}>
                      <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                        {activeDirection === 'SW' ? <ShieldAlert className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                        {activeDirection === 'SW' ? 'Эрчим хүчний анхааруулга:' : 'Таатай боломж:'}
                      </h4>
                      <p className="text-xs leading-relaxed">
                        {activeDirection === 'SW' 
                          ? 'Энэ зүг нь амьдралын чухал шийдвэр гаргах, шинэ ажил эхлэхэд тохиромжгүй тул аливаа хэрэг маргаан, эрсдэлтэй алхмуудаас зайлсхийхийг зөвлөж байна.'
                          : 'Зурхайд заасан зүг рүү ширээгээ харуулан сууж ажиллах, уулзалт товлох, шийдвэр гаргах нь бүтээмж болон амжилт олох магадлалыг эрс нэмэгдүүлнэ.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: TIMELINE */}
          {activeTab === 'timeline' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-left-4 duration-700">
              <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-white/[0.02] border border-white/10 p-8 rounded-3xl shadow-xl">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-white flex items-center gap-3">
                    <Calendar className="w-6 h-6 text-amber-400" /> Ирээдүйн 12 жил
                  </h3>
                  <p className="text-slate-400 text-sm">2026 — 2037 оны урт хугацааны чиг хандлага.</p>
                </div>
                <div className="flex gap-4">
                  {[
                    { label: 'Ээлтэй', color: 'bg-emerald-500' },
                    { label: 'Тэгш', color: 'bg-amber-500' },
                    { label: 'Анхаарах', color: 'bg-rose-500' }
                  ].map(c => (
                    <div key={c.label} className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-slate-400">
                      <div className={`w-2 h-2 rounded-full ${c.color}`}></div>
                      {c.label}
                    </div>
                  ))}
                </div>
              </header>

              {/* Year Scroller */}
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-3">
                {Object.keys(timelineData).map((year) => {
                  const data = timelineData[year];
                  const isSelected = selectedYear === year;
                  const colorMap = { success: 'emerald', stable: 'amber', warning: 'rose' };
                  const color = colorMap[data.type];

                  return (
                    <button
                      key={year}
                      onClick={() => setSelectedYear(year)}
                      className={`relative group p-4 rounded-2xl border transition-all duration-500 flex flex-col items-center justify-center gap-2 overflow-hidden ${
                        isSelected
                          ? `bg-${color}-500/20 border-${color}-500/50 shadow-[0_0_20px_rgba(var(--color-${color}-500),0.2)]`
                          : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                      }`}
                    >
                      <span className={`text-xs font-black transition-colors ${isSelected ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}>{year}</span>
                      <div className={`w-2 h-2 rounded-full bg-${color}-500 ${isSelected ? 'animate-pulse' : 'opacity-40'}`}></div>
                      <div className={`absolute inset-0 bg-gradient-to-t from-${color}-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                    </button>
                  );
                })}
              </div>

              {/* Year Details */}
              <div className="relative bg-white/[0.02] backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 md:p-12 overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[100px] pointer-events-none"></div>
                
                <div className="flex flex-col lg:flex-row justify-between gap-12 border-b border-white/10 pb-10 mb-10">
                  <div className="space-y-4">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-${timelineData[selectedYear].type === 'success' ? 'emerald' : timelineData[selectedYear].type === 'stable' ? 'amber' : 'rose'}-500/10 text-${timelineData[selectedYear].type === 'success' ? 'emerald' : timelineData[selectedYear].type === 'stable' ? 'amber' : 'rose'}-400 border border-current/20`}>
                      {timelineData[selectedYear].status}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black text-white">{timelineData[selectedYear].year}</h2>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <div className="text-right">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Амжилтын түвшин</span>
                      <span className="text-5xl font-black text-white leading-none">{timelineData[selectedYear].rating}<span className="text-2xl text-slate-600">%</span></span>
                    </div>
                    <div className="w-48 h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                      <div 
                        className={`h-full bg-gradient-to-r ${
                          timelineData[selectedYear].type === 'success' ? 'from-emerald-600 to-emerald-400' :
                          timelineData[selectedYear].type === 'stable' ? 'from-amber-600 to-amber-400' : 'from-rose-600 to-rose-400'
                        } rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: `${timelineData[selectedYear].rating}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 text-slate-400">
                      <BookOpen className="w-5 h-5" />
                      <h4 className="text-sm font-black uppercase tracking-widest">Зурхайн ерөнхий төлөв</h4>
                    </div>
                    <p className="text-xl text-slate-200 leading-relaxed font-medium">
                      {timelineData[selectedYear].desc}
                    </p>
                  </div>
                  <div className="bg-white/[0.03] border border-white/10 p-8 rounded-3xl relative">
                    <div className="flex items-center gap-3 text-amber-400 mb-6">
                      <Sparkles className="w-5 h-5" />
                      <h4 className="text-sm font-black uppercase tracking-widest">Зөвлөмж & Анхааруулга</h4>
                    </div>
                    <p className="text-slate-300 leading-relaxed mb-8">
                      {timelineData[selectedYear].tips}
                    </p>
                    <div className="flex items-start gap-3 p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl">
                      <Info className="w-5 h-5 text-indigo-400 shrink-0" />
                      <p className="text-[11px] text-slate-500 leading-relaxed italic">
                        Зөвлөгөөг дагаснаар учирч болох эрсдэлээс 50%-иас дээш хамгаалж, амжилтаа бататгах боломжтой.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Additional Tips Footer Section */}
          <section className="mt-20 pt-12 border-t border-white/5">
            <h3 className="text-2xl font-black text-white flex items-center gap-3 mb-10">
              <BookOpen className="w-6 h-6 text-amber-400" /> Амжилт олох стратег
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: BookOpen, title: 'Жагсаалт хөтлөх', color: 'indigo', desc: 'Биет нотебүүк ашиглах нь тархины санах ойг цэгцэлж, амжилт гаргахад тусална.' },
                { icon: Clock, title: 'Хугацаа ба Чиглэл', color: 'amber', desc: 'Аливаа ажил эхлүүлэхдээ хугацааг нарийн тодорхойлж, ээлтэй зүгээ заавал сонгоно уу.' },
                { icon: MapPin, title: 'Орон зай ба Өнгө', color: 'emerald', desc: 'Гэрэлтүүлэг болон ээлтэй өнгүүдийг ашиглан сэтгэл ханамж, анхаарлыг дээшлүүлнэ үү.' }
              ].map((tip, i) => (
                <div key={i} className="group p-8 bg-white/[0.02] border border-white/10 rounded-[2rem] hover:bg-white/[0.05] transition-all duration-500">
                  <div className={`p-4 bg-${tip.color}-500/10 text-${tip.color}-400 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform`}>
                    <tip.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-black text-white mb-3">{tip.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{tip.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        <footer className="mt-24 py-12 border-t border-white/5 text-center space-y-4">
          <p className="text-sm text-slate-500 font-medium">© 2026 Б. Ундрах — Хувийн Одон Орны Зурхайн Инфографик</p>
          <div className="flex justify-center gap-6">
            <div className="text-[10px] text-slate-600 uppercase tracking-widest font-bold px-4 py-2 border border-white/5 rounded-full">Calculated Precisely</div>
            <div className="text-[10px] text-slate-600 uppercase tracking-widest font-bold px-4 py-2 border border-white/5 rounded-full">Interactive Dashboard</div>
          </div>
        </footer>
      </div>
    </div>
  );
}
