// بيانات الكروت
const cardsData = [
    {
        name: 'محمودحبيب', 
        description: 'مطور ويب محترف بخبرة 5 سنوات في تطوير التطبيقات الحديثة باستخدام React و Node.js.',
        image: 'Untitled.jpg'
    },
    {
      name:'فريدة',
        description: 'مصممة جرافيك مبدعة متخصصة في تصميم الشعارات والهويات البصرية للعلامات التجارية.',
        image: 'WhatsApp Image 2025-11-11 at 8.35.25 PM.jpeg'
    },
    {
        name: ' عبدالرحمن علاء', 
        description: 'مهندس برمجيات متخصص في تطبيقات الجوال والذكاء الاصطناعي مع خبرة تزيد عن 7 سنوات.',
        image: 'مهندس عبدالرحمن.jpg'
    }
];

// الوصول إلى العنصر الرئيسي باستخدام getElementById
const cardsContainer = document.getElementById('cards');

// إنشاء الكروت باستخدام for...of loop
for (const cardData of cardsData) {
    // إنشاء عنصر الكارت
    const card = document.createElement('div');
    card.setAttribute('class', 'card');
    
    // إنشاء عنصر الصورة
    const image = document.createElement('img');
    image.setAttribute('src', cardData.image);
    image.setAttribute('alt', `صورة ${cardData.name}`);
    
    // إنشاء عنصر العنوان
    const heading = document.createElement('h2');
    const headingText = document.createTextNode(cardData.name);
    heading.appendChild(headingText);
    
    // إنشاء عنصر الوصف
    const paragraph = document.createElement('p');
    const paragraphText = document.createTextNode(cardData.description);
    paragraph.appendChild(paragraphText);
    
    // إضافة العناصر إلى الكارت
    card.appendChild(image);
    card.appendChild(heading);
    card.appendChild(paragraph);
    
    // إضافة الكارت إلى الحاوية الرئيسية
    cardsContainer.appendChild(card);
}

// استخدام querySelectorAll لتغيير لون خلفية جميع الكروت
const changeColorBtn = document.getElementById('changeColorBtn');
let isOriginalColor = true;

changeColorBtn.addEventListener('click', function() {
    const allCards = document.querySelectorAll('.card');
    
    if (isOriginalColor) {
        // تغيير لون خلفية جميع الكروت
        allCards.forEach(card => {
            card.style.backgroundColor = '#e8f5e9';
            card.style.border = '2px solid #4CAF50';
        });
    } else {
        // إعادة الألوان الأصلية
        allCards.forEach(card => {
            card.style.backgroundColor = '#fff';
            card.style.border = 'none';
        });
    }
    
    isOriginalColor = !isOriginalColor;
});