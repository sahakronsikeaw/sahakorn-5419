// ===== Places Data : China Travel =====
const PLACES = [
  {
    id: "great-wall",
    name: "กำแพงเมืองจีน",
    area: "ปักกิ่ง",
    category: "ประวัติศาสตร์โลก",
    tags: ["มรดกโลก", "ประวัติศาสตร์", "ถ่ายรูป"],
    desc: "หนึ่งในสิ่งมหัศจรรย์ของโลก เหมาะเดินชมและถ่ายภาพวิวภูเขา",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpjvOEN-l08BMF0EMKZrbuwGkWFDHaFwKS_A&s",
    gallery: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpjvOEN-l08BMF0EMKZrbuwGkWFDHaFwKS_A&s",
      "https://dimg04.tripcdn.com/images/1mj3g12000mayz8fm77CB_C_800_600_R5.jpg_.webp?proc=autoorient&proc=source%2Ftrip",
      "https://www.expedia.co.th/stories/wp-content/uploads/2022/07/3.Simatai-1.jpg"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Great+Wall+of+China"
  },
  {
    id: "forbidden-city",
    name: "พระราชวังต้องห้าม",
    area: "ปักกิ่ง",
    category: "วัง & ประวัติศาสตร์",
    tags: ["ราชวงศ์", "พิพิธภัณฑ์", "มรดกโลก"],
    desc: "พระราชวังโบราณของจักรพรรดิจีน ปัจจุบันเป็นพิพิธภัณฑ์ขนาดใหญ่",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuNUyi1pN_u9e96cXelM98Ns_L6yjkuEFCJQ&s",
    gallery: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuNUyi1pN_u9e96cXelM98Ns_L6yjkuEFCJQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTay70Pe8RXl-sKE2LG0ygwhI2jpm7BI2uBZw&s"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Forbidden+City+Beijing"
  },
  {
    id: "shanghai-bund",
    name: "เดอะบันด์ (The Bund)",
    area: "เซี่ยงไฮ้",
    category: "เมือง & สถาปัตยกรรม",
    tags: ["วิวเมือง", "แม่น้ำ", "กลางคืน"],
    desc: "จุดชมวิวแม่น้ำหวงผู่ เหมาะเดินเล่นและชมตึกยามค่ำคืน",
    img: "https://article.tcdc.or.th/uploads/article-detail-img/tmp/F3XGcnmpTFzrt7XVpT2XI31mXABhU80o2VOZ8RLp.jpeg?11112024082104",
    gallery: [
      "https://article.tcdc.or.th/uploads/article-detail-img/tmp/F3XGcnmpTFzrt7XVpT2XI31mXABhU80o2VOZ8RLp.jpeg?11112024082104",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHjgDV5IvdML90CPOb-JlVUmHhQ9X3Xdgi8A&s"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=The+Bund+Shanghai"
  },
  {
    id: "terracotta-army",
    name: "กองทัพทหารดินเผา",
    area: "ซีอาน",
    category: "โบราณสถาน",
    tags: ["ประวัติศาสตร์", "มรดกโลก", "ราชวงศ์ฉิน"],
    desc: "กองทัพดินเผาของจักรพรรดิฉินซีฮ่องเต้ อายุกว่า 2,000 ปี",
    img: "https://www.chinaprovisa.com/wp-content/uploads/2021/11/Terracotta-Army-chinaprovisa.jpg.webp",
    gallery: [
      "https://www.chinaprovisa.com/wp-content/uploads/2021/11/Terracotta-Army-chinaprovisa.jpg.webp",
      "https://i0.wp.com/www.iurban.in.th/wp-content/uploads/2017/08/169-1.jpg?ssl=1"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Terracotta+Army+Xian"
  },
  {
    id: "zhangjiajie",
    name: "อุทยานแห่งชาติจางเจียเจี้ย",
    area: "หูหนาน",
    category: "ธรรมชาติ",
    tags: ["ภูเขาหิน", "วิว", "Avatar"],
    desc: "ภูเขาหินทรงเสาสูง แรงบันดาลใจจากภาพยนตร์ Avatar",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5PLCuLLhIpUz-Bo5ADm9vrlLWyFtQA3sJ0w&s",
    gallery: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5PLCuLLhIpUz-Bo5ADm9vrlLWyFtQA3sJ0w&s",
      "https://www.wonderfulpackage.com/uploads/moxie/Article/china/Zhangjiajie/Zhangjiajie2.png"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Zhangjiajie+National+Forest+Park"
  },
  {
    id: "guilin",
    name: "กุ้ยหลิน – แม่น้ำหลีเจียง",
    area: "กวางสี",
    category: "ธรรมชาติ",
    tags: ["ล่องเรือ", "ภูเขาหินปูน", "วิว"],
    desc: "ทิวทัศน์ภูเขาหินปูนและแม่น้ำที่สวยงามระดับโลก",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVB8G7nO2_oEczJhk97PV-5tTM0DIrTD8x8A&s",
    gallery: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVB8G7nO2_oEczJhk97PV-5tTM0DIrTD8x8A&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnDm5arv8YiVoCMKKjap_v0WnlYbfs4Thwjw&s"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Li+River+Guilin"
  },
  {
    id: "liangshan-mountains",
    name: "เทือกเขาหลียงซาน",
    area: "เสฉวน",
    category: "ธรรมชาติ",
    tags: ["ภูเขา", "เดินป่า", "วิว"],
    desc: "เทือกเขาที่มีธรรมชาติสวยงาม เหมาะสำหรับการเดินป่าและถ่ายภาพภูมิประเทศ",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMy-MW1wWtzJQp9_UW7_clZ_3BKaTiLuVGkw&s",
    gallery: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMy-MW1wWtzJQp9_UW7_clZ_3BKaTiLuVGkw&s",
      "https://s.isanook.com/tr/0/ui/285/1427745/202530679_191946439542557_8233925932290971692_n.jpg"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Liangshan+Mountains+Sichuan"
  },
  {
    id: "potala-palace",
    name: "พระราชวังโปตาลา",
    area: "ลาซา, ทิเบต",
    category: "วัง & วัฒนธรรม",
    tags: ["วัด", "พระราชวัง", "มรดกโลก"],
    desc: "อดีตพระราชวังของดาไลลามะ สถานที่ศักดิ์สิทธิ์และมรดกโลก",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVU4oo9oaW8BXWgk0cCvJfUseJlGNwIZnK5A&s",
    gallery: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVU4oo9oaW8BXWgk0cCvJfUseJlGNwIZnK5A&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGd3qYQyBjiht3Rx5TyGYkkUmqTf2ForBWQA&s"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Potala+Palace+Lhasa"
  },
  {
    id: "yellow-mountain",
    name: "ภูเขาหวงซาน (Yellow Mountain)",
    area: "อันฮุย",
    category: "ธรรมชาติ",
    tags: ["ภูเขาหินแกรนิต", "ทะเลหมอก", "เดินป่า"],
    desc: "ภูเขาหินแกรนิตที่มีชื่อเสียงในเรื่องทะเลหมอกและต้นสนโบราณ เหมาะถ่ายภาพทุกฤดูกาล",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-h2G8asBRa3FH920RT-GpqYoiTdSLF5QnYQ&s",
    gallery: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-h2G8asBRa3FH920RT-GpqYoiTdSLF5QnYQ&s",
      "https://image.makewebcdn.com/makeweb/0/4dP10brCy/Content/huangshan_famous_rocks.png?v=202405291424"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Yellow+Mountain+Anhui"
  },
  {
    id: "jiuzhaigou-valley",
    name: "อุทยานแห่งชาติจิ่วไจ้โกว",
    area: "เสฉวน",
    category: "ธรรมชาติ",
    tags: ["ทะเลสาบ", "น้ำตก", "ป่า"],
    desc: "อุทยานชื่อดังของจีน มีทะเลสาบสีฟ้าใส น้ำตก และป่าธรรมชาติสวยงาม",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMl71VQw7ZEIlZ4QA4WWBe8TRlutHRPexI8Q&s",
    gallery: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMl71VQw7ZEIlZ4QA4WWBe8TRlutHRPexI8Q&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXl_BQ0BiFzgCiiFpYNfy2-aUViKVIwtPLdg&s"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Jiuzhaigou+National+Park+Sichuan"
  }
];
