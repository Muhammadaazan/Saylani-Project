const monthlyPrices = { basic: 'Rs. 999', pro: 'Rs. 1,999', premium: 'Rs. 3,999' };
const yearlyPrices = { basic: 'Rs. 7,990', pro: 'Rs. 15,990', premium: 'Rs. 31,990' };

let isYearly = false;
let selectedPlan = 'pro';

function toggleBilling() {
    isYearly = !isYearly;
    const knob = document.getElementById('toggle-knob');
    const mLabel = document.getElementById('monthly-label');
    const yLabel = document.getElementById('yearly-label');
    const bg = document.getElementById('billing-toggle');

    if (isYearly) {
        knob.style.transform = 'translateX(2rem)';
        bg.classList.add('bg-blue-600');
        mLabel.classList.replace('text-blue-600', 'text-slate-400');
        yLabel.classList.replace('text-slate-400', 'text-blue-600');
    } else {
        knob.style.transform = 'translateX(0)';
        bg.classList.remove('bg-blue-600');
        yLabel.classList.replace('text-blue-600', 'text-slate-400');
        mLabel.classList.replace('text-slate-400', 'text-blue-600');
    }
    updatePrices();
}

function selectPlan(plan) {
    selectedPlan = plan;
    document.querySelectorAll('.plan-card').forEach(card => card.classList.remove('selected'));
    document.getElementById(plan + '-plan').classList.add('selected');
    updatePrices();
}

function updatePrices() {
    const current = isYearly ? yearlyPrices : monthlyPrices;
    const period = isYearly ? '/yr' : '/mo';
    
    document.getElementById('basic-price').innerText = current.basic;
    document.getElementById('pro-price').innerText = current.pro;
    document.getElementById('premium-price').innerText = current.premium;
    
    document.getElementById('basic-period').innerText = period;
    document.getElementById('pro-period').innerText = period;
    document.getElementById('premium-period').innerText = period;

    const planNames = { basic: 'Essential', pro: 'Advanced', premium: 'Elite' };
    const summaryName = document.getElementById('selected-plan-name');
    const summaryPrice = document.getElementById('selected-plan-price');
    const summaryPeriod = document.getElementById('selected-plan-period');

    if(summaryName) summaryName.innerText = planNames[selectedPlan];
    if(summaryPrice) summaryPrice.innerText = current[selectedPlan];
    if(summaryPeriod) summaryPeriod.innerText = isYearly ? 'per year' : 'per month';
}

// FAQ Accordion
function toggleFaq(btn) {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const icon = btn.querySelector('.faq-icon');
    const isOpen = item.classList.contains('open');

    // Close all other FAQs
    document.querySelectorAll('.faq-item.open').forEach(openItem => {
        if (openItem !== item) {
            openItem.classList.remove('open');
            openItem.querySelector('.faq-answer').style.maxHeight = '0';
            openItem.querySelector('.faq-answer').style.paddingBottom = '0';
            openItem.querySelector('.faq-icon').style.transform = 'rotate(0deg)';
        }
    });

    if (isOpen) {
        item.classList.remove('open');
        answer.style.maxHeight = '0';
        answer.style.paddingBottom = '0';
        icon.style.transform = 'rotate(0deg)';
    } else {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        answer.style.paddingBottom = '0';
        icon.style.transform = 'rotate(180deg)';
    }
}

// Mobile sidebar controls
const setupSidebar = () => {
    const sidebar = document.getElementById('main-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const closeBtn = document.getElementById('close-sidebar');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            sidebar.classList.add('-translate-x-full');
            overlay.classList.add('hidden');
        });
    }

    if (overlay) {
        overlay.addEventListener('click', () => {
            sidebar.classList.add('-translate-x-full');
            overlay.classList.add('hidden');
        });
    }
};

