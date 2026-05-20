import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Baby,
  Bell,
  Building2,
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Edit3,
  Heart,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Scissors,
  Search,
  Sparkles,
  Star,
  User,
  Users,
  Wallet,
  Waves,
  XCircle,
} from 'lucide-react';
import './styles.css';

const cities = ['Новосибирск', 'Москва', 'Санкт-Петербург'];

const districtsByCity = {
  Новосибирск: ['Любой район', 'Центр', 'Горский', 'Заельцовский', 'Октябрьский', 'Академгородок'],
  Москва: ['Любой район', 'Белорусская', 'Автозаводская', 'Сокол', 'Таганская', 'Перово'],
  'Санкт-Петербург': ['Любой район', 'Центр', 'Петроградская', 'Василеостровская', 'Московская'],
};

const audiences = [
  { id: 'women', name: 'Женщина', icon: User },
  { id: 'men', name: 'Мужчина', icon: Users },
  { id: 'kids', name: 'Дети', icon: Baby },
];

const services = [
  { id: 'haircut', name: 'Стрижка', category: 'Волосы', from: 1200, duration: '45-70 мин', icon: Scissors },
  { id: 'coloring', name: 'Окрашивание', category: 'Волосы', from: 2600, duration: '90-160 мин', icon: Sparkles },
  { id: 'styling', name: 'Укладка', category: 'Волосы', from: 900, duration: '30-60 мин', icon: Heart },
  { id: 'manicure', name: 'Маникюр', category: 'Ногти', from: 1000, duration: '60-90 мин', icon: Sparkles },
  { id: 'pedicure', name: 'Педикюр', category: 'Ногти', from: 1500, duration: '70-100 мин', icon: Sparkles },
  { id: 'brows', name: 'Брови', category: 'Лицо', from: 700, duration: '30-45 мин', icon: Heart },
  { id: 'makeup', name: 'Макияж', category: 'Лицо', from: 1800, duration: '50-90 мин', icon: Heart },
  { id: 'massage', name: 'Массаж', category: 'Тело', from: 1900, duration: '50-80 мин', icon: Waves },
  { id: 'spa', name: 'SPA-уход', category: 'Тело', from: 2400, duration: '80-120 мин', icon: Waves },
];

const serviceCategories = ['Все', 'Волосы', 'Ногти', 'Лицо', 'Тело'];

const scenarios = [
  { id: 'urgent', title: 'Мне срочно', short: 'по ближайшему времени', icon: Clock3 },
  { id: 'budget', title: 'Бюджетный', short: 'по минимальной цене', icon: Wallet },
  { id: 'near', title: 'Рядом', short: 'по расстоянию', icon: MapPin },
  { id: 'rating', title: 'Лучший рейтинг', short: 'по отзывам клиентов', icon: Star },
];

