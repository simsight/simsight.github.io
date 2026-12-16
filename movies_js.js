
const left = document.getElementById('leftpane');
let isListVisible = false;
const CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQoRRIAEC9TEHsr4JUg9LjZusk2rHI5i7yrwUPlgcc6ku8rXigIPtst115Cbf_13kui6sR5tI4EgToa/pub?output=csv';

// Создаём кнопку
const btn = document.createElement('button');
btn.className = 'btn-default'
btn.textContent = 'Список фильмов';
btn.style.padding = '5px';
btn.style.marginBottom = '10px';
btn.addEventListener('click', async () => {

  if (isListVisible) {
    const container = document.getElementById('listContainer');
    if (container) {
      container.remove(); // полное удаление
    }
    isListVisible = false;
    btn.textContent = 'Список фильмов';
    return;
  }

  // Списка нет — загружаем
  let container = document.getElementById('listContainer');
 if (!container) {
  container = document.createElement('div');
  container.id = 'listContainer';

  // Стили прокрутки
  container.style.maxHeight = '460px';
  container.style.overflowY = 'auto';
  container.style.border = '1px solid #ccc';
  container.style.padding = '4px';
  container.style.backgroundImage = "url('https://i.pinimg.com/1200x/b1/fa/44/b1fa44a13bbae6ecf63f7099c728bb84.jpg')";
  container.style.backgroundSize = 'cover';
  container.style.backgroundPosition = 'center';

  container.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
  container.style.backgroundBlendMode = 'multiply';
  left.appendChild(container);
}

  container.textContent = 'Загрузка...';
  btn.textContent = 'Загрузка...';
  btn.disabled = true;

  try {
    const response = await fetch(CSV_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();

    const lines = text.split('\n').filter(line => line.trim() !== '');
    const items = lines.map(line => line.split(','));

    const list = document.createElement('ol');
    list.style.margin = '0';

list.style.color = 'white';               
list.style.textShadow = '0 0 5px rgba(0,0,0,0.8)'; 

items.forEach(row => {
  const li = document.createElement('li');
  
 
  li.style.display = 'flex';
  li.style.alignItems = 'center';

  li.style.gap = '10px';

  
  const title = row[0]?.trim() || 'Без названия';
  const imageUrl = row[1]?.trim() || '';

  const titleSpan = document.createElement('span');
  titleSpan.textContent = title;
  titleSpan.style.color = 'white';
  titleSpan.style.textShadow = '0 0 5px rgba(0,0,0,0.8)';

  const img = document.createElement('img');
  if (imageUrl) {
    img.src = imageUrl;
    img.alt = title;
    img.style.width = '80px';
    img.style.marginLeft = '30px';
    img.style.marginBottom = '5px';
    img.style.height = 'auto';

    img.style.boxShadow = '0 2px 6px rgba(0,0,0,0.3)';
  } else {
    img.style.display = 'none';
  }

  li.appendChild(titleSpan);
  li.appendChild(img);   
  list.appendChild(li);
});

    container.innerHTML = '';
    container.appendChild(list);
    isListVisible = true;
    btn.textContent = '❌ Закрыть список';
  } catch (error) {

    container.textContent = 'Не удалось загрузить данные.';
    btn.textContent = 'Загрузить список';
  } finally {
    btn.disabled = false;
  }
});

left.appendChild(btn);
const bg = document.createElement("div");
bg.id = "bg-links";
document.body.appendChild(bg);

const size = 120;
const cols = Math.ceil(window.innerWidth / size);
const rows = Math.ceil(window.innerHeight / size);
const count = cols * rows;

for (let i = 0; i < count; i++) {
    const a = document.createElement("a");
    a.href = "https://2ch.su/fag/res/27791981.html";
    bg.appendChild(a);
}


document.querySelector('.navbar-brand').href = 'https://2ch.su/fag/res/28170006.html';
document.querySelector('.navbar-brand').target= '_blank';
const tooltip = document.createElement('div'),
      chat = document.querySelector('#messagebuffer');
tooltip.id = 'image-tooltip';
tooltip.style.cssText = `
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    display: none;
  
    background: #fff;
    box-shadow: 0 8px 30px rgba(0,0,0,0.3);
    overflow: hidden;
    max-width: 600px;
    max-height: 400px;
`;
document.body.appendChild(tooltip);

const tooltipImg = document.createElement('img');
tooltipImg.style.cssText = `
    display: block;
    width: auto;
    height: auto;
    max-width: 600px;
    max-height: 400px;
`;
tooltip.appendChild(tooltipImg);


// ====== Кастомные цвета для конкретных ников ======
console.log('debugg')
const CUSTOM_COLORS = {
    "tojestbust": "#FF1493",
    "Floppy": "#FFFF00",
"Zangi": "#191970",
"Lev": "#75BF00",
"Enidochka": "#ff77ff",
"lill": "#0000FF"
};

// ====== Цвета для ников ======
const COLORS = [
    "#ff6b6b", "#ff8e72", "#ffb36b", "#ffd56b", "#feca57", "#eccc68",
    "#c7f464", "#9df871", "#55efc4", "#1dd1a1", "#10ac84", "#00d2d3",
    "#48dbfb", "#54a0ff", "#2e86de", "#1b9cfc", "#5f27cd", "#341f97",
    "#9b59b6", "#be2edd", "#e056fd", "#ff9ff3", "#f368e0", "#ee5253",
    "#ff7979", "#ff6f91", "#ff9671", "#ffc75f", "#f9f871", "#c7ecee",
    "#7ed6df", "#22a6b3", "#6ab04c", "#badc58", "#f6e58d", "#ffbe76",
    "#ff7979", "#eb4d4b", "#e056fd", "#686de0", "#30336b", "#130f40",
    "#535c68", "#95afc0", "#dff9fb", "#c7ecee", "#81ecec", "#74b9ff",
    "#ff5e57", "#ff7f50", "#ff9f1a", "#ffda79", "#f7f1e3", "#c4e538",
    "#32ff7e", "#7efff5", "#18dcff", "#7d5fff", "#7158e2", "#3ae374",
    "#67e6dc", "#17c0eb", "#7158e2", "#3d3dff", "#575fcf", "#4bcffa",
    "#0be881", "#05c46b", "#0fbcf9", "#00a8ff", "#9c88ff", "#fbc531",
    "#e1b12c", "#44bd32", "#4cd137", "#487eb0", "#40739e", "#e84118",
    "#c23616", "#8c7ae6", "#9c88ff", "#f5cd79", "#e77f67", "#778beb",
    "#e15f41", "#3dc1d3", "#f19066", "#f3a683", "#786fa6", "#f8a5c2",
    "#f78fb3", "#cf6a87", "#574b90", "#303952", "#596275", "#303952"
];


// ====== Хэш-функция ======
function hashString(str) {
    if (!str) return 0;

    let hash = 0x811c9dc5; // FNV offset basis (32-bit)

    for (let i = 0; i < str.length; i++) {
        hash ^= str.charCodeAt(i);
        hash = Math.imul(hash, 0x01000193); // FNV prime
    }

    // Дополнительное перемешивание, чтобы короткие и длинные ники сильнее различались
    hash = Math.imul(hash ^ (hash >>> 16), 0x21f0aaad);
    hash = Math.imul(hash ^ (hash >>> 15), 0x735a2d97);
    hash = hash ^ (hash >>> 15);

    return Math.abs(hash) >>> 0; // всегда положительное 32-bit
}

// ====== Получить цвет по нику ======
function getColorForName(name) {
    name = name.slice(0,-1);
    if (CUSTOM_COLORS[name]) return CUSTOM_COLORS[name];
    const h = hashString(name);
    return COLORS[h % COLORS.length];
}

const firstJoinByUser = new Set();

const hideServerJoins = () => {
    document.querySelectorAll('.server-whisper').forEach(msg => {
        const parent = msg.parentElement;

        // Если это именно первое сообщение — не трогаем
        if (parent.classList.contains("first-join-msg")) {
            return;
        }

        // Уже скрыто — пропускаем
        if (parent.classList.contains('hide-server-join')) return;

        const text = parent.textContent.trim();
        if (!text.includes("joined")) return;

        // Извлекаем ник: после ']' и до ' joined'
        const name = text.split(" joined")[0].split("]").slice(1).join("]").trim();

        // Если это первое сообщение этого ника
        if (!firstJoinByUser.has(name)) {

            // Помечаем, чтобы никогда не удалять
            parent.classList.add("first-join-msg");

            // Запоминаем, что ник уже встречался
            firstJoinByUser.add(name);

            return;
        }

        

        // Все остальные — скрываем
        parent.classList.add("hide-server-join");
    });
};


// ====== Раскраска ников ======
const colorizeUsernames = () => {
  const targets = {
    "Enidochka": "rainbow",  
    "tojestbust":   "tj",
    "WednDay": "normalName"
  };

  [...document.querySelectorAll('span')].forEach(el => {
    const txt = el.textContent;
    for (const [target, cls] of Object.entries(targets)) {
      if (txt.includes(target)) {
         if (txt === target) el.classList.add(cls);
      }
    }
  });

  document.querySelectorAll('span .username').forEach(el => {
    const name = el.textContent.trim();
    if (!name) return;
    if (el.dataset.colored === "1") return;

    el.style.color = getColorForName(name);
    el.dataset.colored = "1";
  });
};


function replaceImageLinks() {
     document.querySelectorAll('a[href*=".jpg"], a[href*=".JPG"], a[href*=".png"], a[href*=".gif"], a[href*=".webp"],a[href*=".jpeg"], a[href*="shorturl"], a[href*="redd"]').forEach(a => {
        if (a.dataset.replaced === 'true') return;
        const newLink = document.createElement('a');
        newLink.href = a.href;
        newLink.target = '_blank';
        newLink.rel = 'noopener noreferrer';
        const img = document.createElement('img');
        img.src = a.href;
        img.alt = 'Изображение';
  
        img.style.cursor = 'pointer';
        img.style.maxHeight = '100px';
        img.style.width = 'auto';
        img.decode().then(() => {
            setTimeout(() => {
                chat.scrollTop = chat.scrollHeight;
            }, 30);
        }).catch(() => {
            img.onload = () => {
                setTimeout(() => {
                    chat.scrollTop = chat.scrollHeight;
                }, 30);
            };
        });
 const shouldAnimate = a.href.endsWith('ani');

    if (shouldAnimate) {
      img.className = 'chat-img fade-in-image';
    } else {
      img.className = 'chat-img';
    }
         if (a.href.includes('invert=1')) {
           
            img.style.transform = 'scaleX(-1)';
        }
       attachHoverPreview(img);
        newLink.appendChild(img);
        a.parentNode.replaceChild(newLink, a);
        newLink.dataset.replaced = 'true';
   if (shouldAnimate) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          img.classList.add('appear');
        });
      });
    }
    });
}
function attachHoverPreview(imgElement) {
    imgElement.addEventListener('mouseenter', function(e) {
        tooltipImg.src = this.src;
        tooltip.style.display = 'block';
        moveTooltip(e);
    });

    imgElement.addEventListener('mousemove', moveTooltip);

    imgElement.addEventListener('mouseleave', function() {
        tooltip.style.display = 'none';
        tooltipImg.src = '';
    });
}