const defaultNotifications = [
    { id: "1", category: "bookings", title: "New Booking Request", time: "2 min ago", content: "You have received a new booking request for Pipe Leakage Repair. Please review the details and confirm the booking within 30 minutes to secure the job. The customer has requested immediate assistance.", icon: "calendar", iconBg: "bg-blue-50", iconColor: "text-blue-600", iconBorder: "border-blue-100/50", actionText: "View Details", actionLink: "notification-details.html?id=1", read: false },
    { id: "2", category: "bookings", title: "Job Completed", time: "1 hour ago", content: "Your job for Bathroom Installation has been completed successfully. The customer has been notified to leave a review.", icon: "check", iconBg: "bg-emerald-50", iconColor: "text-emerald-500", iconBorder: "border-emerald-100/50", actionText: "View Details", actionLink: "notification-details.html?id=2", read: false },
    { id: "3", category: "payments", title: "Payment Received", time: "3 hours ago", content: "You have received a payment of Rs. 2,500 for Water Tank Cleaning. The amount has been added to your Home Assist wallet and is available for withdrawal.", icon: "wallet", iconBg: "bg-orange-50", iconColor: "text-orange-500", iconBorder: "border-orange-100/50", actionText: "View Details", actionLink: "notification-details.html?id=3", read: false },
    { id: "4", category: "system", title: "New Review Received", time: "Yesterday", content: "You received a 5-star review from a customer for the recent AC Repair service. Keep up the good work!", icon: "star", iconBg: "bg-purple-50", iconColor: "text-purple-500", iconBorder: "border-purple-100/50", actionText: "View Review", actionLink: "notification-details.html?id=4", read: false },
    { id: "5", category: "messages", title: "New Message", time: "Yesterday", content: "You have a new message from Ali Raza regarding AC Repair. Please reply promptly to ensure a good customer experience.", icon: "message-square", iconBg: "bg-rose-50", iconColor: "text-rose-500", iconBorder: "border-rose-100/50", actionText: "Open Chat", actionLink: "notification-details.html?id=5", read: true },
    { id: "6", category: "system", title: "Account Verified", time: "2 days ago", content: "Congratulations! Your account has been successfully verified. You can now start accepting booking requests and earning money through Home Assist.", icon: "shield-check", iconBg: "bg-blue-50", iconColor: "text-blue-500", iconBorder: "border-blue-100/50", actionText: "View Profile", actionLink: "notification-details.html?id=6", read: true },
    { id: "7", category: "bookings", title: "Reminder", time: "2 days ago", content: "You have an upcoming booking tomorrow at 10:00 AM. Please ensure you arrive on time and carry all necessary tools.", icon: "bell", iconBg: "bg-amber-50", iconColor: "text-amber-500", iconBorder: "border-amber-100/50", actionText: "View Booking", actionLink: "notification-details.html?id=7", read: true },
    { id: "8", category: "system", title: "System Update", time: "3 days ago", content: "We've improved our service experience for you. Update your app to access the latest features and bug fixes.", icon: "settings", iconBg: "bg-slate-50", iconColor: "text-slate-500", iconBorder: "border-slate-200/50", actionText: "Read Release Notes", actionLink: "notification-details.html?id=8", read: true }
];

function getNotifications() {
    let notifications = localStorage.getItem('notifications');
    if (!notifications) {
        localStorage.setItem('notifications', JSON.stringify(defaultNotifications));
        return defaultNotifications;
    }
    return JSON.parse(notifications);
}

function updateNotificationCounts() {
    const notifications = getNotifications();
    const allCount = notifications.length;
    const unreadCount = notifications.filter(n => !n.read).length;
    const bookingsCount = notifications.filter(n => n.category === 'bookings').length;
    const paymentsCount = notifications.filter(n => n.category === 'payments').length;
    const messagesCount = notifications.filter(n => n.category === 'messages').length;
    const systemCount = notifications.filter(n => n.category === 'system').length;

    document.querySelectorAll('.count-all').forEach(el => el.innerText = allCount);
    document.querySelectorAll('.count-unread').forEach(el => el.innerText = unreadCount);
    document.querySelectorAll('.count-bookings').forEach(el => el.innerText = bookingsCount);
    document.querySelectorAll('.count-payments').forEach(el => el.innerText = paymentsCount);
    document.querySelectorAll('.count-messages').forEach(el => el.innerText = messagesCount);
    document.querySelectorAll('.count-system').forEach(el => el.innerText = systemCount);

    document.querySelectorAll('.summary-count-all').forEach(el => el.innerText = allCount);
    document.querySelectorAll('.summary-count-unread').forEach(el => el.innerText = unreadCount);
    document.querySelectorAll('.summary-count-bookings').forEach(el => el.innerText = bookingsCount);
    document.querySelectorAll('.summary-count-payments').forEach(el => el.innerText = paymentsCount);

    document.querySelectorAll('.bg-red-500').forEach(badge => {
        if (badge.parentElement && badge.parentElement.querySelector('i[data-lucide="bell"]')) {
            badge.innerText = unreadCount;
            badge.style.display = unreadCount > 0 ? 'flex' : 'none';
        }
    });
}

function markAsRead(id) {
    let notifications = getNotifications();
    let index = notifications.findIndex(n => n.id === String(id));
    if (index > -1 && !notifications[index].read) {
        notifications[index].read = true;
        localStorage.setItem('notifications', JSON.stringify(notifications));
        updateNotificationCounts();
    }
}