const masters = [
  {
    id: 1,
    name: 'Анна Морозова',
    services: ['haircut', 'coloring', 'styling', 'manicure'],
    audiences: ['women', 'kids'],
    city: 'Новосибирск',
    district: 'Центр',
    salon: 'Kosa Studio, Горский микрорайон, 1',
    price: 1800,
    slot: '10:30',
    timePeriod: 'morning',
    distance: 2.4,
    rating: 4.9,
    reviews: 128,
    experience: '6 лет',
    specialization: 'Стилист-универсал',
    tags: ['форма лица', 'окрашивание', 'детские стрижки'],
  },
  {
    id: 2,
    name: 'Даниил Ким',
    services: ['haircut', 'styling', 'massage'],
    audiences: ['men', 'kids'],
    city: 'Новосибирск',
    district: 'Горский',
    salon: 'Beauty Point, ул. Немировича-Данченко',
    price: 1400,
    slot: '13:00',
    timePeriod: 'day',
    distance: 0.8,
    rating: 4.7,
    reviews: 84,
    experience: '4 года',
    specialization: 'Барбер и мастер восстановления',
    tags: ['барбер', 'быстро', 'рядом с метро'],
  },
  {
    id: 3,
    name: 'Мария Соколова',
    services: ['manicure', 'pedicure', 'brows', 'haircut'],
    audiences: ['women', 'men'],
    city: 'Новосибирск',
    district: 'Центр',
    salon: 'Nails Room, Красный проспект',
    price: 1100,
    slot: '11:15',
    timePeriod: 'morning',
    distance: 1.6,
    rating: 4.8,
    reviews: 96,
    experience: '5 лет',
    specialization: 'Маникюр и уход за руками',
    tags: ['покрытие', 'укрепление', 'аккуратно'],
  },
  {
    id: 4,
    name: 'Елена Волкова',
    services: ['manicure', 'pedicure', 'spa', 'massage'],
    audiences: ['women'],
    city: 'Новосибирск',
    district: 'Октябрьский',
    salon: 'Gorod Beauty, ул. Кирова',
    price: 2100,
    slot: '09:45',
    timePeriod: 'morning',
    distance: 3.1,
    rating: 4.95,
    reviews: 156,
    experience: '8 лет',
    specialization: 'Nail-дизайн и SPA-уход',
    tags: ['премиум', 'дизайн', 'высокий рейтинг'],
  },
  {
    id: 5,
    name: 'Игорь Лебедев',
    services: ['massage', 'spa'],
    audiences: ['men', 'women'],
    city: 'Новосибирск',
    district: 'Заельцовский',
    salon: 'Relax Lab, Дуси Ковальчук',
    price: 2500,
    slot: '15:30',
    timePeriod: 'day',
    distance: 1.1,
    rating: 4.85,
    reviews: 112,
    experience: '7 лет',
    specialization: 'Спортивный массаж',
    tags: ['спина', 'спорт', 'восстановление'],
  },
  {
    id: 6,
    name: 'Алина Орлова',
    services: ['massage', 'spa', 'brows', 'makeup', 'styling'],
    audiences: ['women'],
    city: 'Новосибирск',
    district: 'Академгородок',
    salon: 'Soft Touch, Морской проспект',
    price: 1900,
    slot: '18:20',
    timePeriod: 'evening',
    distance: 2.0,
    rating: 4.75,
    reviews: 73,
    experience: '3 года',
    specialization: 'Расслабляющий уход',
    tags: ['вечер', 'мягкий уход', 'визаж'],
  },
  {
    id: 10,
    name: 'Наталья Белова',
    services: ['haircut', 'coloring', 'styling'],
    audiences: ['women'],
    city: 'Новосибирск',
    district: 'Заельцовский',
    salon: 'Hair Form, ул. Дачная',
    price: 1600,
    slot: '17:10',
    timePeriod: 'evening',
    distance: 1.4,
    rating: 4.78,
    reviews: 88,
    experience: '5 лет',
    specialization: 'Стрижки и укладки',
    tags: ['вечер', 'форма', 'волосы'],
  },
  {
    id: 11,
    name: 'Ксения Артамонова',
    services: ['haircut', 'coloring', 'makeup', 'brows'],
    audiences: ['women', 'kids'],
    city: 'Новосибирск',
    district: 'Центр',
    salon: 'Image Lab, ул. Орджоникидзе',
    price: 2200,
    slot: '14:00',
    timePeriod: 'day',
    distance: 0.9,
    rating: 4.92,
    reviews: 134,
    experience: '7 лет',
    specialization: 'Комплексный образ',
    tags: ['образ', 'макияж', 'дети'],
  },
  {
    id: 12,
    name: 'Виктория Ланская',
    services: ['manicure', 'pedicure', 'spa'],
    audiences: ['women'],
    city: 'Новосибирск',
    district: 'Центр',
    salon: 'Eco Nail Bar, ул. Советская',
    price: 1750,
    slot: '19:00',
    timePeriod: 'evening',
    distance: 1.2,
    rating: 4.86,
    reviews: 102,
    experience: '6 лет',
    specialization: 'Маникюр и педикюр',
    tags: ['ногти', 'вечер', 'премиум'],
  },
  {
    id: 13,
    name: 'Артем Власов',
    services: ['haircut', 'massage'],
    audiences: ['men'],
    city: 'Новосибирск',
    district: 'Октябрьский',
    salon: 'Manspace, ул. Большевистская',
    price: 1500,
    slot: '20:10',
    timePeriod: 'evening',
    distance: 2.7,
    rating: 4.68,
    reviews: 59,
    experience: '3 года',
    specialization: 'Мужская стрижка и уход',
    tags: ['мужчины', 'вечер', 'массаж'],
  },
  {
    id: 7,
    name: 'Ольга Романова',
    services: ['coloring', 'haircut', 'makeup'],
    audiences: ['women'],
    city: 'Москва',
    district: 'Белорусская',
    salon: 'Color Hall, Васильевская',
    price: 3200,
    slot: '12:40',
    timePeriod: 'day',
    distance: 1.3,
    rating: 4.88,
    reviews: 141,
    experience: '9 лет',
    specialization: 'Колорист и стилист',
    tags: ['airtouch', 'тонирование', 'образ'],
  },
  {
    id: 8,
    name: 'Павел Сергеев',
    services: ['haircut', 'brows'],
    audiences: ['men'],
    city: 'Москва',
    district: 'Сокол',
    salon: 'Men Cut, Ленинградский проспект',
    price: 1700,
    slot: '16:10',
    timePeriod: 'day',
    distance: 0.6,
    rating: 4.72,
    reviews: 61,
    experience: '5 лет',
    specialization: 'Мужские стрижки',
    tags: ['барбер', 'борода', 'брови'],
  },
  {
    id: 9,
    name: 'Софья Миронова',
    services: ['manicure', 'pedicure', 'brows', 'makeup'],
    audiences: ['women', 'kids'],
    city: 'Санкт-Петербург',
    district: 'Центр',
    salon: 'Beauty Line, Невский',
    price: 1500,
    slot: '14:20',
    timePeriod: 'day',
    distance: 1.9,
    rating: 4.82,
    reviews: 90,
    experience: '4 года',
    specialization: 'Ногтевой сервис и макияж',
    tags: ['маникюр', 'макияж', 'дети'],
  },
  {
    id: 14,
    name: 'Диана Кравцова',
    services: ['brows', 'makeup', 'styling'],
    audiences: ['women'],
    city: 'Москва',
    district: 'Таганская',
    salon: 'Face Studio, ул. Марксистская',
    price: 2300,
    slot: '10:00',
    timePeriod: 'morning',
    distance: 2.2,
    rating: 4.91,
    reviews: 118,
    experience: '6 лет',
    specialization: 'Макияж и брови',
    tags: ['макияж', 'брови', 'события'],
  },
  {
    id: 15,
    name: 'Михаил Орлов',
    services: ['massage', 'spa'],
    audiences: ['men', 'women'],
    city: 'Москва',
    district: 'Автозаводская',
    salon: 'Body Care, Автозаводская',
    price: 2800,
    slot: '18:40',
    timePeriod: 'evening',
    distance: 1.7,
    rating: 4.79,
    reviews: 77,
    experience: '5 лет',
    specialization: 'Массаж и восстановление',
    tags: ['спина', 'тело', 'вечер'],
  },
  {
    id: 16,
    name: 'Лилия Федорова',
    services: ['haircut', 'coloring', 'styling'],
    audiences: ['women', 'kids'],
    city: 'Санкт-Петербург',
    district: 'Петроградская',
    salon: 'Soft Color, Каменноостровский',
    price: 2400,
    slot: '11:40',
    timePeriod: 'morning',
    distance: 1.5,
    rating: 4.89,
    reviews: 104,
    experience: '8 лет',
    specialization: 'Цвет и форма волос',
    tags: ['цвет', 'стрижка', 'дети'],
  },
  {
    id: 17,
    name: 'Роман Тихонов',
    services: ['haircut', 'brows'],
    audiences: ['men'],
    city: 'Санкт-Петербург',
    district: 'Московская',
    salon: 'Barber Light, Московский проспект',
    price: 1600,
    slot: '13:30',
    timePeriod: 'day',
    distance: 0.7,
    rating: 4.73,
    reviews: 69,
    experience: '4 года',
    specialization: 'Барбер',
    tags: ['мужчины', 'борода', 'рядом'],
  },
  {
    id: 18,
    name: 'Александра Белецкая',
    services: ['manicure', 'pedicure', 'brows'],
    audiences: ['women', 'kids'],
    city: 'Санкт-Петербург',
    district: 'Василеостровская',
    salon: 'Nude Beauty, 7-я линия',
    price: 1300,
    slot: '16:50',
    timePeriod: 'day',
    distance: 2.4,
    rating: 4.81,
    reviews: 92,
    experience: '5 лет',
    specialization: 'Ногтевой сервис',
    tags: ['ногти', 'дети', 'брови'],
  },
];