function moveTooltip(e) {
    // Позиция: справа сверху
    let x = e.clientX + 5 ;                   
    let y = e.clientY - tooltip.offsetHeight ; 

    
    if (x + tooltip.offsetWidth > window.innerWidth) {
        x = e.clientX - tooltip.offsetWidth - 10; 
    }

    
    if (y < 0) {
        y = e.clientY + 20; 
    }

    tooltip.style.left = x + 'px';
    tooltip.style.top = y + 'px';
}
function replaceVideoLinks() {
    const videoExtensions = ['mp4', 'webm', 'ogg', 'mov', 'avi', 'mkv'];
    const selector = videoExtensions.map(ext => `a[href$=".${ext}"]`).join(', ');

    const messageBuffer = document.getElementById('messagebuffer');
    if (!messageBuffer) return;

    messageBuffer.querySelectorAll(selector).forEach(a => {
        if (a.dataset.replaced === 'true') return;

        const container = document.createElement('div');
        container.style.margin = '5px 0';

        const video = document.createElement('video');
        video.src = a.href;
        video.controls = true;
        video.loop = true;
        video.preload = 'metadata';
        video.style.maxWidth = '100%';
        video.style.maxHeight = '350px';
        video.style.border = '1px solid #ccc';
        video.style.background = '#000';

        container.appendChild(video);

        a.parentNode.replaceChild(container, a);
        container.dataset.replaced = 'true';
    });
}
// ====== Общая функция ======
const processAll = () => {
    hideServerJoins();
    colorizeUsernames();
    replaceImageLinks();
    replaceVideoLinks();
};

