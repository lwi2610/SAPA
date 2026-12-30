export type LandmarkId = 'fansipan' | 'cat-cat' | 'stone-church';

export interface Landmark {
  id: LandmarkId;
  name: string;
  category: 'Núi non' | 'Làng bản' | 'Kiến trúc';
  kicker: string;
  elevation: string;
  yearOrDistance: string;
  bestSeason: string;
  summary: string;
  description: string[];
  highlights: string[];
  image: string;
  imageCaption: string;
  coordinates: string;
  tip: string;
}

export interface HistoryEra {
  id: string;
  period: string;
  index: string;
  title: string;
  subtitle: string;
  narrative: string;
  quote: string;
  quoteSource: string;
  keyFacts: { label: string; value: string }[];
}

export interface CulinaryDish {
  id: string;
  name: string;
  category: 'Món nước & Nóng' | 'Món nướng & Nếp';
  origin: string;
  shortDesc: string;
  ingredients: string[];
  servingNote: string;
  featuredImage?: string;
  imageCaption?: string;
  iconKey?: 'roasted-pork' | 'bamboo-rice';
  seasonBest: string;
}

export interface QuizQuestion {
  id: string;
  landmarkId: LandmarkId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MemoryCardSymbol {
  id: string;
  label: string;
  sublabel: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_sapa_terraces_1797989474745.jpg';

export const HIGHLAND_METRICS = [
  { value: '1.600 m', label: 'Độ cao trung bình thị xã Sa Pa' },
  { value: '3.143 m', label: 'Đỉnh Fansipan — Nóc nhà Đông Dương' },
  { value: '1903', label: 'Dấu mốc ghi nhận địa danh trên bản đồ' },
  { value: '6', label: 'Cộng đồng dân tộc anh em cùng sinh sống' },
];

export const LANDMARKS: Landmark[] = [
  {
    id: 'fansipan',
    name: 'Đỉnh Fansipan',
    category: 'Núi non',
    kicker: 'Núi non · Dãy Hoàng Liên Sơn',
    elevation: '3.143 m',
    yearOrDistance: 'Cách trung tâm 9 km',
    bestSeason: 'Tháng 10 – Tháng 4',
    summary:
      'Ngọn núi cao nhất bán đảo Đông Dương, nơi du khách chạm tay vào biển mây bồng bềnh và quần thể tâm linh ẩn hiện giữa sương sớm.',
    description: [
      'Fansipan (tiếng địa phương gọi là Hủa Xi Pan, nghĩa là “phiến đá khổng lồ chênh vênh”) là đỉnh núi cao nhất của Việt Nam cũng như toàn vùng Đông Dương, sừng sững giữa dãy Hoàng Liên Sơn hùng vĩ.',
      'Từ chân núi lên tới đỉnh là hành trình đi qua nhiều tầng thực vật kỳ thú: rừng tre lùn, thông núi cổ thụ và đặc biệt là hàng trăm cây đỗ quyên rừng nở rộ rực rỡ mỗi độ tháng 3 – tháng 4.',
      'Ngày nay, du khách có thể chọn cung đường leo bộ thử thách xuyên rừng từ 1 đến 2 ngày, hoặc di chuyển bằng tuyến cáp treo ba dây hiện đại để đứng trên đỉnh núi, chiêm ngưỡng lá cờ đỏ sao vàng tung bay giữa biển mây trắng xóa.',
    ],
    highlights: [
      'Cột mốc chóp thép 3.143 m trên đỉnh núi',
      'Quần thể kiến trúc chùa cổ Bích Vân, Kim Sơn Bảo Thắng',
      'Mùa hoa đỗ quyên cổ thụ nở vào tháng 3 – 4',
      'Săn mây rực rỡ nhất lúc bình minh 5:30 – 7:00 sáng',
    ],
    image: '/src/assets/images/landmark_fansipan_1797989474360.jpg',
    imageCaption: 'Hình 1. Bậc đá và mái chùa cổ trên đỉnh Fansipan giữa biển mây bình minh.',
    coordinates: '22°18′12″B · 103°46′30″Đ',
    tip: 'Nhiệt độ trên đỉnh thường thấp hơn trung tâm thị xã từ 6–10°C, bạn nên mang theo áo khoác giữ gió và giày bám tốt.',
  },
  {
    id: 'cat-cat',
    name: 'Bản Cát Cát',
    category: 'Làng bản',
    kicker: 'Làng bản · Văn hóa người H’Mông',
    elevation: '1.350 m',
    yearOrDistance: 'Cách trung tâm 2,5 km',
    bestSeason: 'Tháng 9 – Tháng 11',
    summary:
      'Ngôi làng cổ của đồng bào H’Mông hình thành từ giữa thế kỷ XIX, nổi tiếng với nếp nhà gỗ trình tường, cầu tre và thác Tiên Sa.',
    description: [
      'Nằm nép mình dưới chân dãy Hoàng Liên Sơn, bản Cát Cát (xã San Sả Hồ cũ) là nơi sinh sống lâu đời của cộng đồng người H’Mông Đen với kiến trúc nhà gỗ ba gian, mái lợp ván pơ-mu mộc mạc.',
      'Tên gọi Cát Cát bắt nguồn từ thác nước đẹp mang tên CatScat do người Pháp ghi chép vào đầu thế kỷ XX. Ngày nay, bản vẫn lưu giữ nhiều nghề thủ công truyền thống như trồng lanh, dệt thổ cẩm, nhuộm chàm, vẽ sáp ong và chạm khắc bạc.',
      'Dọc con đường lát đá quanh co dẫn xuống đáy thung lũng, tiếng guồng nước quay đều bên dòng suối Hoa hòa cùng tiếng khèn H’Mông mang đến cảm giác thanh bình khó quên.',
    ],
    highlights: [
      'Thác Tiên Sa (thác Cát Cát) và cầu Si thơ mộng',
      'Khu nhà gỗ truyền thống & trình diễn múa khèn H’Mông',
      'Xưởng dệt thổ cẩm, nhuộm chàm và vẽ sáp ong thủ công',
      'Cung đường bậc đá nhìn toàn cảnh thung lũng Mường Hoa',
    ],
    image: '/src/assets/images/landmark_cat_cat_1797989474852.jpg',
    imageCaption: 'Hình 2. Nếp nhà gỗ H’Mông, cầu tre và thác nước tại bản Cát Cát lúc sớm mai.',
    coordinates: '22°19′44″B · 103°49′56″Đ',
    tip: 'Nên ghé bản vào buổi sáng trước 8:30 để tận hưởng không khí yên tĩnh và ánh sáng đẹp nhất trên thác nước.',
  },
  {
    id: 'stone-church',
    name: 'Nhà thờ Đá Sa Pa',
    category: 'Kiến trúc',
    kicker: 'Kiến trúc · Di sản đá đẽo Gothic',
    elevation: '1.580 m',
    yearOrDistance: 'Trung tâm thị xã Sa Pa',
    bestSeason: 'Quanh năm',
    summary:
      'Công trình kiến trúc đá cổ do người Pháp xây dựng từ năm 1895, mang dáng dấp Gothic La Mã và trở thành trái tim của quảng trường Sa Pa.',
    description: [
      'Nhà thờ Đức Mẹ Mân Côi — quen gọi là Nhà thờ Đá Sa Pa — được khởi công xây dựng năm 1895 (một số tài liệu hoàn thiện mặt bằng năm 1902–1935) và là dấu ấn kiến trúc Pháp cổ còn nguyên vẹn nhất tại thị xã.',
      'Toàn bộ tường nhà, vòm cửa, tháp chuông đều được xây bằng đá đẽo liên kết với nhau bằng hỗn hợp cát, vôi và mật mía thay vì xi măng hiện đại. Sau hơn một thế kỷ chịu sương gió vùng cao, lớp rêu phong phủ trên mặt đá tạo nên vẻ trầm mặc rất riêng.',
      'Tháp chuông cao 20 m vươn lên giữa nền trời mù sương; bên trong là quả chuông đúc từ năm 1932 nặng khoảng 500 kg. Mỗi chiều cuối tuần, sân quảng trường trước nhà thờ lại rộn ràng tiếng hát, phiên chợ tình và sắc màu thổ cẩm.',
    ],
    highlights: [
      'Kiến trúc Gothic hình thánh giá quay về hướng Đông đón nắng',
      'Kỹ thuật xây đá đẽo kết dính bằng cát, vôi và mật mía',
      'Tháp chuông cao 20 m cùng quả chuông đồng cổ từ năm 1932',
      'Không gian quảng trường trung tâm & sinh hoạt văn hóa cuối tuần',
    ],
    image: '/src/assets/images/landmark_stone_church_1797989476849.jpg',
    imageCaption: 'Hình 3. Mặt tiền đá đẽo cổ kính của Nhà thờ Đá Sa Pa khi màn sương buông xuống.',
    coordinates: '22°20′08″B · 103°50′27″Đ',
    tip: 'Khoảnh khắc lên đèn lúc chạng vạng (17:30 – 18:30) là lúc ánh vàng từ cửa kính vòm hắt ra tương phản tuyệt đẹp với làn sương xanh.',
  },
];

export const HISTORY_ERAS: HistoryEra[] = [
  {
    id: 'pre-1903',
    period: 'Trước 1903',
    index: '01',
    title: 'Cội nguồn vùng cao & ruộng bậc thang cổ',
    subtitle: 'Những cộng đồng bản địa đầu tiên trên sườn Hoàng Liên',
    narrative:
      'Trước khi được ghi nhận trên bản đồ hiện đại, cao nguyên Sa Pa là quê hương lâu đời của người H’Mông, Dao Đỏ, Tày, Giáy và Xá Phó. Bằng kinh nghiệm dẫn nước khe suối và xẻ núi qua nhiều thế hệ, cư dân bản địa đã kiến tạo nên hệ thống ruộng bậc thang uốn lượn quanh thung lũng Mường Hoa — một di sản nông nghiệp vừa giàu giá trị sản xuất vừa kỳ vĩ về cảnh quan.',
    quote: 'Ruộng bậc thang ở Sa Pa không chỉ nuôi sống bản làng, mà là bản trường ca được viết bằng đá, nước và đôi tay cần mẫn suốt hàng trăm năm.',
    quoteSource: 'Tư liệu dân tộc học vùng Tây Bắc',
    keyFacts: [
      { label: 'Dân tộc chính', value: 'H’Mông, Dao Đỏ, Tày, Giáy' },
      { label: 'Di sản canh tác', value: 'Thung lũng Mường Hoa' },
      { label: 'Nghề truyền thống', value: 'Dệt lanh, nhuộm chàm, chạm bạc' },
    ],
  },
  {
    id: '1903',
    period: '1903',
    index: '02',
    title: 'Cột mốc địa lý & tên gọi “Sa Pả”',
    subtitle: 'Đoàn thám hiểm Sở Địa lý Đông Dương đặt chân tới cao nguyên',
    narrative:
      'Mùa đông năm 1903, đoàn thám hiểm thuộc Sở Địa lý Đông Dương do người Pháp dẫn đầu khi tiến hành đo đạc vùng núi phía Bắc đã đến cao nguyên Lo-Sui-Tung. Họ ghi chép tên vùng đất theo tiếng Quan thoại địa phương là “Sa Pả” — có nghĩa là “bãi cát” — do trước đây nơi đây từng có một bãi cát lớn là nơi họp chợ của cư dân quanh vùng. Sau này người Pháp đọc trại thành “Chapa”, rồi trở thành “Sa Pa” ngày nay.',
    quote: 'Từ một bãi cát nhỏ họp chợ giữa rừng sương, Sa Pa bước vào hành trình trở thành thị trấn nghỉ dưỡng huyền thoại của Đông Dương.',
    quoteSource: 'Lịch sử hình thành địa danh Sa Pa',
    keyFacts: [
      { label: 'Năm ghi nhận', value: '1903' },
      { label: 'Nghĩa gốc tên gọi', value: 'Bãi cát (Sa Pả)' },
      { label: 'Tên gọi cũ', value: 'Cao nguyên Lo-Sui-Tung' },
    ],
  },
  {
    id: '1920-1945',
    period: '1920 – 1945',
    index: '03',
    title: 'Đô thị nghỉ dưỡng giữa mây ngàn',
    subtitle: 'Những biệt thự đá và tuyến đường nối liền Lào Cai',
    narrative:
      'Nhờ khí hậu ôn đới mát lạnh quanh năm (nhiệt độ trung bình khoảng 15°C), năm 1922 người Pháp mở tuyến đường bộ lên Sa Pa và quy hoạch nơi đây thành trạm nghỉ dưỡng mùa hè. Hàng trăm biệt thự đá theo phong cách châu Âu, sân tennis, bệnh viện, trạm khí tượng và Nhà thờ Đá Sa Pa dần định hình nên diện mạo đô thị cổ kính ẩn mình trong rừng thông.',
    quote: 'Bốn mùa trong một ngày: buổi sáng như mùa xuân, trưa như mùa hạ, chiều như mùa thu và đêm đông se lạnh.',
    quoteSource: 'Ghi chép du khảo đầu thế kỷ XX',
    keyFacts: [
      { label: 'Mở đường bộ', value: 'Năm 1922' },
      { label: 'Khí hậu đặc trưng', value: 'Ôn đới núi cao (~15°C)' },
      { label: 'Kiến trúc tiêu biểu', value: 'Nhà thờ Đá & biệt thự cổ' },
    ],
  },
  {
    id: '1954-1990',
    period: '1954 – 1990',
    index: '04',
    title: 'Giữ gìn bản sắc & tái thiết bản làng',
    subtitle: 'Vượt qua thử thách chiến tranh, bảo tồn văn hóa vùng cao',
    narrative:
      'Qua những biến động lịch sử nửa sau thế kỷ XX, nhiều công trình cổ từng hư hại nhưng tinh thần đoàn kết của đồng bào các dân tộc vẫn bền bỉ giữ vững. Các phiên chợ cuối tuần, lễ hội Roóng Poọc của người Giáy, Tết nhảy của người Dao Đỏ và nghề dệt thổ cẩm H’Mông tiếp tục được trao truyền qua nhiều thế hệ, tạo nên linh hồn bền vững cho vùng đất.',
    quote: 'Sức sống thực sự của Sa Pa nằm ở hơi ấm bếp lửa, tiếng khèn gọi bạn và nét hoa văn sáp ong trên từng tấm vải chàm.',
    quoteSource: 'Ký sự văn hóa Lào Cai',
    keyFacts: [
      { label: 'Lễ hội tiêu biểu', value: 'Gầu Tào, Roóng Poọc' },
      { label: 'Di sản sống', value: 'Nghệ thuật vẽ sáp ong' },
      { label: 'Sinh kế', value: 'Lúa nước & thảo quả rừng' },
    ],
  },
  {
    id: '2016-nay',
    period: '2016 – Nay',
    index: '05',
    title: 'Vươn tầm điểm đến quốc tế',
    subtitle: 'Chinh phục Fansipan và hướng tới du lịch bền vững',
    narrative:
      'Năm 2016, tuyến cáp treo Fansipan đi vào hoạt động đã mở rộng cơ hội chạm tới “Nóc nhà Đông Dương” cho hàng triệu du khách trong và ngoài nước. Cùng với việc thành lập thị xã Sa Pa (2020), địa phương đang tập trung bảo tồn cảnh quan ruộng bậc thang Mường Hoa, phát triển du lịch cộng đồng (homestay bản làng) và tôn vinh giá trị văn hóa bản địa một cách bền vững.',
    quote: 'Phát triển hiện đại chỉ thực sự trọn vẹn khi mỗi nếp nhà gỗ và thửa ruộng bậc thang vẫn được trân trọng nguyên vẹn.',
    quoteSource: 'Định hướng bảo tồn Sa Pa xanh',
    keyFacts: [
      { label: 'Khai trương cáp treo', value: 'Tháng 2/2016' },
      { label: 'Lên thị xã', value: 'Năm 2020' },
      { label: 'Định hướng', value: 'Du lịch sinh thái & cộng đồng' },
    ],
  },
];

export const CULINARY_DISHES: CulinaryDish[] = [
  {
    id: 'thang-co',
    name: 'Thắng cố vùng cao',
    category: 'Món nước & Nóng',
    origin: 'Ẩm thực truyền thống người H’Mông (gần 200 năm)',
    shortDesc:
      'Món hầm đậm vị đại hồi, thảo quả, quế chi và gừng rừng ninh chậm trong chảo gang lớn, thường thưởng thức nóng hổi giữa tiết trời se lạnh phiên chợ.',
    ingredients: ['Thịt ngựa hoặc bò tươi', 'Thảo quả, đại hồi, quế chi', 'Hạt dổi, mắc khén', 'Hành lá và rau rừng'],
    servingNote: 'Ăn kèm xôi ngũ sắc hoặc cơm lam nướng và chén rượu ngô men lá thơm nồng.',
    featuredImage: '/src/assets/images/food_thang_co_1797989475618.jpg',
    imageCaption: 'Nồi thắng cố nghi ngút khói bên cơm lam ống nứa và xôi ngũ sắc vùng cao.',
    seasonBest: 'Ngon nhất mùa đông 8–14°C',
  },
  {
    id: 'lau-ca-hoi',
    name: 'Lẩu cá hồi Sa Pa',
    category: 'Món nước & Nóng',
    origin: 'Đặc sản cá nước lạnh dưới chân thác Bạc',
    shortDesc:
      'Cá hồi vân nuôi trong dòng suối lạnh Hoàng Liên có thớ thịt hồng cam săn chắc, ít mỡ, nhúng vào nồi nước dùng chua thanh cùng nấm hương rừng và rau cải mèo.',
    ingredients: ['Cá hồi vân Sa Pa thái lát', 'Cải mèo, cải xoong suối', 'Nấm hương rừng tươi', 'Cà chua, dứa và mẻ chua dịu'],
    servingNote: 'Chấm lát cá vừa chín tới với nước mắm chanh ớt rừng hoặc mù tạt nhẹ, kèm bún tươi.',
    featuredImage: '/src/assets/images/food_salmon_hotpot_1797989475188.jpg',
    imageCaption: 'Lẩu cá hồi vân ăn kèm rau cải mèo, nấm hương rừng giữa sương chiều Sa Pa.',
    seasonBest: 'Phù hợp quanh năm',
  },
  {
    id: 'lon-cap-nach',
    name: 'Lợn cắp nách nướng than',
    category: 'Món nướng & Nếp',
    origin: 'Giống lợn bản địa thả rông trên nương rẫy',
    shortDesc:
      'Thịt lợn bản nhỏ, bì giòn rụm, lớp thịt nạc xen mỡ mỏng thơm tự nhiên nhờ ăn rau rừng. Khi quay nguyên con trên than hồng sẽ tẩm ướp mật ong rừng, sả và lá móc mật.',
    ingredients: ['Lợn bản thả rông 10–15 kg', 'Hạt mắc khén & hạt dổi giã nhỏ', 'Mật ong rừng', 'Lá móc mật và sả'],
    servingNote: 'Thưởng thức nóng ngay khi vừa xuống bếp, chấm muối chanh ớt hoặc chẩm chéo.',
    iconKey: 'roasted-pork',
    seasonBest: 'Đậm vị nhất dịp cuối tuần',
  },
  {
    id: 'com-lam-xoi',
    name: 'Cơm lam & Xôi ngũ sắc',
    category: 'Món nướng & Nếp',
    origin: 'Lương thực nương rẫy của người Tày, Giáy, H’Mông',
    shortDesc:
      'Gạo nếp nương hạt tròn mẩy ngâm nước lá rừng tạo 5 sắc tự nhiên (tím lá cẩm, đỏ gấc, vàng nghệ, xanh lá dứa, trắng tinh khôi) hoặc nướng chín dẻo thơm trong ống tre non.',
    ingredients: ['Gạo nếp nương Sa Pa', 'Ống nứa non giữ nước', 'Lá cẩm, nghệ tươi, gấc rừng', 'Muối vừng rang thơm'],
    servingNote: 'Tước bỏ lớp vỏ tre cháy bên ngoài để giữ lớp màng lụa trắng thơm lừng quyện vị muối vừng.',
    iconKey: 'bamboo-rice',
    seasonBest: 'Mùa lúa mới tháng 9 – 10',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Đỉnh Fansipan (4 câu)
  {
    id: 'f1',
    landmarkId: 'fansipan',
    question: 'Đỉnh Fansipan có độ cao bao nhiêu mét so với mực nước biển?',
    options: ['2.843 m', '3.143 m', '3.413 m', '2.980 m'],
    correctIndex: 1,
    explanation:
      'Fansipan cao 3.143 m, được mệnh danh là “Nóc nhà Đông Dương” — đỉnh núi cao nhất của ba nước Việt Nam, Lào và Campuchia.',
  },
  {
    id: 'f2',
    landmarkId: 'fansipan',
    question: 'Trong tiếng địa phương, tên gọi “Hủa Xi Pan” của Fansipan mang ý nghĩa gì?',
    options: [
      'Ngọn núi quanh năm có tuyết',
      'Phiến đá khổng lồ chênh vênh',
      'Dòng suối trên mây xanh',
      'Con đường đi tới mặt trời',
    ],
    correctIndex: 1,
    explanation:
      'Người dân bản địa gọi đỉnh núi là “Hủa Xi Pan” — nghĩa là phiến đá khổng lồ chênh vênh, sau đó được người Pháp phiên âm thành Fansipan.',
  },
  {
    id: 'f3',
    landmarkId: 'fansipan',
    question: 'Đỉnh Fansipan thuộc dãy núi hùng vĩ nào ở vùng Tây Bắc?',
    options: ['Dãy Trường Sơn', 'Dãy Tam Đảo', 'Dãy Hoàng Liên Sơn', 'Dãy Bạch Mã'],
    correctIndex: 2,
    explanation:
      'Fansipan là đỉnh cao nhất của dãy Hoàng Liên Sơn, chạy dài qua hai tỉnh Lào Cai và Lai Châu với hệ sinh thái rừng nguyên sinh đặc hữu.',
  },
  {
    id: 'f4',
    landmarkId: 'fansipan',
    question: 'Loài hoa rừng nào nở rộ rực rỡ nhất trên sườn Fansipan vào khoảng tháng 3 – tháng 4?',
    options: ['Hoa đỗ quyên', 'Hoa phượng vĩ', 'Hoa sen đá trắng', 'Hoa súng núi'],
    correctIndex: 0,
    explanation:
      'Dãy Hoàng Liên Sơn là “vương quốc hoa đỗ quyên” của Việt Nam với hơn 40 loài đỗ quyên cổ thụ khoe sắc đỏ, vàng, hồng, trắng mỗi độ xuân về.',
  },

  // Bản Cát Cát (4 câu)
  {
    id: 'c1',
    landmarkId: 'cat-cat',
    question: 'Bản Cát Cát là nơi sinh sống lâu đời của cộng đồng dân tộc nào?',
    options: ['Người Ê-đê', 'Người H’Mông', 'Người Chăm', 'Người Khmer'],
    correctIndex: 1,
    explanation:
      'Bản Cát Cát được hình thành từ giữa thế kỷ XIX bởi đồng bào người H’Mông Đen, nổi bật với những nếp nhà gỗ mái lợp ván pơ-mu.',
  },
  {
    id: 'c2',
    landmarkId: 'cat-cat',
    question: 'Tên gọi “Cát Cát” bắt nguồn từ yếu tố thiên nhiên nào trong bản?',
    options: ['Cây cầu gỗ bắc qua suối', 'Thác nước CatScat (Thác Tiên Sa)', 'Đồi cát trắng đầu làng', 'Vườn hoa cải bên sườn đồi'],
    correctIndex: 1,
    explanation:
      'Đầu thế kỷ XX, khi người Pháp đến đây lập khu nghỉ dưỡng, họ ghi nhận thác nước đẹp trong vùng là “CatScat”, từ đó tên gọi Cát Cát ra đời.',
  },
  {
    id: 'c3',
    landmarkId: 'cat-cat',
    question: 'Nghề thủ công truyền thống nào đặc biệt nổi tiếng tại bản Cát Cát?',
    options: [
      'Gốm men rạn cổ',
      'Dệt thổ cẩm, nhuộm chàm và vẽ sáp ong',
      'Làm nón bài thơ',
      'Chạm khảm trai trên gỗ gụ',
    ],
    correctIndex: 1,
    explanation:
      'Phụ nữ H’Mông ở Cát Cát nổi tiếng khéo léo với quy trình se sợi lanh, vẽ hoa văn bằng sáp ong nóng rồi nhuộm chàm tự nhiên nhiều lần.',
  },
  {
    id: 'c4',
    landmarkId: 'cat-cat',
    question: 'Bản Cát Cát cách trung tâm thị xã Sa Pa khoảng bao nhiêu km?',
    options: ['Khoảng 2–3 km', 'Khoảng 18 km', 'Khoảng 35 km', 'Khoảng 50 km'],
    correctIndex: 0,
    explanation:
      'Cát Cát nằm ngay dưới chân dãy Hoàng Liên Sơn, chỉ cách trung tâm thị xã Sa Pa khoảng 2,5 km nên du khách rất dễ đi bộ khám phá.',
  },

  // Nhà thờ Đá Sa Pa (4 câu)
  {
    id: 's1',
    landmarkId: 'stone-church',
    question: 'Nhà thờ Đá Sa Pa được xây dựng theo phong cách kiến trúc nào?',
    options: ['Kiến trúc Baroque', 'Kiến trúc Gothic La Mã', 'Kiến trúc Phục Hưng Ý', 'Kiến trúc Hiện đại'],
    correctIndex: 1,
    explanation:
      'Công trình mang dấu ấn Gothic La Mã rõ nét qua mái nhà hình chóp nhọn, vòm cửa cuốn cao và mặt bằng hình thánh giá.',
  },
  {
    id: 's2',
    landmarkId: 'stone-church',
    question: 'Vật liệu kết dính đặc biệt nào được dùng cùng đá đẽo khi xây Nhà thờ Đá Sa Pa?',
    options: ['Keo nhựa thông và đất sét', 'Hỗn hợp cát, vôi và mật mía', 'Xi măng cốt thép hiện đại', 'Bột đá hoa cương và dầu dừa'],
    correctIndex: 1,
    explanation:
      'Những người thợ xưa đã dùng cát, vôi và mật mía trộn đều để gắn kết các khối đá đẽo thủ công, giúp tường thành bền vững qua hơn 100 năm.',
  },
  {
    id: 's3',
    landmarkId: 'stone-church',
    question: 'Nhà thờ Đá Sa Pa được khởi công xây dựng vào năm nào?',
    options: ['Năm 1850', 'Năm 1895', 'Năm 1954', 'Năm 1978'],
    correctIndex: 1,
    explanation:
      'Công trình được khởi công vào năm 1895, mang tên chính thức là Nhà thờ Đức Mẹ Mân Côi và là di sản kiến trúc Pháp cổ tiêu biểu tại Sa Pa.',
  },
  {
    id: 's4',
    landmarkId: 'stone-church',
    question: 'Chiều cao tháp chuông của Nhà thờ Đá Sa Pa vào khoảng bao nhiêu mét?',
    options: ['8 m', '20 m', '45 m', '60 m'],
    correctIndex: 1,
    explanation:
      'Tháp chuông cao khoảng 20 m vươn lên giữa nền trời mù sương; bên trong lưu giữ quả chuông đồng được đúc từ năm 1932 nặng khoảng 500 kg.',
  },
];

export const MEMORY_SYMBOLS: MemoryCardSymbol[] = [
  { id: 'fansipan', label: 'Fansipan', sublabel: '3.143 m' },
  { id: 'church', label: 'Nhà thờ Đá', sublabel: '1895' },
  { id: 'catcat', label: 'Thác Cát Cát', sublabel: 'Tiên Sa' },
  { id: 'terrace', label: 'Ruộng bậc thang', sublabel: 'Mường Hoa' },
  { id: 'brocade', label: 'Thổ cẩm', sublabel: 'Màu chàm' },
  { id: 'thangco', label: 'Thắng cố', sublabel: 'Thảo quả' },
  { id: 'comlam', label: 'Cơm lam', sublabel: 'Ống nứa' },
  { id: 'rhododendron', label: 'Đỗ quyên', sublabel: 'Hoa rừng' },
];