const salons = [
  {
    id: 'kosa',
    name: 'Kosa Studio',
    city: 'Новосибирск',
    district: 'Центр',
    address: 'Горский микрорайон, 1',
    admin: 'Ольга Смирнова',
    masterIds: [1, 3, 11, 12],
  },
  {
    id: 'beauty-point',
    name: 'Beauty Point',
    city: 'Новосибирск',
    district: 'Горский',
    address: 'ул. Немировича-Данченко',
    admin: 'Екатерина Ли',
    masterIds: [2, 13],
  },
  {
    id: 'relax-lab',
    name: 'Relax Lab',
    city: 'Новосибирск',
    district: 'Заельцовский',
    address: 'ул. Дуси Ковальчук',
    admin: 'Марина Ветрова',
    masterIds: [5, 6, 10],
  },
];

const today = '2026-05-21';

const initialAppointments = [
  { id: 101, salonId: 'kosa', masterId: 1, serviceId: 'haircut', client: 'Екатерина Романова', phone: '+7 913 111-22-33', date: '2026-05-21', time: '10:30', duration: 60, status: 'confirmed', note: 'Стрижка до плеч, нужна консультация по форме.' },
  { id: 102, salonId: 'kosa', masterId: 3, serviceId: 'manicure', client: 'Алина Петрова', phone: '+7 913 222-33-44', date: '2026-05-21', time: '11:15', duration: 80, status: 'confirmed', note: 'Маникюр с укреплением, нюд.' },
  { id: 103, salonId: 'kosa', masterId: 11, serviceId: 'makeup', client: 'Дарья Новикова', phone: '+7 913 333-44-55', date: '2026-05-21', time: '14:00', duration: 90, status: 'confirmed', note: 'Вечерний образ для мероприятия.' },
  { id: 104, salonId: 'kosa', masterId: 12, serviceId: 'pedicure', client: 'Мария Егорова', phone: '+7 913 444-55-66', date: '2026-05-21', time: '19:00', duration: 90, status: 'pending', note: 'Клиент просил подтвердить за 2 часа.' },
  { id: 105, salonId: 'beauty-point', masterId: 2, serviceId: 'haircut', client: 'Илья Орлов', phone: '+7 913 555-66-77', date: '2026-05-21', time: '13:00', duration: 50, status: 'confirmed', note: 'Мужская стрижка, короткие виски.' },
  { id: 106, salonId: 'relax-lab', masterId: 5, serviceId: 'massage', client: 'Сергей Фомин', phone: '+7 913 666-77-88', date: '2026-05-21', time: '15:30', duration: 70, status: 'confirmed', note: 'Болит спина после тренировки.' },
  { id: 107, salonId: 'kosa', masterId: 1, serviceId: 'coloring', client: 'Валерия Белая', phone: '+7 913 777-88-99', date: '2026-05-22', time: '12:00', duration: 150, status: 'confirmed', note: 'Тонирование и уход.' },
  { id: 108, salonId: 'kosa', masterId: 3, serviceId: 'brows', client: 'Оксана Ларионова', phone: '+7 913 888-99-00', date: '2026-05-24', time: '16:20', duration: 40, status: 'confirmed', note: 'Коррекция и окрашивание бровей.' },
  { id: 109, salonId: 'kosa', masterId: 12, serviceId: 'manicure', client: 'Кристина Миронова', phone: '+7 913 123-45-67', date: '2026-05-27', time: '18:30', duration: 90, status: 'confirmed', note: 'Дизайн, референс в телефоне.' },
  { id: 110, salonId: 'kosa', masterId: 11, serviceId: 'haircut', client: 'София Громова', phone: '+7 913 234-56-78', date: '2026-05-29', time: '10:00', duration: 70, status: 'confirmed', note: 'Детская стрижка.' },
  { id: 111, salonId: 'beauty-point', masterId: 13, serviceId: 'massage', client: 'Павел Андреев', phone: '+7 913 345-67-89', date: '2026-05-30', time: '20:10', duration: 60, status: 'confirmed', note: 'Шея и плечи.' },
  { id: 112, salonId: 'relax-lab', masterId: 6, serviceId: 'spa', client: 'Анна Гусева', phone: '+7 913 456-78-90', date: '2026-05-31', time: '18:20', duration: 100, status: 'pending', note: 'SPA-уход, подарочный сертификат.' },
];

const rub = new Intl.NumberFormat('ru-RU');

function slotToMinutes(slot) {
  const [hours, minutes] = slot.split(':').map(Number);
  return hours * 60 + minutes;
}

function serviceName(id) {
  return services.find((service) => service.id === id)?.name || 'Услуга';
}

function audienceName(id) {
  return audiences.find((audience) => audience.id === id)?.name || 'Клиент';
}

function getReason(master, scenarioId) {
  if (scenarioId === 'urgent') return `Свободное окно в ${master.slot}. Подходит, если нужна запись сегодня без ожидания.`;
  if (scenarioId === 'budget') return `Цена ${rub.format(master.price)} ₽. Хороший вариант, если важно уложиться в бюджет.`;
  if (scenarioId === 'near') return `До салона ${master.distance} км. Удобно, если важна дорога и район.`;
  return `Рейтинг ${master.rating} на основе ${master.reviews} отзывов. Подходит, если важнее качество и доверие.`;
}

function scoreMaster(master, filters) {
  let score = 0;
  if (filters.scenario === 'urgent') score += Math.max(0, 900 - slotToMinutes(master.slot)) / 20;
  if (filters.scenario === 'budget') score += Math.max(0, 3500 - master.price) / 80;
  if (filters.scenario === 'near') score += Math.max(0, 6 - master.distance) * 4;
  if (filters.scenario === 'rating') score += master.rating * 7 + master.reviews / 20;
  score += master.rating * 2;
  if (master.distance <= 1.5) score += 3;
  return Math.round(score);
}

function getFilteredMasters(filters) {
  return masters
    .filter((master) => master.city === filters.city)
    .filter((master) => filters.district === 'Любой район' || master.district === filters.district)
    .filter((master) => master.services.includes(filters.service))
    .filter((master) => master.audiences.includes(filters.audience))
    .filter((master) => master.price <= filters.maxPrice)
    .filter((master) => master.rating >= filters.minRating)
    .filter((master) => filters.timePeriod === 'any' || master.timePeriod === filters.timePeriod)
    .map((master) => ({ ...master, score: scoreMaster(master, filters) }))
    .sort((a, b) => {
      if (filters.scenario === 'urgent') return slotToMinutes(a.slot) - slotToMinutes(b.slot);
      if (filters.scenario === 'budget') return a.price - b.price;
      if (filters.scenario === 'near') return a.distance - b.distance;
      return b.rating - a.rating || b.reviews - a.reviews;
    });
}

