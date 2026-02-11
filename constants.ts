
import { EnvelopeData, CardData } from './types';

// Generate 16 envelopes with deterministic "random" values for the visual scatter
export const ENVELOPES: EnvelopeData[] = Array.from({ length: 16 }).map((_, i) => ({
  id: i + 1,
  rotation: (i % 2 === 0 ? 1 : -1) * ((i * 3) % 5 + 1), // -6 to +6 degrees roughly
  xOffset: ((i * 7) % 10) - 5,
  yOffset: ((i * 11) % 10) - 5,
  delay: i * 0.1,
}));

// Base content for the cards
const RAW_CARDS: CardData[] = [
  {
    id: 1,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho những bông hoa nở chậm cũng được, nở sớm cũng được — miễn là nở theo cách rực rỡ và độc bản nhất của chính mình.",
      context_title: "Rút ra bài học từ:",
      context_quote: "“Chiết cành: Toàn diện, nguyên khối” – Vietnamnet. Nhiều sự trùng hợp khó đặt tên.",
      value: "Top1 Server",
      unit: "Đạo nhạc Turn Ownership"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May flowers bloom early or late — as long as they bloom in their own unmistakable way.",
      context_title: "Lesson drawn from:",
      context_quote: "“Grafting for completeness” — forcing uniformity rarely creates brilliance.",
      value: "Top 1 Server",
      unit: "Plagiarism Turned Ownership"
    },
    youtube: {
      video_id: "qG1BaZ39qhk",
      title: "Em đừng đi"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjy85-2c37de6d-f2e1-4b2b-bf68-ae0c15d64961.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnank4NS0yYzM3ZGU2ZC1mMmUxLTRiMmItYmY2OC1hZTBjMTVkNjQ5NjEucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.4lWB1K64YvNKPzbnh6J2XowDscHsj6H2DKBUnpo9uRk"
  },
  {
    id: 2,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho những cô gái biết yêu bản thân, có sự nghiệp và tự kiếm tiền bằng sức lực và trí tuệ của mình — thay vì trở thành một tệp đính kèm hay gắn với một acronym nào đó.",
      context_title: "Rút ra bài học từ:",
      context_quote: "Những title bí ẩn nhất thế giới: Trà xanh không danh phận, hay Diễn viên được khoác thêm chiếc áo PM để làm jobs nội bộ (à PM là Public Mystery à =)))))",
      value: "Luật rừng đánh tráo khái niệm",
      unit: "Điều khoản Literacy"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May women value themselves, build real careers, and earn independently — instead of becoming footnotes attached to someone else’s acronym.",
      context_title: "Lesson drawn from:",
      context_quote: "Public mysteries, misplaced titles, and borrowed prestige.",
      value: "Rotting jungle law",
      unit: "Legal literacy"
    },
    youtube: {
      video_id: "P2nnRDpucs8",
      title: "Chúng ta của hiện tại"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjybn-5d880ef2-0616-4f15-984d-59e8ccbf717a.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnanlibi01ZDg4MGVmMi0wNjE2LTRmMTUtOTg0ZC01OWU4Y2NiZjcxN2EucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.kNxsSkkbP_7kiqQJeFHvFvkDvhcGS1ru5B8KNjlBdf0"
  },
  {
    id: 3,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc fandom nào đó sớm phân biệt được giữa “inspired” và “imported”, giữa hội nhập giao thoa văn hoá vs nhập khẩu beat và xào melody",
      context_title: "Rút ra bài học từ:",
      context_quote: "Nhạc thì bê mượn từ Hàn về, nhưng đụng tí là chửi critics là Hàn nô, sính ngoại (mà KOLs bên Hàn nhắc tới là vào tung hô vội, từng có cả “K-netz giả” vào bình luận cho đủ vibe vươn tầm châu Á)",
      value: "Trái ớt hiểm",
      unit: "Cắn bậy trade-offs"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May fandoms learn the difference between inspired and imported, between cultural exchange and beat recycling.",
      context_title: "Lesson drawn from:",
      context_quote: "Borrowed sounds, recycled defenses.",
      value: "Two chilies",
      unit: "Reckless trade-offs"
    },
    youtube: {
      video_id: "uR9ZwejfuR8",
      title: "Chúng ta không thuộc về nhau"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjy6y-684a18eb-2d10-4b25-b759-2db4b5588a09.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnank2eS02ODRhMThlYi0yZDEwLTRiMjUtYjc1OS0yZGI0YjU1ODhhMDkucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.RndJk1ucfo8NZfyExVgdRlEeJMj8ClN2SWZx73DNTtw"
  },
  {
    id: 4,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho những cuộc tranh luận sau này bớt dùng khẩu hiệu thay cho lý lẽ, và bớt lấy sự im lặng của người khác làm bằng chứng vô tội",
      context_title: "Rút ra bài học từ:",
      context_quote: "Phản biện về đạo nhạc lúc nào cũng một bài: “Đạo thì kiện đi”, trong khi vị thế quốc tế chưa tới mức ai rảnh mà kiện, còn luật bản quyền thời đó thì bị mang ra tranh cãi như… trò cười",
      value: "1 dĩa hàu nướng đá + 5 bát hến",
      unit: "Phản ĐM công trạng"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May future debates rely less on slogans and more on reasoning — and stop mistaking silence for innocence.",
      context_title: "Lesson drawn from:",
      context_quote: "“If it’s plagiarism, sue us” — said by people who know the law least.",
      value: "Grilled oysters & clam bowls",
      unit: "Anti-merit performance"
    },
    youtube: {
      video_id: "uw11eF7Lehc",
      title: "Có chắc yêu là đây"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgkka0-e76a3db4-2912-45af-9a3f-1c8c0e8950cf.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxna2thMC1lNzZhM2RiNC0yOTEyLTQ1YWYtOWEzZi0xYzhjMGU4OTUwY2YucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.f0pKPjBRTZESwMXs2ePmetZOXdSTTmREe5jJ3a-6INY"
  },
  {
    id: 5,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "--> Chúc cho khái niệm “giá trị thương mại” sớm được hiểu là tiền thật – vé thật – sức mua thật, chứ không phải chiêu thức đi vòng, & Brands giúp làm đẹp thêm số liệu rồi nhận vơ cho oai =))))",
      context_title: "Rút ra bài học từ:",
      context_quote: "Fan bô bô về giá trị thương mại nhưng idol toàn diễn fest free, (một bộ phận fan thì rủ nhau mua máy Oppo lấy vé rồi hoàn trả, show ế view thì photoshop =)))",
      value: "Khép lại",
      unit: "Phông bạc Slots"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May “commercial value” mean real money, real tickets, real demand — not creative accounting for bragging rights.",
      context_title: "Lesson drawn from:",
      context_quote: "Free shows, fake stats, and convenient narratives.",
      value: "Closure",
      unit: "Salary flex slots"
    },
    youtube: {
      video_id: "zpwwM_HTkok",
      title: "Em của ngày hôm qua"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjy7c-82934753-35d5-4151-8876-ae6761e225cf.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnank3Yy04MjkzNDc1My0zNWQ1LTQxNTEtODg3Ni1hZTY3NjFlMjI1Y2YucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.GEuvdUV9JNmqcCQBJo3pfy12W_SnspZTF-fkKUtuP9I"
  },
  {
    id: 6,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho sự bảo vệ thần tượng sớm có chung một kịch bản, đỡ phải vừa phủ nhận giống nhau vừa xin thông cảm thời Underground vì… typebeat =)))",
      context_title: "Rút ra bài học từ:",
      context_quote: "Beat (uncredited borrowing) thì mỗi nhóm sku cãi một kiểu: người bảo hồi underground nên thông cảm, người bảo nghe không giống, người bảo copy nhưng viral hơn là được.",
      value: "Ê hề",
      unit: "Tẩy não Certification"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May idol defense scripts become consistent — fewer contradictions, fewer excuses.",
      context_title: "Lesson drawn from:",
      context_quote: "It doesn’t sound the same” and “it’s okay, it was underground",
      value: "Overflowing",
      unit: "Brainwash certification"
    },
    youtube: {
      video_id: "fMnpiBpmXY4",
      title: "Chắc ai đó sẽ về"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjy8t-598cbac5-66e4-49fd-a90a-aaa3da43229d.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnank4dC01OThjYmFjNS02NmU0LTQ5ZmQtYTkwYS1hYWEzZGE0MzIyOWQucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.g_wfZhkLtlzuIca4HQiLyQsLqV0L57FePQCUkfQEBWs"
  },
  {
    id: 7,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho “respect” không trở thành công cụ an toàn để đứng cạnh một cái tên hot, và cũng không bị fandom \"não tôm\" nọ dùng làm bằng chứng hay mặc định là chân lý thay cho tranh luận chuyên môn.",
      context_title: "Rút ra bài học từ:",
      context_quote: "Lôi phát ngôn của ca sĩ khác, người mẫu, influencer về “respect Sơn Tùng” để làm lá chắn cho tranh cãi đạo nhạc",
      value: "Bay màu",
      unit: "International Dream"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May “respect” stop being a shield and start being earned — not borrowed.",
      context_title: "Lesson drawn from:",
      context_quote: "Quoting others to dodge criticism.",
      value: "Vanished",
      unit: "International dream"
    },
    youtube: {
      video_id: "LPK6YM05wYQ",
      title: "Nắng ấm xa dần"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjy7r-e48dfcc5-c18b-4729-9c69-7334879e3795.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnank3ci1lNDhkZmNjNS1jMThiLTQ3MjktOWM2OS03MzM0ODc5ZTM3OTUucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.aVM6myho7DIUeNA_HTy6JQuQfDGZkyz3COkYONsmw9A"
  },
  {
    id: 8,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho fandom Sku sớm nâng cấp tư duy: bớt phông bạc lương & học vấn vô nghĩa, thay vì thể hiện trình phản biện bằng kiến thức, văn minh, lập luận chặt chẽ và logic",
      context_title: "Rút ra bài học từ:",
      context_quote: "Những tệp fan hung hăng và bầy đàn nhộn nhịp nhất của Sku chuyên đi múa mồm và phông bạc: như Achillchilli khoe lương 62tr, bú đẫm NFT và con Mimy.is.4.real là khoe học Luật nhưng phát ngôn & kĩ năng phản biện ngu như bo`, me'o có tư duy logic tí nào",
      value: "Sự khinh bỉ",
      unit: "Phản biện Skills"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May fandoms upgrade their thinking — fewer salary flexes, more logical arguments.",
      context_title: "Lesson drawn from:",
      context_quote: "Loud confidence, thin reasoning.",
      value: "Contempt",
      unit: "Critical thinking skills"
    },
    youtube: {
      video_id: "eeGQgT0voSM",
      title: "Cơn mưa ngang qua"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjy92-7b47eb76-1352-4259-8f53-a5544fa7977f.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnank5Mi03YjQ3ZWI3Ni0xMzUyLTQyNTktOGY1My1hNTU0NGZhNzk3N2YucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.rBPeFt6bUyCriNYHDXY3CUtvbIwyzka6eKuxO6sH-84"
  },
  {
    id: 9,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho nghệ thuật còn được đo bằng chiều sâu và ảnh hưởng tích cực, làm nghề tử tế, không phải chỉ bằng những con số sản sinh không kịp như số scandal của Sơn Tùng =)))",
      context_title: "Rút ra bài học từ:",
      context_quote: "So view, tương tác, chỉ số truyền thông như thước đo tối thượng của nghệ thuật; trong khi nhiều sản phẩm nhạc bị chê vẫn view cao ngất. Như Jack rác rưởi nhạc phèn ói mà view còn nhiều hơn ST kìa =))). Nó mà ko bị phốt nặng có khi độ thảo luận cho ST hít khói =))))). À nhiều nghệ sĩ có tên tuổi vươn tầm thế giới nhưng view vẫn lẹt đẹt flop lắm, sku muốn t kể vài cái tên không :)))))",
      value: "2 sản phẩm",
      unit: "Bánh kem Matcha"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May art be measured by depth and impact, not just views and endless controversies.",
      context_title: "Lesson drawn from:",
      context_quote: "Numbers don’t equal meaning.",
      value: "Two products",
      unit: "Matcha cake units"
    },
    youtube: {
      video_id: "ISz-RZXZaLE",
      title: "Đừng về trễ"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjy9l-30c2f18a-b130-4d7b-9c2d-a63335b5bf6b.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnank5bC0zMGMyZjE4YS1iMTMwLTRkN2ItOWMyZC1hNjMzMzViNWJmNmIucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.KfOTtn7gXPw9luEO9YYEi6Hkm6z2aiCCBJHDUt_5af8"
  },
  {
    id: 10,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho sự nghiệp Top1 nào đó sớm có những cột mốc mang tính cái tôi cá nhân & tầm nhìn & concept xuyên suốt, dấu ấn trong hành trình nghệ thuật, thay vì chỉ là chuỗi single mượn beat để kể sức viral.",
      context_title: "Rút ra bài học từ:",
      context_quote: "Hoạt động 10 năm không ra nổi 1 album còn bô bô tự hào, thách người trong ngành nào bênh không biết ngại như Sku =)))))",
      value: "Cỏ fake",
      unit: "Chạm cỏ Experience"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May a Top 1 career eventually show a coherent artistic vision — not just viral singles stitched together.",
      context_title: "Lesson drawn from:",
      context_quote: "A decade without a full album.",
      value: "Fake grass",
      unit: "Touching-grass experience"
    },
    youtube: {
      video_id: "rsMVFeFUwz4",
      title: "Em Đã Đến Lúc Thức Tỉnh"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjy9h-19d940fa-909b-44c2-ac9e-4e77596bc762.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnank5aC0xOWQ5NDBmYS05MDliLTQ0YzItYWM5ZS00ZTc3NTk2YmM3NjIucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.GoEBbgys2sAnUDRkOVMzja5NAlTJTUNhFMLX9Ch1w3w"
  },
  {
    id: 11,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho khái niệm “đẳng cấp quốc tế” sớm đi kèm chuẩn biểu diễn quốc tế, để tự hào không chỉ gói gọn trong tiêu chí máng mương của Sku :)))",
      context_title: "Rút ra bài học từ:",
      context_quote: "Lười hát live, backtrack là chính, nhảy thì vừa đủ minh hoạ, fan bảo đẳng cấp là đứng yên vẫn khuấy động đám đông; mang thói quen đó ra US-UK hay Hàn chắc bị chửi ko ngóc đầu lên được rồi =))).",
      value: "Archived",
      unit: "Chiều cao Level"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May “international class” include international performance standards — not just standing still with confidence.",
      context_title: "Lesson drawn from:",
      context_quote: "Backtracks louder than vocals, applause louder than critique.",
      value: "Archived",
      unit: "Height level"
    },
    youtube: {
      video_id: "oIFqYDvSEj8",
      title: "Cơn mưa ngang qua 3"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjya0-0b92096c-d817-4bdc-b0c8-a61dcacf6442.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnanlhMC0wYjkyMDk2Yy1kODE3LTRiZGMtYjBjOC1hNjFkY2FjZjY0NDIucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.U20mIiOT9VLPSisrFyYCgEUMP952ah8DqJyY5JGATEQ"
  },
  {
    id: 12,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho lòng trung thành sớm được chứng minh bằng hành động thiết thực, chứ không chỉ bằng tiếng nói to và gào mõm bầy đàn trên mạng xã hội",
      context_title: "Rút ra bài học từ:",
      context_quote: "Fandom càng ngày càng nghèo, làm projects bèo bọt, donate quỹ mấy chục triệu cũng tốn cả tháng, donate qq gì còn thua động anti=))))",
      value: "Giãy mõm",
      unit: "Concert Ticket"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May loyalty be proven through action, not volume.",
      context_title: "Lesson drawn from:",
      context_quote: "Small donations, big slogans.",
      value: "Loud whining",
      unit: "Concert tickets"
    },
    youtube: {
      video_id: "wHS-TgMn_-E",
      title: "Một cộng một lớn hơn hai"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjy6o-fc3d7531-e34c-41b2-a984-e01cfefeae59.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnank2by1mYzNkNzUzMS1lMzRjLTQxYjItYTk4NC1lMDFjZmVmZWFlNTkucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.Mo4EQQ4_Ivcl6isjh9HPunGUlfhKdgcTvsNo71GemGQ"
  },
  {
    id: 13,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho sự \"phán xét\" của Sku bớt chọn lọc theo hoàn cảnh, để hôm nay không phải muối mặt & nhục nhã với những lời buông vội hôm qua.",
      context_title: "Rút ra bài học từ:",
      context_quote: "Fan bảo ST đẳng cấp quá không thèm chơi cùng ai, vùi đập cả tên tuổi Tùng Dương, thế mà vừa rồi bị Tùng Dương lên khen \"troll\" thêm 1 vố đau nữa, TD xưa lên án ST đạo nhạc, gần đây có kể lại mấy năm trước ST mời ra mắt sản phẩm mới TD ko đi, A80 vừa rồi còn sử dụng nhạc TD, xong cả đám Sku bu vào khen, ngịa hết cả Sku, trước chửi người ta hám fame hết hồn =)))",
      value: "62 triệu + NFT pump rent",
      unit: "Uy tín Credit"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May judgments become less situational — so today’s praise doesn’t contradict yesterday’s insults.",
      context_title: "Lesson drawn from:",
      context_quote: "Calling others fame-hungry… until approval arrives.",
      value: "62 million + NFT pump rent",
      unit: "Credibility score"
    },
    youtube: {
      video_id: "uw11eF7Lehc",
      title: "Có chắc yêu là đây"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjyau-80ac2388-dcaa-481b-a570-2bc1d3716566.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnanlhdS04MGFjMjM4OC1kY2FhLTQ4MWItYTU3MC0yYmMxZDM3MTY1NjYucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.UJECkL0y1THt4oLSN7TpipKOB4YovwzF-C4ie4EfDZc"
  },
  {
    id: 14,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho niềm tự hào của Sku sớm được cập nhật theo hiện tại & tương lai, thay vì sống mãi trong hào quang cũ kĩ",
      context_title: "Rút ra bài học từ:",
      context_quote: "Chê người ta làm concert > nhưng khoe làm cc từ nhiều năm trước rồi. Chê người ta được giải thưởng > nhưng khoe mấy giải đó đạt từ nhiều năm trước rồi. Sku toàn thích sống ở thì quá khứ đi lùi hử =)))",
      value: "Rác rưởi",
      unit: "Kiến Thức Stamina"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May pride update itself — instead of living forever in past glory.",
      context_title: "Lesson drawn from:",
      context_quote: "Yesterday’s trophies don’t solve today’s questions.",
      value: "Garbage",
      unit: "Knowledge stamina"
    },
    youtube: {
      video_id: "LPK6YM05wYQ",
      title: "Nắng ấm xa dần"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjyb2-c5600d9c-9915-472b-894a-d3eebf82082b.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnanliMi1jNTYwMGQ5Yy05OTE1LTQ3MmItODk0YS1kM2VlYmY4MjA4MmIucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.te7MOuADIm8QnXQ1YJS1DKZnX9x7JtIybBBK136KsqY"
  },
  {
    id: 15,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho ai còn cố chấp ở lại thì ở cho nổi (lềnh phềnh như Hải tú), ai đi được (thoát kiếp nạn) thì mới là sinh tồn.",
      context_title: "Rút ra bài học từ:",
      context_quote: "Hùa vào bảo Kay Trần ăn cháo đá bát chứ không biết các Nhạc sĩ hay OG, nghệ sĩ nào tố vs khịa ST bội bạc, vô ơn đâu ha. Mà Kay đang hot vào MTP 1 phát là sự nghiệp đi tèo luôn, thoát ra khỏi mới lên được =))))",
      value: "Vô tội \"vạ\"",
      unit: "Scandals"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May those who stay survive — and those who leave finally grow.",
      context_title: "Lesson drawn from:",
      context_quote: "Leaving isn’t betrayal; sometimes it’s escape.",
      value: "Accidental innocence",
      unit: "Scandals"
    },
    youtube: {
      video_id: "eeGQgT0voSM",
      title: "Cơn mưa ngang qua"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjybc-d79fc2da-5a7a-4d5c-86f3-155a21537e58.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnanliYy1kNzlmYzJkYS01YTdhLTRkNWMtODZmMy0xNTVhMjE1MzdlNTgucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.AFRzIJR5YDUpl03mqIa5mALs5PeBIN9l7J1q5jFrOjA"
  },
  {
    id: 16,
    vi: {
      benediction_title: "Thông điệp:",
      benediction_text: "Chúc cho khái niệm “công ty giải trí lớn” sớm được chứng minh bằng khả năng nuôi nhiều tài năng, chứ không phải bằng một người chạy show để gánh cả hệ thống =))))))",
      context_title: "Rút ra bài học từ:",
      context_quote: "“Sơn Tùng được nhiều nghệ sĩ và tài năng trẻ ngưỡng mộ” - theo những tin được phô bày, nhưng đe'o ai thèm vào MTP làm talents hết. Một mình Síp chạy show sấp mặt nuôi cả công ty mấy trăm người (theo bọn sku nổ thế để cho cảm giác công ty lớn đồ đó =))))). Nghe là thấy vả nhau bôm bốp luôn mừ =)))",
      value: "Skull trống não (Sku)",
      unit: "IQ Points"
    },
    en: {
      benediction_title: "Message:",
      benediction_text: "May the term “big entertainment company” be proven by nurturing talent — not by one star carrying the entire system.",
      context_title: "Lesson drawn from:",
      context_quote: "Scale isn’t size. It’s structure.",
      value: "Empty skull (Sku)",
      unit: "IQ points"
    },
    youtube: {
      video_id: "uR9ZwejfuR8",
      title: "Chúng ta không thuộc về nhau"
    },
    image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgjyaf-9d8d4937-6b19-4e81-a7f8-f19adadf736c.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnanlhZi05ZDhkNDkzNy02YjE5LTRlODEtYTdmOC1mMTlhZGFkZjczNmMucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.sVsGpbQG2wzKmofB_18Nb1JlBx4xL5Z6PkXykDUdk8g"
  }
];

// Replicate and cycle the cards to fill all 16 slots deterministically
export const CARDS_DB: CardData[] = Array.from({ length: 16 }).map((_, i) => {
  const template = RAW_CARDS[i % RAW_CARDS.length];
  return {
    ...template,
    id: i + 1
  };
});
