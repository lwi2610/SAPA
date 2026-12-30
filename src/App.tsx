import { useState, useMemo } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  HERO_IMAGE,
  HIGHLAND_METRICS,
  LANDMARKS,
  HISTORY_ERAS,
  CULINARY_DISHES,
  type Landmark,
  type LandmarkId,
} from './data/sapaData';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { BrocadeDivider, SapaMotifIcon } from './components/SapaMotifs';
import { LandmarkModal } from './components/LandmarkModal';
import { MemoryGame } from './components/MemoryGame';
import { CloudCatchGame } from './components/CloudCatchGame';
import { QuizSection, type QuizScope } from './components/QuizSection';

type LandmarkFilter = 'all' | 'Núi non' | 'Làng bản' | 'Kiến trúc';
type FoodFilter = 'all' | 'Món nước & Nóng' | 'Món nướng & Nếp';
type ActiveGame = 'memory' | 'climb';

export default function App() {
  const [landmarkFilter, setLandmarkFilter] = useState<LandmarkFilter>('all');
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null);
  const [activeEraId, setActiveEraId] = useState<string>(HISTORY_ERAS[1].id);
  const [foodFilter, setFoodFilter] = useState<FoodFilter>('all');
  const [activeGame, setActiveGame] = useState<ActiveGame>('memory');
  const [soundMuted, setSoundMuted] = useState(false);

  // Trigger jumping directly to quiz for a chosen landmark
  const [quizRequestedScope, setQuizRequestedScope] = useState<QuizScope | null>(null);
  const [quizRequestNonce, setQuizRequestNonce] = useState(0);

  const visibleLandmarks = useMemo(() => {
    if (landmarkFilter === 'all') return LANDMARKS;
    return LANDMARKS.filter((l) => l.category === landmarkFilter);
  }, [landmarkFilter]);

  const activeEra = useMemo(
    () => HISTORY_ERAS.find((e) => e.id === activeEraId) ?? HISTORY_ERAS[0],
    [activeEraId]
  );

  const visibleDishes = useMemo(() => {
    if (foodFilter === 'all') return CULINARY_DISHES;
    return CULINARY_DISHES.filter((d) => d.category === foodFilter);
  }, [foodFilter]);

  const photoDishes = visibleDishes.filter((d) => Boolean(d.featuredImage));
  const catalogDishes = visibleDishes.filter((d) => !d.featuredImage);

  const handleStartQuizForLandmark = (id: LandmarkId) => {
    setSelectedLandmark(null);
    setQuizRequestedScope(id);
    setQuizRequestNonce((n) => n + 1);
    const section = document.getElementById('trac-nghiem');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#f6f7f5] text-[#151b18] flex flex-col">
      <Header />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="border-b border-[#dce1db] bg-[#f6f7f5]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-2">
                <div className="space-y-5">
                  <p className="text-xs font-medium text-[#4b5750]">
                    Lào Cai · Vùng cao Tây Bắc Việt Nam
                  </p>
                  <h1 className="font-serif text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.12] font-semibold tracking-tight text-[#151b18]">
                    Sa Pa — Nơi mây núi gặp gỡ văn hóa ngàn năm
                  </h1>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#4b5750] max-w-prose">
                    Hành trình khám phá ba biểu tượng kiêu hãnh giữa dãy Hoàng Liên Sơn, lần giở dòng chảy lịch sử từ dấu mốc năm 1903, thưởng thức ẩm thực mùa lạnh và thử sức cùng loạt trò chơi dân gian tương tác.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href="#dia-danh"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1c3d5a] hover:bg-[#142d44] rounded-md transition-colors whitespace-nowrap"
                  >
                    Khám phá 3 địa danh
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#trac-nghiem"
                    className="text-sm font-medium text-[#151b18] border-b border-[#c5ccc3] hover:border-[#1c3d5a] pb-0.5 transition-colors whitespace-nowrap"
                  >
                    Vào mục trắc nghiệm
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="h-full min-h-[280px] sm:min-h-[380px] rounded-md overflow-hidden border border-[#dce1db] bg-[#e3e8e2]">
                  <ResilientImage
                    src={HERO_IMAGE}
                    alt="Thung lũng Mường Hoa và ruộng bậc thang Sa Pa trong sương sớm bình minh"
                    fallbackTitle="Thung lũng Mường Hoa, Sa Pa"
                    className="w-full h-full object-cover lg:h-full"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column data strip */}
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 mt-10 border-t border-[#dce1db]">
              {HIGHLAND_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <dt className="font-mono text-2xl sm:text-[28px] font-medium text-[#151b18] tabular-nums tracking-tight">
                    {metric.value}
                  </dt>
                  <dd className="text-xs sm:text-[13px] text-[#4b5750] leading-snug">
                    {metric.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* SECTION 1: 3 ICONIC LANDMARKS */}
        <section id="dia-danh" className="py-20 sm:py-24 bg-white border-b border-[#dce1db] scroll-mt-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-medium text-[#4b5750]">
                  01 · Địa danh tiêu biểu
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#151b18]">
                  Ba biểu tượng làm nên hồn phố núi Sa Pa
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Lọc địa danh theo loại"
                className="flex items-center gap-1 p-1 bg-[#f0f2ef] rounded-md border border-[#dce1db]"
              >
                {(['all', 'Núi non', 'Làng bản', 'Kiến trúc'] as LandmarkFilter[]).map(
                  (filter) => (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={landmarkFilter === filter}
                      onClick={() => setLandmarkFilter(filter)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                        landmarkFilter === filter
                          ? 'bg-white text-[#151b18] shadow-xs'
                          : 'text-[#4b5750] hover:text-[#151b18]'
                      }`}
                    >
                      {filter === 'all' ? 'Tất cả' : filter}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-7">
              {visibleLandmarks.map((landmark, idx) => (
                <article
                  key={landmark.id}
                  className="group flex flex-col border border-[#dce1db] rounded-md overflow-hidden bg-[#f9faf8]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedLandmark(landmark)}
                    className="aspect-[4/3] w-full overflow-hidden bg-[#e5e9e4] text-left focus-visible:outline-2 focus-visible:outline-[#1c3d5a]"
                  >
                    <ResilientImage
                      src={landmark.image}
                      alt={landmark.name}
                      fallbackTitle={landmark.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-[#4b5750]">
                        <span className="font-mono tabular-nums">0{idx + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span>{landmark.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{landmark.elevation}</span>
                      </div>

                      <h3 className="font-serif text-2xl font-semibold text-[#151b18]">
                        {landmark.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#4b5750]">
                        {landmark.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#dce1db]">
                      <span className="text-xs text-[#4b5750]">
                        {landmark.bestSeason}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedLandmark(landmark)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1c3d5a] hover:text-[#142d44] transition-colors whitespace-nowrap"
                      >
                        Xem chi tiết
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: HISTORICAL TIMELINE */}
        <section id="lich-su" className="py-20 sm:py-24 bg-[#f6f7f5] border-b border-[#dce1db] scroll-mt-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl space-y-2 mb-12">
              <p className="text-xs font-medium text-[#4b5750]">
                02 · Dòng chảy lịch sử
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#151b18]">
                Từ bãi cát “Sa Pả” đến thị xã giữa mây ngàn
              </h2>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Chapter selector rail */}
              <div
                role="tablist"
                aria-label="Các giai đoạn lịch sử Sa Pa"
                className="lg:col-span-4 border-t border-[#dce1db]"
              >
                {HISTORY_ERAS.map((era) => {
                  const isActive = era.id === activeEra.id;
                  return (
                    <button
                      key={era.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveEraId(era.id)}
                      className={`w-full text-left py-4 px-3 border-b border-[#dce1db] transition-colors flex items-baseline justify-between gap-4 ${
                        isActive
                          ? 'bg-white text-[#151b18]'
                          : 'text-[#4b5750] hover:bg-white/60 hover:text-[#151b18]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div
                          className={`font-mono text-xs tabular-nums ${
                            isActive ? 'text-[#1c3d5a] font-semibold' : 'text-[#4b5750]'
                          }`}
                        >
                          {era.index} · {era.period}
                        </div>
                        <div
                          className={`mt-1 text-sm leading-snug ${
                            isActive ? 'font-semibold text-[#151b18]' : 'font-medium'
                          }`}
                        >
                          {era.title}
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-opacity ${
                          isActive ? 'opacity-100 text-[#1c3d5a]' : 'opacity-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active archival monograph panel */}
              <article className="lg:col-span-8 bg-white border border-[#dce1db] rounded-md p-6 sm:p-9 space-y-6">
                <div className="space-y-2">
                  <div className="font-mono text-xs text-[#1c3d5a] font-medium tabular-nums">
                    Giai đoạn {activeEra.index} · {activeEra.period}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#151b18]">
                    {activeEra.title}
                  </h3>
                  <p className="text-sm text-[#4b5750]">{activeEra.subtitle}</p>
                </div>

                <div className="h-px bg-[#dce1db]" />

                <p className="text-[15px] sm:text-base leading-[1.78] text-[#2d3631] max-w-prose first-letter:float-left first-letter:font-serif first-letter:text-5xl first-letter:leading-none first-letter:pr-3 first-letter:pt-1 first-letter:font-semibold first-letter:text-[#1c3d5a]">
                  {activeEra.narrative}
                </p>

                <blockquote className="py-5 border-y border-[#dce1db] my-4">
                  <p className="font-serif italic text-lg sm:text-xl text-[#151b18] leading-relaxed">
                    “{activeEra.quote}”
                  </p>
                  <footer className="mt-2 text-xs text-[#4b5750]">
                    — {activeEra.quoteSource}
                  </footer>
                </blockquote>

                <dl className="grid sm:grid-cols-3 gap-5 pt-1">
                  {activeEra.keyFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-xs text-[#4b5750]">{fact.label}</dt>
                      <dd className="text-sm font-semibold text-[#151b18] mt-1">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 3: HIGHLAND GASTRONOMY */}
        <section id="am-thuc" className="py-20 sm:py-24 bg-white border-b border-[#dce1db] scroll-mt-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-medium text-[#4b5750]">
                  03 · Tinh hoa ẩm thực
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#151b18]">
                  Hương vị ấm nồng giữa sương lạnh Hoàng Liên
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Lọc món ăn đặc sản"
                className="flex items-center gap-1 p-1 bg-[#f0f2ef] rounded-md border border-[#dce1db]"
              >
                {(['all', 'Món nước & Nóng', 'Món nướng & Nếp'] as FoodFilter[]).map(
                  (filter) => (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={foodFilter === filter}
                      onClick={() => setFoodFilter(filter)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                        foodFilter === filter
                          ? 'bg-white text-[#151b18] shadow-xs'
                          : 'text-[#4b5750] hover:text-[#151b18]'
                      }`}
                    >
                      {filter === 'all' ? 'Tất cả món' : filter}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Featured Photography Dishes */}
            {photoDishes.length > 0 && (
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {photoDishes.map((dish) => (
                  <article
                    key={dish.id}
                    className="border border-[#dce1db] rounded-md overflow-hidden bg-[#f9faf8] flex flex-col"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#e5e9e4]">
                      <ResilientImage
                        src={dish.featuredImage!}
                        alt={dish.name}
                        fallbackTitle={dish.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-2.5">
                        <div className="text-xs text-[#4b5750]">
                          {dish.category} · {dish.seasonBest}
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-[#151b18]">
                          {dish.name}
                        </h3>
                        <p className="text-xs font-medium text-[#1c3d5a]">
                          {dish.origin}
                        </p>
                        <p className="text-sm leading-relaxed text-[#2d3631]">
                          {dish.shortDesc}
                        </p>
                      </div>

                      <div className="space-y-3 pt-4 border-t border-[#dce1db] text-xs text-[#4b5750]">
                        <div>
                          <span className="font-semibold text-[#151b18]">Nguyên liệu chính: </span>
                          {dish.ingredients.join(', ')}.
                        </div>
                        <div>
                          <span className="font-semibold text-[#151b18]">Gợi ý thưởng thức: </span>
                          {dish.servingNote}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Secondary Typographic & SVG Motif Catalog Cards */}
            {catalogDishes.length > 0 && (
              <div className="grid md:grid-cols-2 gap-6">
                {catalogDishes.map((dish) => (
                  <article
                    key={dish.id}
                    className="p-6 rounded-md border border-[#dce1db] bg-[#f9faf8] flex flex-col sm:flex-row gap-5 items-start"
                  >
                    <div className="w-16 h-16 shrink-0 rounded-md bg-white border border-[#dce1db] text-[#1c3d5a] flex items-center justify-center">
                      <SapaMotifIcon
                        id={dish.iconKey || 'bamboo-rice'}
                        className="w-10 h-10"
                      />
                    </div>
                    <div className="space-y-2 flex-1">
                      <div className="text-xs text-[#4b5750]">
                        {dish.category} · {dish.seasonBest}
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-[#151b18]">
                        {dish.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#2d3631]">
                        {dish.shortDesc}
                      </p>
                      <p className="text-xs text-[#4b5750] pt-2 border-t border-[#dce1db]">
                        <span className="font-semibold text-[#151b18]">Thưởng thức: </span>
                        {dish.servingNote}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 4: FUN MINI-GAMES */}
        <section id="tro-choi" className="py-20 sm:py-24 bg-[#f6f7f5] scroll-mt-16">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-medium text-[#4b5750]">
                  04 · Góc giải trí vui nhộn
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#151b18]">
                  Vừa chơi vừa nhớ nét đẹp Tây Bắc
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Chọn trò chơi"
                className="flex items-center gap-1 p-1 bg-white rounded-md border border-[#dce1db]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeGame === 'memory'}
                  onClick={() => setActiveGame('memory')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    activeGame === 'memory'
                      ? 'bg-[#1c3d5a] text-white'
                      : 'text-[#4b5750] hover:text-[#151b18]'
                  }`}
                >
                  Lật thẻ ký ức
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeGame === 'climb'}
                  onClick={() => setActiveGame('climb')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    activeGame === 'climb'
                      ? 'bg-[#1c3d5a] text-white'
                      : 'text-[#4b5750] hover:text-[#151b18]'
                  }`}
                >
                  Leo đỉnh Fansipan
                </button>
              </div>
            </div>

            {activeGame === 'memory' ? (
              <MemoryGame
                muted={soundMuted}
                onToggleMute={() => setSoundMuted((m) => !m)}
              />
            ) : (
              <CloudCatchGame
                muted={soundMuted}
                onToggleMute={() => setSoundMuted((m) => !m)}
              />
            )}
          </div>
        </section>

        {/* SECTION 5: 3-LANDMARK SAPA QUIZ */}
        <QuizSection
          requestedScope={quizRequestedScope}
          requestNonce={quizRequestNonce}
          muted={soundMuted}
          onToggleMute={() => setSoundMuted((m) => !m)}
        />
      </main>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="bg-white border-t border-[#dce1db]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 space-y-8">
          <BrocadeDivider />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-md">
              <div className="font-serif text-xl font-semibold text-[#151b18]">
                Sa Pa Ký Sự
              </div>
              <p className="text-xs leading-relaxed text-[#4b5750]">
                Cẩm nang du lịch văn hóa giới thiệu cảnh quan, lịch sử, ẩm thực vùng cao và trò chơi tương tác về ba địa danh nổi tiếng tại Sa Pa, tỉnh Lào Cai.
              </p>
            </div>

            <nav
              aria-label="Liên kết chân trang"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#4b5750]"
            >
              <a href="#dia-danh" className="hover:text-[#151b18] transition-colors">
                Địa danh
              </a>
              <a href="#lich-su" className="hover:text-[#151b18] transition-colors">
                Lịch sử
              </a>
              <a href="#am-thuc" className="hover:text-[#151b18] transition-colors">
                Ẩm thực
              </a>
              <a href="#tro-choi" className="hover:text-[#151b18] transition-colors">
                Trò chơi
              </a>
              <a href="#trac-nghiem" className="hover:text-[#151b18] transition-colors">
                Trắc nghiệm
              </a>
            </nav>
          </div>

          <div className="pt-6 border-t border-[#dce1db] flex flex-wrap items-center justify-between gap-3 text-xs text-[#4b5750]">
            <span>© 2026 Sa Pa Ký Sự · Du lịch xanh &amp; tôn trọng bản sắc bản địa</span>
            <span>Tọa độ: 22°20′B · 103°50′Đ</span>
          </div>
        </div>
      </footer>

      <LandmarkModal
        landmark={selectedLandmark}
        onClose={() => setSelectedLandmark(null)}
        onStartQuizForLandmark={handleStartQuizForLandmark}
      />
    </div>
  );
}