function App() {
  const [activePage, setActivePage] = useState('booking');
  const [appointments, setAppointments] = useState(initialAppointments);
  const [masterPortalFocus, setMasterPortalFocus] = useState(null);
  const [filters, setFilters] = useState({
    city: 'Новосибирск',
    district: 'Любой район',
    service: 'haircut',
    audience: 'women',
    scenario: 'urgent',
    maxPrice: 3000,
    minRating: 4.6,
    timePeriod: 'any',
  });
  const [serviceCategory, setServiceCategory] = useState('Все');

  const districts = districtsByCity[filters.city];
  const results = useMemo(() => getFilteredMasters(filters), [filters]);
  const topResults = results.slice(0, 6);
  const visibleServices = services.filter((service) => serviceCategory === 'Все' || service.category === serviceCategory);

  function updateFilter(key, value) {
    setFilters((current) => {
      const next = { ...current, [key]: value };
      if (key === 'city') next.district = 'Любой район';
      return next;
    });
  }

  function selectCategory(category) {
    setServiceCategory(category);
    if (category !== 'Все') {
      const firstInCategory = services.find((service) => service.category === category);
      const currentService = services.find((service) => service.id === filters.service);
      if (firstInCategory && currentService?.category !== category) {
        updateFilter('service', firstInCategory.id);
      }
    }
  }

  function book(master, serviceId = filters.service) {
    alert(`Запись подтверждена: ${master.name}, ${serviceName(serviceId)}, ${master.slot}.`);
  }

  function updateAppointment(id, patch) {
    setAppointments((current) => current.map((appointment) => (
      appointment.id === id ? { ...appointment, ...patch } : appointment
    )));
  }

  function createAppointment(appointment) {
    setAppointments((current) => [...current, appointment]);
    setMasterPortalFocus({ masterId: appointment.masterId, appointmentId: appointment.id });
  }

  function cancelAppointment(id) {
    updateAppointment(id, { status: 'cancelled' });
  }

  function notifyClient(appointment) {
    alert(`Клиенту ${appointment.client} отправлено уведомление: ${serviceName(appointment.serviceId)} ${appointment.date} в ${appointment.time}.`);
  }

  function notifyMaster(appointment) {
    const master = masters.find((item) => item.id === appointment.masterId);
    alert(`Мастеру ${master?.name} отправлено сообщение по записи клиента ${appointment.client}.`);
  }

  return (
    <main className="app-shell">
      <Header activePage={activePage} onNavigate={setActivePage} />
      {activePage === 'booking' && (
        <>
          <Hero />
          <BookingPage
            filters={filters}
            districts={districts}
            results={results}
            topResults={topResults}
            serviceCategory={serviceCategory}
            visibleServices={visibleServices}
            updateFilter={updateFilter}
            selectCategory={selectCategory}
            setFilters={setFilters}
            onBook={book}
          />
        </>
      )}
      {activePage === 'services' && <ServicesPage onPick={(serviceId) => { updateFilter('service', serviceId); setActivePage('booking'); }} />}
      {activePage === 'masters' && <MastersPage onBook={book} />}
      {activePage === 'masterPortal' && (
        <MasterPortal
          appointments={appointments}
          focus={masterPortalFocus}
          onCancel={cancelAppointment}
          onNotifyClient={notifyClient}
        />
      )}
      {activePage === 'adminPortal' && (
        <AdminPortal
          appointments={appointments}
          onCreate={createAppointment}
          onUpdate={updateAppointment}
          onCancel={cancelAppointment}
          onNotifyClient={notifyClient}
          onNotifyMaster={notifyMaster}
        />
      )}
    </main>
  );
}

function Header({ activePage, onNavigate }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark"><Scissors size={22} /></div>
        <div>
          <strong>Собери мастера</strong>
          <span>beauty booking service</span>
        </div>
      </div>
      <nav className="desktop-nav">
        <button className={activePage === 'booking' ? 'active' : ''} type="button" onClick={() => onNavigate('booking')}>Подбор</button>
        <button className={activePage === 'services' ? 'active' : ''} type="button" onClick={() => onNavigate('services')}>Услуги</button>
        <button className={activePage === 'masters' ? 'active' : ''} type="button" onClick={() => onNavigate('masters')}>Мастера</button>
        <button className={activePage === 'masterPortal' ? 'active' : ''} type="button" onClick={() => onNavigate('masterPortal')}>Мастеру</button>
        <button className={activePage === 'adminPortal' ? 'active' : ''} type="button" onClick={() => onNavigate('adminPortal')}>Администратору</button>
      </nav>
      <a className="phone-link" href="tel:+73830000000"><Phone size={17} /> +7 383 000-00-00</a>
      <button className="menu-button" type="button" aria-label="Меню"><Menu size={22} /></button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="overline">MVP онлайн-записи для салонов</span>
        <h1>Подбор мастера красоты по услуге, месту и сценарию</h1>
        <p>Полноценный frontend-сервис: выбирайте город, район, аудиторию, услугу, бюджет, рейтинг и удобное время. Алгоритм объясняет, почему мастер попал в выдачу.</p>
        <div className="hero-actions">
          <a href="#booking">Начать подбор</a>
          <div><b>9 услуг</b><span>волосы, ногти, лицо, тело</span></div>
          <div><b>3 города</b><span>mock data без backend</span></div>
        </div>
      </div>
      <div className="hero-dashboard">
        <div className="mini-card large">
          <span>Ближайшее окно</span>
          <b>09:45</b>
          <small>Елена Волкова · SPA-уход</small>
        </div>
        <div className="mini-card"><span>Средний рейтинг</span><b>4.82</b></div>
        <div className="mini-card"><span>Цена от</span><b>700 ₽</b></div>
        <div className="mini-card wide"><span>Популярное</span><b>Стрижка · Маникюр · Массаж</b></div>
      </div>
    </section>
  );
}