function renderNotifications(filter = 'all') {
    const container = document.getElementById('notifications-container');
    if (!container) return;

    let notifications = getNotifications();
    
    if (filter === 'unread') {
        notifications = notifications.filter(n => !n.read);
    } else if (filter !== 'all') {
        notifications = notifications.filter(n => n.category === filter);
    }

    container.innerHTML = '';

    if (notifications.length === 0) {
        container.innerHTML = `<div class="text-center py-10 text-slate-500 font-medium bg-white rounded-[24px] border border-slate-100 shadow-sm">No notifications found.</div>`;
    }

    notifications.forEach(n => {
        const dot = !n.read ? `<div class="absolute right-6 top-6 w-2.5 h-2.5 bg-blue-600 rounded-full group-hover:scale-125 transition-transform"></div>` : '';
        const actionHtml = `<a href="${n.actionLink}" onclick="event.stopPropagation(); markAsRead('${n.id}'); window.location.href='${n.actionLink}'" class="text-blue-600 text-[13px] font-bold hover:text-blue-700 transition-colors inline-block mt-2">${n.actionText || 'View Details'}</a>`;

        const html = `
        <div onclick="markAsRead('${n.id}'); window.location.href='${n.actionLink}'" class="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm flex gap-5 hover:border-blue-200 hover:shadow-md transition-all cursor-pointer relative group">
            ${dot}
            <div class="w-14 h-14 rounded-[18px] ${n.iconBg} flex items-center justify-center flex-shrink-0 border ${n.iconBorder}">
                <i data-lucide="${n.icon}" class="w-6 h-6 ${n.iconColor}"></i>
            </div>
            <div class="pr-8 pt-1 w-full">
                <div class="flex items-center justify-between gap-3 mb-1.5">
                    <h3 class="font-extrabold text-slate-900 text-[15px]">${n.title}</h3>
                    <span class="text-[12px] text-slate-400 font-medium whitespace-nowrap pr-4">${n.time}</span>
                </div>
                <p class="text-[14px] text-slate-500 font-medium mb-3 leading-relaxed line-clamp-2">${n.content}</p>
                ${actionHtml}
            </div>
        </div>`;
        container.innerHTML += html;
    });
    
    if (notifications.length > 0) {
        container.innerHTML += `
            <div class="flex justify-center pt-6 pb-4">
                <button class="flex items-center gap-2 px-8 py-3 border border-blue-200 bg-white rounded-full text-blue-600 font-bold hover:bg-blue-50 transition-all text-[15px] shadow-sm">
                    Load More
                    <i data-lucide="rotate-cw" class="w-4 h-4"></i>
                </button>
            </div>
        `;
    }

    lucide.createIcons();
}

function initNotificationsPage() {
    updateNotificationCounts();
    if (!document.getElementById('notifications-container')) return;

    renderNotifications('all');

    const filterBtns = document.querySelectorAll('.filter-btn');
    const sidebarFilterBtns = document.querySelectorAll('.sidebar-filter-btn');

    function setActiveFilter(filter) {
        filterBtns.forEach(btn => {
            if (btn.dataset.filter === filter) {
                btn.classList.add('bg-blue-600', 'text-white', 'shadow-md', 'shadow-blue-600/20');
                btn.classList.remove('bg-white', 'border', 'border-slate-200', 'text-slate-600', 'hover:border-slate-300', 'hover:bg-slate-50', 'shadow-sm');
            } else {
                btn.classList.remove('bg-blue-600', 'text-white', 'shadow-md', 'shadow-blue-600/20');
                btn.classList.add('bg-white', 'border', 'border-slate-200', 'text-slate-600', 'hover:border-slate-300', 'hover:bg-slate-50', 'shadow-sm');
            }
        });

        sidebarFilterBtns.forEach(btn => {
            if (btn.dataset.filter === filter) {
                btn.classList.add('bg-blue-50', 'text-blue-600', 'font-bold');
                btn.classList.remove('text-slate-600', 'hover:bg-slate-50', 'font-medium');
                const icon = btn.querySelector('i');
                if(icon) icon.classList.remove('text-slate-400');
            } else {
                btn.classList.remove('bg-blue-50', 'text-blue-600', 'font-bold');
                btn.classList.add('text-slate-600', 'hover:bg-slate-50', 'font-medium');
                const icon = btn.querySelector('i');
                if(icon && btn.dataset.filter !== 'all') icon.classList.add('text-slate-400');
            }
        });

        renderNotifications(filter);
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => setActiveFilter(btn.dataset.filter));
    });

    sidebarFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => setActiveFilter(btn.dataset.filter));
    });

    const markAllBtn = document.getElementById('mark-all-read-btn');
    if (markAllBtn) {
        markAllBtn.addEventListener('click', () => {
            let notifications = getNotifications();
            notifications.forEach(n => n.read = true);
            localStorage.setItem('notifications', JSON.stringify(notifications));
            updateNotificationCounts();
            
            const activeFilterBtn = document.querySelector('.filter-btn.bg-blue-600');
            if(activeFilterBtn) {
                renderNotifications(activeFilterBtn.dataset.filter);
            } else {
                renderNotifications('all');
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    setupSidebar();
    initNotificationsPage();
});