// ====== MutationObserver ======
const observer = new MutationObserver(processAll);
observer.observe(document.body, { childList: true, subtree: true });

// Первичная обработка
processAll();

// ============================================================
// ====== МОДУЛЬ ВЫБОРА КАЧЕСТВА ===============================
// ============================================================

(function () {
    const STORAGE_KEY = 'cyx_quality_index';
    const FAILED_URLS = new Set();
    const MAX_RETRIES = 2;
    const retryCount = new Map();

    let currentSources = [];
    let currentJsonUrl = null;
    let qualitySelect = null;
    let qualityWrap = null;
    let isProcessing = false;

    // === CORS-прокси ===
    // Основной вариант
    function proxiedUrl(url) {
        return 'https://proxy.cors.dev/' + url;

        // Запасные варианты (раскомментируй нужный, если основной перестанет работать):
        // return 'https://api.allorigins.win/raw?url=' + encodeURIComponent(url);
        // return 'https://corsproxy.io/?' + encodeURIComponent(url);
        // return 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(url);
    }
	
	function parseSourcesFromUrl(jsonUrl) {
		const url = new URL(jsonUrl);

		if (!url.search || url.search.length <= 1) {
			return null;
		}

		const params = new URLSearchParams(url.search);
		const sources = [];

		for (const [key, value] of params.entries()) {

			// игнорируем служебные параметры
			if (key === 'st' || key === 'su') {
				continue;
			}

			if (!value.startsWith('http')) {
				continue;
			}

			sources.push({
				title: decodeURIComponent(key.replace(/\+/g, ' ')),
				url: decodeURIComponent(value)
			});
		}

		return sources.length ? sources : null;
	}

    function createQualityControls() {
        const plcontrol = document.getElementById('plcontrol');
        if (!plcontrol || document.getElementById('quality-control')) return;

        qualityWrap = document.createElement('div');
        qualityWrap.id = 'quality-control';
        qualityWrap.style.cssText = `
            display: none;
            align-items: center;
            margin-left: 8px;
            gap: 6px;
            vertical-align: middle;
        `;

        // Картинка-смайлик
        const img = document.createElement('img');
        img.src = 'https://pomf2.lain.la/f/1nl3dggg.png';
        img.height = 28;
        img.style.cssText = `
            vertical-align: middle;
            margin-right: 2px;
            cursor: default;
            opacity: 0.9;
        `;
        img.title = 'Качество / дорожка';

        // Select в стиле сайта
        qualitySelect = document.createElement('select');
        qualitySelect.className = 'form-control input-sm';
        qualitySelect.style.cssText = `
            width: auto;
            min-width: 140px;
            max-width: 240px;
            height: 28px;
            padding: 2px 6px;
            font-size: 12px;
            background: #333;
            color: #eee;
            border: 1px solid #555;
            border-radius: 3px;
            vertical-align: middle;
            cursor: pointer;
        `;

        qualitySelect.addEventListener('change', () => {
            const idx = parseInt(qualitySelect.value, 10);
            if (isNaN(idx) || !currentSources[idx]) return;

            localStorage.setItem(STORAGE_KEY, idx);
            applySource(currentSources[idx]);
        });

        qualityWrap.appendChild(img);
        qualityWrap.appendChild(qualitySelect);
        plcontrol.appendChild(qualityWrap);
    }

    function applySource(source) {
        const video = document.querySelector('#videowrap video');
        if (!video || !source?.url) return;

        const currentTime = video.currentTime || 0;
        const wasPaused = video.paused;

        video.src = source.url;
        video.load();

        video.addEventListener('loadedmetadata', function onMeta() {
            video.removeEventListener('loadedmetadata', onMeta);
            if (currentTime > 0 && currentTime < video.duration) {
                video.currentTime = currentTime;
            }
            if (!wasPaused) {
                video.play().catch(() => {});
            }
        }, { once: true });
    }

    async function loadJsonAndBuild(jsonUrl) {
        if (isProcessing || jsonUrl === currentJsonUrl) return;
        if (FAILED_URLS.has(jsonUrl)) {
            hideQualityUI();
            return;
        }

        isProcessing = true;
		
		// Если качества переданы прямо в URL
		const inlineSources = parseSourcesFromUrl(jsonUrl);

		if (inlineSources) {
			currentJsonUrl = jsonUrl;
			currentSources = inlineSources;

			qualitySelect.innerHTML = '';

			currentSources.forEach((src, i) => {
				const opt = document.createElement('option');
				opt.value = i;
				opt.textContent = src.title;
				qualitySelect.appendChild(opt);
			});

			let saved = parseInt(localStorage.getItem(STORAGE_KEY), 10);

			if (
				isNaN(saved) ||
				saved < 0 ||
				saved >= currentSources.length
			) {
				saved = 0;
			}

			qualitySelect.value = saved;
			applySource(currentSources[saved]);

			qualityWrap.style.display = 'inline-flex';

			isProcessing = false;
			return;
		}
				
		
        const attempts = (retryCount.get(jsonUrl) || 0) + 1;
        retryCount.set(jsonUrl, attempts);

        try {
            const res = await fetch(proxiedUrl(jsonUrl), {
                method: 'GET',
                cache: 'no-store',
                credentials: 'omit',
                mode: 'cors'
            });

            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const data = await res.json();

            if (!Array.isArray(data.sources) || data.sources.length === 0) {
                throw new Error('Нет sources в JSON');
            }

            // Успех
            currentJsonUrl = jsonUrl;
            currentSources = data.sources;
            retryCount.delete(jsonUrl);

            // Собираем список: только title + bitrate
            qualitySelect.innerHTML = '';
            currentSources.forEach((src, i) => {
                const opt = document.createElement('option');
                opt.value = i;

                let label = (src.title || `Дорожка ${i + 1}`).trim();
                if (src.bitrate) {
                    label += ` · ${src.bitrate} kbps`;
                }

                opt.textContent = label;
                qualitySelect.appendChild(opt);
            });

            // Восстанавливаем сохранённый выбор
            let saved = parseInt(localStorage.getItem(STORAGE_KEY), 10);
            if (isNaN(saved) || saved < 0 || saved >= currentSources.length) {
                saved = 0;
            }
            qualitySelect.value = saved;
            applySource(currentSources[saved]);

            // Показываем интерфейс
            qualityWrap.style.display = 'inline-flex';

        } catch (e) {
            console.warn(`[Quality] ${jsonUrl} (попытка ${attempts}):`, e.message || e);

            if (attempts >= MAX_RETRIES) {
                FAILED_URLS.add(jsonUrl);
                console.warn(`[Quality] URL окончательно помечен как failed: ${jsonUrl}`);
            }
            hideQualityUI();
        } finally {
            isProcessing = false;
        }
    }

    function hideQualityUI() {
        if (qualityWrap) qualityWrap.style.display = 'none';
        if (qualitySelect) qualitySelect.innerHTML = '';
        currentSources = [];
    }

    function checkActiveTrack() {
        createQualityControls();

        const active = document.querySelector('li.queue_entry.queue_active');
        if (!active) {
            if (currentJsonUrl) {
                currentJsonUrl = null;
                hideQualityUI();
            }
            return;
        }

        const link = active.querySelector('a.qe_title');
        if (!link) {
            hideQualityUI();
            return;
        }

        const href = (link.href || '').trim();
        let pathname;

		try {
			pathname = new URL(href).pathname.toLowerCase();
		} catch {
			pathname = '';
		}

		if (!pathname.endsWith('.json')) {
            if (currentJsonUrl) {
                currentJsonUrl = null;
                hideQualityUI();
            }
            return;
        }

        // Новый JSON — загружаем
        if (href !== currentJsonUrl) {
            loadJsonAndBuild(href);
        }
    }

    // Наблюдатель за изменениями DOM
    const qualityObserver = new MutationObserver(checkActiveTrack);
    qualityObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class']
    });

    // Первичный запуск + редкая проверка на всякий случай
    setTimeout(checkActiveTrack, 1000);
    setInterval(checkActiveTrack, 4000);
})();