import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Baby,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock3,
  Heart,
  MapPin,
  Menu,
  Phone,
  Scissors,
  Search,
  Sparkles,
  Star,
  User,
  Users,
  Wallet,
  Waves,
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
