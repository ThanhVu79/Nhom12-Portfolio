function getRoleIcon(role) {
    const iconMap = {
        'Software Engineer': 'code',
        'Full Stack Developer': 'cpu',
        'UX/UI Designer': 'palette',
        'Android Developer': 'smartphone',
        'default': 'user' 
    };
    return `<i data-lucide="${iconMap[role] || iconMap['default']}" class="w-4 h-4 mr-2"></i>`;
}

const members = [
    { name: 'Lương Đức Quang Trung', role: 'Software Engineer', link: 'https://lilmeomeo14.github.io/portfolio/', color: 'neon-blue', imgSrc: 'img/trung.jpg' },
    { name: 'Lê Minh Liêm', role: 'Full Stack Developer', link: 'https://lmltech.github.io/lml-portfolio/', color: 'neon-green', imgSrc: 'img/lml.jpg' },
    { name: 'Trần Thanh Vũ', role: 'UX/UI Designer', link: 'https://thanhvu79.github.io/', color: 'red-500', imgSrc: 'img/vu1.jpg' },
    { name: 'Bùi Gia Hân', role: 'Android Developer', link: 'https://bghann.github.io/portpolio.han/', color: 'neon-pink', imgSrc: 'img/bgh.jpg' },
    { name: 'Đặng Nguyên Vũ', role: 'Full Stack Developer', link: 'https://nguyenvu137.github.io/My-Portfolio/#', color: 'yellow-400', imgSrc: 'img/vu2.jpg' },
];

document.addEventListener('DOMContentLoaded', () => {
    const memberSection = document.querySelector('.member-grid');
    if (!memberSection) {
        console.error("Could not find the member grid section.");
        return;
    }

    members.forEach((member, index) => {
        const roleIconHtml = getRoleIcon(member.role);
        const roleTextColor = `text-${member.color}`;
        const roleBorderColor = `border-${member.color}/50`; 
        const cardBorderHover = `hover:border-${member.color}`;
        const profileBorder = `border-${member.color}`;
        const titleHoverColor = `group-hover:text-${member.color}`;
        const staggerStyle = `animation-delay: ${index * 0.1}s;`;

        const cardHtml = `
            <a href="${member.link}" class="group block text-center member-card-hover rounded-2xl p-6 border-2 border-transparent ${cardBorderHover}" style="${staggerStyle}">
                <div class="relative overflow-hidden rounded-full mx-auto mb-4 w-32 h-32 profile-img-container border-4 ${profileBorder} transition-all duration-500 group-hover:border-white/50">
                    <img src="${member.imgSrc}" 
                         alt="Ảnh đại diện của ${member.name}" 
                         class="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                         onerror="this.onerror=null; this.src='https://placehold.co/400x400/4F46E5/FFFFFF?text=Upload+Ảnh';">
                </div>
                <h3 class="text-xl font-bold mb-2 text-white transition-colors duration-300 ${titleHoverColor}">
                    ${member.name}
                </h3>
                <p class="text-sm font-medium ${roleTextColor} bg-dark-bg/50 inline-flex items-center justify-center px-4 py-1.5 rounded-full border ${roleBorderColor} shadow-md transition-all duration-300 group-hover:bg-opacity-80 group-hover:shadow-lg group-hover:scale-105">
                    ${roleIconHtml} ${member.role}
                </p>
                <p class="mt-4 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity font-semibold tracking-wider">Nhấn để xem Portfolio</p>
            </a>
        `;
        memberSection.innerHTML += cardHtml;
    });
    lucide.createIcons();
});