function BookingPage({
  filters,
  districts,
  results,
  topResults,
  serviceCategory,
  visibleServices,
  updateFilter,
  selectCategory,
  setFilters,
  onBook,
}) {
  return (
    <section id="booking" className="workspace">
      <aside className="filter-panel">
        <PanelTitle overline="Конструктор" title="Соберите подбор" text="Настройте услугу, клиента, район и критерии. Результаты обновляются сразу." />

        <div className="field-grid two">
          <SelectField label="Город" value={filters.city} onChange={(value) => updateFilter('city', value)} options={cities} />
          <SelectField label="Район" value={filters.district} onChange={(value) => updateFilter('district', value)} options={districts} />
        </div>

        <ControlBlock label="Для кого услуга">
          <div className="segmented">
            {audiences.map((audience) => {
              const Icon = audience.icon;
              return (
                <button
                  key={audience.id}
                  type="button"
                  className={filters.audience === audience.id ? 'active' : ''}
                  onClick={() => updateFilter('audience', audience.id)}
                >
                  <Icon size={18} />
                  {audience.name}
                </button>
              );
            })}
          </div>
        </ControlBlock>

        <ControlBlock label="Услуга">
          <div className="category-tabs">
            {serviceCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={serviceCategory === category ? 'active' : ''}
                onClick={() => selectCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="services-board">
            {visibleServices.map((service) => (
              <ServiceTile
                key={service.id}
                service={service}
                active={filters.service === service.id}
                onClick={() => updateFilter('service', service.id)}
              />
            ))}
          </div>
        </ControlBlock>

        <ControlBlock label="Сценарий подбора">
          <div className="scenario-board">
            {scenarios.map((scenario) => {
              const Icon = scenario.icon;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  className={filters.scenario === scenario.id ? 'active' : ''}
                  onClick={() => updateFilter('scenario', scenario.id)}
                >
                  <Icon size={19} />
                  <b>{scenario.title}</b>
                  <span>{scenario.short}</span>
                </button>
              );
            })}
          </div>
        </ControlBlock>
      </aside>

      <section className="results-area">
        <div className="toolbar">
          <div>
            <span className="overline">Результаты</span>
            <h2>{serviceName(filters.service)} для: {audienceName(filters.audience).toLowerCase()}</h2>
            <p>{filters.city}, {filters.district.toLowerCase()} · найдено {results.length}</p>
          </div>
          <div className="search-box">
            <Search size={18} />
            <span>{scenarios.find((scenario) => scenario.id === filters.scenario)?.title}</span>
          </div>
        </div>

        <div className="advanced-filters">
          <RangeField label="Цена до" value={filters.maxPrice} min={1000} max={5000} step={100} suffix="₽" onChange={(value) => updateFilter('maxPrice', value)} />
          <RangeField label="Рейтинг от" value={filters.minRating} min={4.5} max={5} step={0.05} onChange={(value) => updateFilter('minRating', value)} />
          <SelectField label="Время" value={filters.timePeriod} onChange={(value) => updateFilter('timePeriod', value)} options={[
            { value: 'any', label: 'Любое' },
            { value: 'morning', label: 'Утро' },
            { value: 'day', label: 'День' },
            { value: 'evening', label: 'Вечер' },
          ]} />
        </div>

        <StatsStrip results={results} />

        {topResults.length > 0 ? (
          <div className="master-grid">
            {topResults.map((master, index) => (
              <MasterCard
                key={master.id}
                master={master}
                index={index}
                filters={filters}
                onBook={onBook}
              />
            ))}
          </div>
        ) : (
          <EmptyState onReset={() => setFilters((current) => ({ ...current, district: 'Любой район', maxPrice: 5000, minRating: 4.5, timePeriod: 'any' }))} />
        )}
      </section>
    </section>
  );
}

function ServicesPage({ onPick }) {
  return (
    <section className="catalog-page">
      <PageHero
        overline="Каталог услуг"
        title="Все beauty-направления в одном сервисе"
        text="Разделы раскрыты отдельно: волосы, ногти, лицо и тело. Выберите услугу, чтобы сразу перейти к подбору мастера."
      />
      {serviceCategories.filter((category) => category !== 'Все').map((category) => (
        <section className="catalog-section" key={category}>
          <div className="catalog-section-head">
            <span>{category}</span>
            <h2>{category === 'Волосы' ? 'Стрижки, цвет и укладки' : category === 'Ногти' ? 'Маникюр и педикюр' : category === 'Лицо' ? 'Брови и макияж' : 'Массаж и SPA'}</h2>
          </div>
          <div className="service-catalog-grid">
            {services.filter((service) => service.category === category).map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-catalog-card" key={service.id}>
                  <Icon size={30} />
                  <span>{service.category}</span>
                  <h3>{service.name}</h3>
                  <p>{service.duration} · от {rub.format(service.from)} ₽</p>
                  <ul>
                    <li>подбор мастера по рейтингу и цене</li>
                    <li>фильтр по городу, району и аудитории</li>
                    <li>мгновенная онлайн-запись в mock-режиме</li>
                  </ul>
                  <button type="button" onClick={() => onPick(service.id)}>Подобрать мастера</button>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </section>
  );
}

function MastersPage({ onBook }) {
  return (
    <section className="catalog-page">
      <PageHero
        overline="Мастера"
        title="Команда специалистов по городам"
        text="Все mock-мастера сервиса собраны на отдельной странице. В каждом городе показаны специализация, услуги, рейтинг, салон и ближайшее время."
      />
      {cities.map((city) => {
        const cityMasters = masters.filter((master) => master.city === city);
        return (
          <section className="catalog-section" key={city}>
            <div className="catalog-section-head">
              <span>{city}</span>
              <h2>{cityMasters.length} мастеров</h2>
            </div>
            <div className="all-masters-grid">
              {cityMasters.map((master, index) => (
                <MasterCard
                  key={master.id}
                  master={master}
                  index={index}
                  filters={{ scenario: 'rating', service: master.services[0] }}
                  onBook={onBook}
                />
              ))}
            </div>
          </section>
        );
      })}
    </section>
  );
}

function PageHero({ overline, title, text }) {
  return (
    <header className="page-hero">
      <span className="overline">{overline}</span>
      <h1>{title}</h1>
      <p>{text}</p>
    </header>
  );
}

function MasterPortal({ appointments, focus, onCancel, onNotifyClient }) {
  const [masterId, setMasterId] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const master = masters.find((item) => item.id === Number(masterId));
  const masterAppointments = appointments.filter((appointment) => appointment.masterId === Number(masterId));
  const todayAppointments = masterAppointments
    .filter((appointment) => appointment.date === today)
    .sort((a, b) => a.time.localeCompare(b.time));
  const selected = masterAppointments.find((appointment) => appointment.id === selectedId) || todayAppointments[0] || masterAppointments[0];

  useEffect(() => {
    if (!focus) return;
    setMasterId(focus.masterId);
    setSelectedId(focus.appointmentId);
  }, [focus]);

  return (
    <section className="portal-page">
      <PageHero
        overline="Кабинет мастера"
        title="Личное расписание и управление записью"
        text="Мастер видит записи на сегодня, календарь месяца, карточку клиента и может отменить запись или отправить уведомление клиенту."
      />

      <div className="portal-layout">
        <aside className="portal-panel">
          <PanelTitle overline="Профиль" title={master?.name || 'Мастер'} text={master?.specialization || 'Выберите мастера для просмотра расписания.'} />
          {focus?.masterId === Number(masterId) && (
            <div className="sync-notice">
              <Bell size={18} />
              Новая запись от администратора уже привязана к этому мастеру и выделена в расписании.
            </div>
          )}
          <SelectField
            label="Выбрать мастера"
            value={String(masterId)}
            onChange={(value) => setMasterId(Number(value))}
            options={masters.map((item) => ({ value: String(item.id), label: item.name }))}
          />
          <div className="portal-stat-list">
            <PortalStat label="Записей сегодня" value={todayAppointments.filter((item) => item.status !== 'cancelled').length} />
            <PortalStat label="Записей в мае" value={masterAppointments.filter((item) => item.status !== 'cancelled').length} />
            <PortalStat label="Отменено" value={masterAppointments.filter((item) => item.status === 'cancelled').length} />
          </div>
        </aside>

        <section className="portal-workspace">
          <div className="portal-block">
            <div className="portal-block-head">
              <div>
                <span className="overline">Сегодня</span>
                <h2>Расписание на 20 мая</h2>
              </div>
              <CalendarCheck size={34} />
            </div>
            <div className="timeline-list">
              {todayAppointments.length ? todayAppointments.map((appointment) => (
                <AppointmentRow
                  key={appointment.id}
                  appointment={appointment}
                  active={selected?.id === appointment.id}
                  onClick={() => setSelectedId(appointment.id)}
                />
              )) : <EmptyMini text="На сегодня записей нет." />}
            </div>
          </div>

          <div className="portal-grid two">
            <MonthCalendar appointments={masterAppointments} onSelect={setSelectedId} selectedId={selected?.id} />
            <AppointmentDetails
              appointment={selected}
              onCancel={onCancel}
              onNotifyClient={onNotifyClient}
              mode="master"
            />
          </div>
        </section>
      </div>
    </section>
  );
}

function AdminPortal({ appointments, onCreate, onUpdate, onCancel, onNotifyClient, onNotifyMaster }) {
  const [salonId, setSalonId] = useState('kosa');
  const [selectedId, setSelectedId] = useState(null);
  const salon = salons.find((item) => item.id === salonId);
  const salonAppointments = appointments
    .filter((appointment) => appointment.salonId === salonId)
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  const todaySalonAppointments = salonAppointments.filter((appointment) => appointment.date === today);
  const selected = salonAppointments.find((appointment) => appointment.id === selectedId) || todaySalonAppointments[0] || salonAppointments[0];

  return (
    <section className="portal-page">
      <PageHero
        overline="Кабинет администратора"
        title="Расписание салона, сотрудники и записи"
        text="Администратор выбирает салон, видит записи всех мастеров, редактирует время и статус, отменяет запись и отправляет сообщения клиентам или мастерам."
      />

      <div className="portal-layout">
        <aside className="portal-panel">
          <PanelTitle overline="Салон" title={salon?.name || 'Салон'} text={`${salon?.city}, ${salon?.address}. Администратор: ${salon?.admin}.`} />
          <SelectField
            label="Рабочий салон"
            value={salonId}
            onChange={setSalonId}
            options={salons.map((item) => ({ value: item.id, label: `${item.name} · ${item.city}` }))}
          />
          <div className="portal-stat-list">
            <PortalStat label="Записей сегодня" value={todaySalonAppointments.length} />
            <PortalStat label="Мастеров" value={salon?.masterIds.length || 0} />
            <PortalStat label="Ожидают подтверждения" value={salonAppointments.filter((item) => item.status === 'pending').length} />
          </div>
          <NewAppointmentForm
            salon={salon}
            appointments={appointments}
            onCreate={(appointment) => {
              onCreate(appointment);
              setSelectedId(appointment.id);
            }}
          />
        </aside>

        <section className="portal-workspace">
          <div className="portal-block">
            <div className="portal-block-head">
              <div>
                <span className="overline">Салон сегодня</span>
                <h2>Все записи сотрудников</h2>
              </div>
              <Building2 size={34} />
            </div>
            <div className="salon-schedule-grid">
              {(salon?.masterIds || []).map((id) => {
                const master = masters.find((item) => item.id === id);
                const items = todaySalonAppointments.filter((appointment) => appointment.masterId === id);
                return (
                  <div className="salon-column" key={id}>
                    <h3>{master?.name}</h3>
                    {items.length ? items.map((appointment) => (
                      <AppointmentRow
                        key={appointment.id}
                        appointment={appointment}
                        compact
                        active={selected?.id === appointment.id}
                        onClick={() => setSelectedId(appointment.id)}
                      />
                    )) : <EmptyMini text="Свободно" />}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="portal-grid two">
            <AdminAppointmentList appointments={salonAppointments} selectedId={selected?.id} onSelect={setSelectedId} />
            <AdminEditor
              appointment={selected}
              onUpdate={onUpdate}
              onCancel={onCancel}
              onNotifyClient={onNotifyClient}
              onNotifyMaster={onNotifyMaster}
            />
          </div>
        </section>
      </div>
    </section>
  );
}

function PortalStat({ label, value }) {
  return (
    <div className="portal-stat">
      <span>{label}</span>
      <b>{value}</b>
    </div>
  );
}

function AppointmentRow({ appointment, active, compact = false, onClick }) {
  const master = masters.find((item) => item.id === appointment.masterId);
  return (
    <button type="button" className={`appointment-row ${active ? 'active' : ''} ${compact ? 'compact' : ''}`} onClick={onClick}>
      <span className="appointment-time">{appointment.time}</span>
      <div>
        <b>{appointment.client}</b>
        <small>{serviceName(appointment.serviceId)} · {master?.name}</small>
      </div>
      <StatusBadge status={appointment.status} />
    </button>
  );
}

function StatusBadge({ status }) {
  const labels = {
    confirmed: 'подтверждена',
    pending: 'ожидает',
    cancelled: 'отменена',
  };
  return <span className={`status-badge ${status}`}>{labels[status] || status}</span>;
}

function MonthCalendar({ appointments, selectedId, onSelect }) {
  const days = Array.from({ length: 31 }, (_, index) => index + 1);
  return (
    <div className="portal-block">
      <div className="portal-block-head">
        <div>
          <span className="overline">Май 2026</span>
          <h2>Расписание на месяц</h2>
        </div>
        <CalendarDays size={34} />
      </div>
      <div className="month-grid">
        {days.map((day) => {
          const date = `2026-05-${String(day).padStart(2, '0')}`;
          const dayAppointments = appointments.filter((appointment) => appointment.date === date);
          return (
            <button
              key={day}
              type="button"
              className={`month-day ${dayAppointments.length ? 'has-items' : ''}`}
              onClick={() => dayAppointments[0] && onSelect(dayAppointments[0].id)}
            >
              <b>{day}</b>
              <span>{dayAppointments.filter((item) => item.status !== 'cancelled').length || ''}</span>
              {dayAppointments.some((item) => item.id === selectedId) && <i />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AppointmentDetails({ appointment, onCancel, onNotifyClient, mode }) {
  if (!appointment) return <EmptyMini text="Выберите запись." />;
  const master = masters.find((item) => item.id === appointment.masterId);
  const salon = salons.find((item) => item.id === appointment.salonId);
  return (
    <div className="portal-block appointment-details">
      <div className="portal-block-head">
        <div>
          <span className="overline">Карточка записи</span>
          <h2>{appointment.client}</h2>
        </div>
        <StatusBadge status={appointment.status} />
      </div>
      <div className="details-list">
        <p><b>Услуга:</b> {serviceName(appointment.serviceId)}</p>
        <p><b>Дата и время:</b> {appointment.date}, {appointment.time}</p>
        <p><b>Мастер:</b> {master?.name}</p>
        <p><b>Салон:</b> {salon?.name}</p>
        <p><b>Телефон:</b> {appointment.phone}</p>
        <p><b>Комментарий:</b> {appointment.note}</p>
      </div>
      <div className="action-row">
        <button type="button" onClick={() => onNotifyClient(appointment)}><Bell size={18} /> Оповестить клиента</button>
        <button type="button" className="danger" onClick={() => onCancel(appointment.id)}><XCircle size={18} /> Отменить запись</button>
      </div>
      {mode === 'master' && <p className="helper-text">При отмене статус меняется сразу. В реальном сервисе здесь отправлялось бы SMS или push-уведомление клиенту.</p>}
    </div>
  );
}

function AdminAppointmentList({ appointments, selectedId, onSelect }) {
  return (
    <div className="portal-block">
      <div className="portal-block-head">
        <div>
          <span className="overline">Журнал</span>
          <h2>Записи салона</h2>
        </div>
        <MessageSquare size={34} />
      </div>
      <div className="admin-list">
        {appointments.map((appointment) => (
          <AppointmentRow
            key={appointment.id}
            appointment={appointment}
            active={selectedId === appointment.id}
            onClick={() => onSelect(appointment.id)}
          />
        ))}
      </div>
    </div>
  );
}

function NewAppointmentForm({ salon, appointments, onCreate }) {
  const firstMasterId = salon?.masterIds[0] || masters[0].id;
  const [draft, setDraft] = useState({
    masterId: firstMasterId,
    serviceId: masters.find((master) => master.id === firstMasterId)?.services[0] || 'haircut',
    client: '',
    phone: '',
    date: today,
    time: '12:00',
    note: '',
  });

  const selectedMaster = masters.find((master) => master.id === Number(draft.masterId));
  const masterServices = selectedMaster?.services || [];

  function updateDraft(key, value) {
    setDraft((current) => {
      const next = { ...current, [key]: value };
      if (key === 'masterId') {
        const master = masters.find((item) => item.id === Number(value));
        next.serviceId = master?.services[0] || 'haircut';
      }
      return next;
    });
  }

  function submit(event) {
    event.preventDefault();
    if (!draft.client.trim() || !draft.phone.trim()) {
      alert('Заполните имя клиента и телефон.');
      return;
    }

    const conflict = appointments.some((appointment) => (
      appointment.masterId === Number(draft.masterId)
      && appointment.date === draft.date
      && appointment.time === draft.time
      && appointment.status !== 'cancelled'
    ));

    if (conflict) {
      alert('Это окно уже занято. Выберите другое время или мастера.');
      return;
    }

    const appointment = {
      id: Math.max(0, ...appointments.map((item) => item.id)) + 1,
      salonId: salon.id,
      masterId: Number(draft.masterId),
      serviceId: draft.serviceId,
      client: draft.client.trim(),
      phone: draft.phone.trim(),
      date: draft.date,
      time: draft.time,
      duration: 60,
      status: 'confirmed',
      note: draft.note.trim() || 'Запись добавлена администратором.',
    };

    onCreate(appointment);
    alert(`Новая запись создана: ${appointment.client}, ${serviceName(appointment.serviceId)}, ${appointment.time}.`);
    setDraft((current) => ({ ...current, client: '', phone: '', note: '' }));
  }

  return (
    <form className="new-appointment-form" onSubmit={submit}>
      <div className="form-title">
        <CalendarCheck size={22} />
        <div>
          <b>Новая запись</b>
          <span>На свободное окно мастера</span>
        </div>
      </div>
      <SelectField
        label="Мастер"
        value={String(draft.masterId)}
        onChange={(value) => updateDraft('masterId', Number(value))}
        options={(salon?.masterIds || []).map((id) => {
          const master = masters.find((item) => item.id === id);
          return { value: String(id), label: master?.name || `Мастер ${id}` };
        })}
      />
      <SelectField
        label="Услуга"
        value={draft.serviceId}
        onChange={(value) => updateDraft('serviceId', value)}
        options={masterServices.map((id) => ({ value: id, label: serviceName(id) }))}
      />
      <label className="text-field">
        <span>Клиент</span>
        <input value={draft.client} onChange={(event) => updateDraft('client', event.target.value)} placeholder="Имя клиента" />
      </label>
      <label className="text-field">
        <span>Телефон</span>
        <input value={draft.phone} onChange={(event) => updateDraft('phone', event.target.value)} placeholder="+7 900 000-00-00" />
      </label>
      <div className="field-grid two compact">
        <label className="text-field">
          <span>Дата</span>
          <input type="date" value={draft.date} onChange={(event) => updateDraft('date', event.target.value)} />
        </label>
        <label className="text-field">
          <span>Время</span>
          <input type="time" value={draft.time} onChange={(event) => updateDraft('time', event.target.value)} />
        </label>
      </div>
      <label className="text-field">
        <span>Комментарий</span>
        <textarea value={draft.note} onChange={(event) => updateDraft('note', event.target.value)} placeholder="Например: клиент просит напомнить за час" />
      </label>
      <button type="submit">Добавить запись</button>
    </form>
  );
}

function AdminEditor({ appointment, onUpdate, onCancel, onNotifyClient, onNotifyMaster }) {
  if (!appointment) return <EmptyMini text="Выберите запись для редактирования." />;
  return (
    <div className="portal-block admin-editor">
      <div className="portal-block-head">
        <div>
          <span className="overline">Редактирование</span>
          <h2>{appointment.client}</h2>
        </div>
        <Edit3 size={34} />
      </div>
      <div className="field-grid two">
        <SelectField
          label="Статус"
          value={appointment.status}
          onChange={(value) => onUpdate(appointment.id, { status: value })}
          options={[
            { value: 'confirmed', label: 'Подтверждена' },
            { value: 'pending', label: 'Ожидает' },
            { value: 'cancelled', label: 'Отменена' },
          ]}
        />
        <label className="text-field">
          <span>Время</span>
          <input value={appointment.time} onChange={(event) => onUpdate(appointment.id, { time: event.target.value })} />
        </label>
      </div>
      <label className="text-field wide">
        <span>Комментарий администратора</span>
        <textarea value={appointment.note} onChange={(event) => onUpdate(appointment.id, { note: event.target.value })} />
      </label>
      <AppointmentDetails appointment={appointment} onCancel={onCancel} onNotifyClient={onNotifyClient} />
      <div className="action-row">
        <button type="button" onClick={() => onNotifyMaster(appointment)}><MessageSquare size={18} /> Сообщить мастеру</button>
        <button type="button" className="danger" onClick={() => onCancel(appointment.id)}><XCircle size={18} /> Отменить от администратора</button>
      </div>
    </div>
  );
}

function EmptyMini({ text }) {
  return <div className="empty-mini">{text}</div>;
}

function PanelTitle({ overline, title, text }) {
  return (
    <div className="panel-title">
      <span className="overline">{overline}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function ControlBlock({ label, children }) {
  return (
    <div className="control-block">
      <div className="control-label">{label}</div>
      {children}
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <label className="select-field">
      <span>{label}</span>
      <div>
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          {options.map((option) => {
            const item = typeof option === 'string' ? { value: option, label: option } : option;
            return <option key={item.value} value={item.value}>{item.label}</option>;
          })}
        </select>
        <ChevronDown size={18} />
      </div>
    </label>
  );
}

function RangeField({ label, value, min, max, step, suffix = '', onChange }) {
  return (
    <label className="range-field">
      <span>{label}</span>
      <b>{typeof value === 'number' && value % 1 !== 0 ? value.toFixed(2) : rub.format(value)} {suffix}</b>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

function ServiceTile({ service, active, onClick }) {
  const Icon = service.icon;
  return (
    <button type="button" className={`service-tile ${active ? 'active' : ''}`} onClick={onClick}>
      <Icon size={22} />
      <span>{service.category}</span>
      <b>{service.name}</b>
      <small>от {rub.format(service.from)} ₽ · {service.duration}</small>
      {active && <Check size={18} />}
    </button>
  );
}

function StatsStrip({ results }) {
  const nearest = results.length ? Math.min(...results.map((master) => master.distance)) : 0;
  const minPrice = results.length ? Math.min(...results.map((master) => master.price)) : 0;
  const bestRating = results.length ? Math.max(...results.map((master) => master.rating)) : 0;

  return (
    <div className="stats-strip">
      <div><span>Подходящих мастеров</span><b>{results.length}</b></div>
      <div><span>Цена от</span><b>{results.length ? `${rub.format(minPrice)} ₽` : '—'}</b></div>
      <div><span>Ближайший салон</span><b>{results.length ? `${nearest} км` : '—'}</b></div>
      <div><span>Лучший рейтинг</span><b>{results.length ? bestRating : '—'}</b></div>
    </div>
  );
}

function MasterCard({ master, index, filters, onBook }) {
  return (
    <article className={`master-card ${index === 0 ? 'best' : ''}`}>
      <div className="card-head">
        <div className="avatar">{master.name.split(' ').map((part) => part[0]).join('')}</div>
        <div>
          <div className="name-row">
            <h3>{master.name}</h3>
            {index === 0 && <span>Лучший выбор</span>}
          </div>
          <p>{master.specialization}</p>
        </div>
      </div>

      <div className="info-grid">
        <Metric icon={Wallet} label="Цена" value={`${rub.format(master.price)} ₽`} />
        <Metric icon={Clock3} label="Время" value={master.slot} />
        <Metric icon={MapPin} label="Дистанция" value={`${master.distance} км`} />
        <Metric icon={Star} label="Рейтинг" value={`${master.rating} / ${master.reviews}`} />
      </div>

      <div className="salon-line"><MapPin size={17} /> {master.salon}</div>
      <div className="tags">{master.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      <p className="reason">{getReason(master, filters.scenario)} Совпадение: {master.score} баллов.</p>

      <button className="book-button" type="button" onClick={() => onBook(master, filters.service)}>
        Записаться
      </button>
    </article>
  );
}

function Metric({ icon: Icon, label, value }) {
  return (
    <div className="metric">
      <Icon size={17} />
      <div><span>{label}</span><b>{value}</b></div>
    </div>
  );
}

function EmptyState({ onReset }) {
  return (
    <div className="empty-state">
      <h3>Под такие фильтры мастеров не найдено</h3>
      <p>Попробуйте расширить бюджет, выбрать любой район или снизить минимальный рейтинг.</p>
      <button type="button" onClick={onReset}>Сбросить строгие фильтры</button>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
