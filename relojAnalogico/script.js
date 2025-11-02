const seconds = document.querySelector('.seconds');
const minutes = document.querySelector('.minutes');
const minute = document.querySelector('.minute');
const hour = document.querySelector('.hour');

for (let s = 0; s < 60; s++) {
    const mSpikeEl = document.createElement('i');
    const sSpikeEl = document.createElement('i');
    mSpikeEl.className = 'spike';
    sSpikeEl.className = 'spike';
    mSpikeEl.style = `--rotate: ${6 * s}deg`;
    sSpikeEl.style = `--rotate: ${6 * s}deg`;
    mSpikeEl.setAttribute('data-i', s);
    sSpikeEl.setAttribute('data-i', s);

    seconds.append(sSpikeEl);
    minutes.append(mSpikeEl);
}


let secondAngle = 0;

function getTime() {
    const date = new Date();
    const s = date.getSeconds();
    const m = date.getMinutes();
    const h = date.getHours();

    hour.textContent = h;
    minute.textContent = m;

    // Cálculo de ángulos reales
    const minuteAngle = (m / 60) * 360;
    secondAngle = (s / 60) * 360;

    // Aplicar ángulos
    minutes.style.setProperty('--dRotate', `${minuteAngle}deg`);
    seconds.style.setProperty('--dRotate', `${secondAngle}deg`);
}


getTime();
setInterval(getTime, 1000);

