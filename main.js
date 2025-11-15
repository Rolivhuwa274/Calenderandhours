
const colors = ['#FF69B4', '#33CC33', '#6666FF', '#CC3333', '#CCCC33'];
let index = 0;

setInterval(() => {
    document.getElementById('rolivhuwa').style.color = colors[index];
    index = (index + 1) % colors.length;
}, 1000);

const countdown = () => {
    const countDownDate = new Date().getTime() + 7 * 24 * 60 * 60 * 1000;
    const interval = setInterval(() => {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        if (distance < 0) {
            clearInterval(interval);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = days;
        document.getElementById('hours').innerText = hours;
        document.getElementById('minutes').innerText = minutes;
        document.getElementById('seconds').innerText = seconds;
    }, 1000);
};

const currentTime = () => {
    const interval = setInterval(() => {
        const now = new Date();
        const days = now.getDay().toString().padStart(2,'0')
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');

        document.getElementById('current-time').innerText = `${hours}:${minutes}:${seconds}`;
    }, 1000);
};

countdown();
currentTime();

const calendarContainer = document.getElementById('calendar-container');
const currentDate = new Date();
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function createCalendar(year, month) {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const firstDayOfWeek = firstDay.getDay();
    const lastDate = lastDay.getDate();

    const calendarHtml = `
        <div class="calendar-header">
            <button id="prev-month">&lt;</button>
            <span>${monthNames[month]} ${year}</span>
            <button id="next-month">&gt;</button>
        </div>
        <div class="calendar-body">
            ${dayNames.map(day => `<div>${day.substring(0, 3)}</div>`).join('')}
            ${Array(firstDayOfWeek).fill('').map(() => '<div></div>').join('')}
            ${Array(lastDate).fill('').map((_, index) => {
                const date = index + 1;
                const today = currentDate.getDate() === date && currentDate.getMonth() === month && currentDate.getFullYear() === year;
                return `<div class="calendar-day ${today ? 'today' : ''}">${date}</div>`;
            }).join('')}
        </div>
    `;

    calendarContainer.innerHTML = calendarHtml;

    document.getElementById('prev-month').addEventListener('click', () => {
        if (month === 0) {
            createCalendar(year - 1, 11);
        } else {
            createCalendar(year, month - 1);
        }
    });

    document.getElementById('next-month').addEventListener('click', () => {
        if (month === 11) {
            createCalendar(year + 1, 0);
        } else {
            createCalendar(year, month + 1);
        }
    });
}

createCalendar(currentDate.getFullYear(), currentDate.getMonth());

