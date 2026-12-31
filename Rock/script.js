// ===== БАЗА ДАННЫХ ГРУПП =====
const bandsData = {
    arcticmonkeys: {
        name: "Arctic Monkeys",
        genre: "Indie Rock / Alternative",
        theme: "theme-arcticmonkeys",
        image: "images/arcticmonkeys.jpg",
        description: "Arctic Monkeys — британская инди-рок группа из Шеффилда, образованная в 2002 году. Известна своим уникальным звучанием и текстами, которые сочетают остроумие и социальную критику. Группа стала одной из самых влиятельных в современной рок-музыке.",
        songs: [
            { name: "Do I Wanna Know?", duration: "4:32", url: "audio/Arctic Monkeys - Do I Wanna Know.mp3" },
            { name: "505", duration: "4:13", url: "audio/Arctic Monkeys - 505.mp3" },
            { name: "R U Mine?", duration: "3:21", url: "audio/Arctic Monkeys - Are you mine.mp3" },
            { name: "Arabella", duration: "3:27", url: "audio/Arctic Monkeys - Arabella.mp3" },
            { name: "Knee Socks", duration: "4:17", url: "audio/Arctic Monkeys - Knee Socks.mp3" },
            { name: "Party Anthem", duration: "4:03", url: "audio/Arctic Monkeys - Party Anthem.mp3" },
            { name: "I Wanna Be Yours", duration: "3:00", url: "audio/Arctic Monkeys - I Wanna Be Yours.mp3" },
            { name: "Why'd You Only Call Me When You're High", duration: "2:42", url: "audio/Arctic Monkeys - Why'd You Only Call Me When You're High_.mp3" }
        ],
        albums: [
            { name: "AM", year: "2013", cover: "albums/am.jpg" },
            { name: "Whatever People Say...", year: "2006", cover: "albums/whatever-people-say.jpg" },
            { name: "Humbug", year: "2009", cover: "albums/humbug.jpg" }
        ],
    },
    scorpions: {
        name: "Scorpions",
        genre: "Hard Rock / Heavy Metal",
        theme: "theme-scorpions",
        image: "images/scorpions.jpg",
        description: "Scorpions — легендарная немецкая рок-группа, основанная в 1965 году в Ганновере. Одна из самых успешных рок-групп в истории, известная своими мощными балладами и хард-роковыми хитами. Их песня 'Wind of Change' стала гимном целого поколения.",
        songs: [
            { name: "Wind of Change", duration: "5:10", url: "audio/Scorpions - Wild Of Change.mp3" },
            { name: "Still Loving You", duration: "6:40", url: "audio/Scorpions - Still Loving You.mp3" },
            { name: "Rock You Like a Hurricane", duration: "4:13", url: "audio/Scorpions - Rock You Like a Hurricane.mp3" },
            { name: "The Scratch", duration: "3:41", url: "audio/Scorpions - The Scratch.mp3" },
            { name: "We Built This House", duration: "3:54", url: "audio/Scorpions - We Built This House.mp3" },
            { name: "Rock n Roll Band", duration: "3:54", url: "audio/Scorpions - Rock n Roll Band.mp3" },
            { name: "Tin Soldier", duration: "3:14", url: "audio/Scorpions - Tin Soldier.mp3" },
            { name: "Always somewhere", duration: "4:56", url: "audio/Scorpions - Always somewhere.mp3" }
        ],
        albums: [
            { name: "Crazy World", year: "1990", cover: "albums/crazy-world.jpg" },
            { name: "Love at First Sting", year: "1984", cover: "albums/love-at-first-sting.jpg" },
            { name: "Blackout", year: "1982", cover: "albums/blackout.jpg" }
        ]
    },
    nirvana: {
        name: "Nirvana",
        genre: "Grunge / Alternative Rock",
        theme: "theme-nirvana",
        image: "images/nirvana.jpg",
        description: "Nirvana — американская рок-группа, основанная Куртом Кобейном и Кристом Новоселичем в 1987 году. Стала символом гранж-движения и поколения X. Их альбом 'Nevermind' изменил лицо рок-музыки навсегда.",
        songs: [
            { name: "Smells Like Teen Spirit", duration: "5:00", url: "audio/Nirvana - Smell's Like a Teen Spirit.mp3" },
            { name: "Come As You Are", duration: "3:39", url: "audio/Nirvana - Come As You Are.mp3" },
            { name: "Lithium", duration: "3:44", url: "audio/Nirvana - Lithium.mp3" },
            { name: "Rape me", duration: "2:49", url: "audio/Nirvana - Rape Me.mp3" },
            { name: "Something in the Way", duration: "3:42", url: "audio/Nirvana - Something In The Way.mp3" },
            { name: "Heart-Shaped Box", duration: "4:38", url: "audio/Nirvana - Heart Shaped Box.mp3" },
            { name: "In Bloom", duration: "4:13", url: "audio/Nirvana - In Bloom.mp3" },
            { name: "About a Girl", duration: "2:49", url: "audio/Nirvana - About A Girl.mp3" },
        ],
        albums: [
            { name: "Nevermind", year: "1991", cover: "albums/nevermind.jpg" },
            { name: "In Utero", year: "1993", cover: "albums/in-utero.jpg" },
            { name: "Bleach", year: "1989", cover: "albums/bleach.jpg" }
        ]
    },
    acdc: {
        name: "AC/DC",
        genre: "Hard Rock / Rock'n'Roll",
        theme: "theme-acdc",
        image: "images/acdc.jpg",
        description: "AC/DC — австралийская рок-группа, основанная братьями Ангусом и Малкольмом Янг в 1973 году. Одна из самых продаваемых групп в истории музыки. Их энергичный хард-рок и незабываемые риффы сделали их иконами жанра.",
        songs: [
            { name: "Back in Black", duration: "4:15", url: "audio/AC_DC - Back In Black.mp3" },
            { name: "Thunderstruck", duration: "4:52", url: "audio/AC_DC - Thunderstruck.mp3" },
            { name: "Highway to Hell", duration: "3:29", url: "audio/AC_DC - Highway to Hell.mp3" },
            { name: "T.N.T.", duration: "3:34", url: "audio/AC_DC - T.N.T..mp3" },
            { name: "For Those About To Rock", duration: "5:44", url: "audio/AC_DC - For Those About To Rock.mp3" },
            { name: "Whole Lotta Rosie", duration: "5:33", url: "audio/AC_DC - Whole Lotta Rosie.mp3" },
            { name: "You Shook Me All Night Long", duration: "3:30", url: "audio/AC_DC - You Shook Me All Night Long.mp3" },
            { name: "Money Made", duration: "4:15", url: "audio/AC_DC - Money Made.mp3" },
        ],
        albums: [
            { name: "Back in Black", year: "1980", cover: "albums/back-in-black.jpg" },
            { name: "Highway to Hell", year: "1979", cover: "albums/highway-to-hell.jpg" },
            { name: "The Razors Edge", year: "1990", cover: "albums/the-razors-edge.jpg" }
        ]
    },
    rammstein: {
        name: "Rammstein",
        genre: "Industrial Metal / Neue Deutsche Härte",
        theme: "theme-rammstein",
        image: "images/rammstein.jpg",
        description: "Rammstein — немецкая индастриал-метал группа, основанная в 1994 году в Берлине. Известна своим мощным звучанием, провокационными текстами и впечатляющими живыми выступлениями с использованием пиротехники. Одна из самых успешных немецких групп в мире.",
        songs: [
            { name: "Du Hast", duration: "3:57", url: "audio/Rammstein - Du Hast.mp3" },
            { name: "Sonne", duration: "4:31", url: "audio/Rammstein - Sonne.mp3" },
            { name: "Deutschland", duration: "5:22", url: "audio/Rammstein - DeutschLand.mp3" },
            { name: "Ich Will", duration: "3:37", url: "audio/Rammstein - Ich Will.mp3" },
            { name: "Amerika", duration: "3:46", url: "audio/Rammstein - America.mp3" },
            { name: "Rein Raus", duration: "3:10", url: "audio/Rammstein - Rein Raus.mp3" },
            { name: "Angel", duration: "4:24", url: "audio/Rammstein - Angel.mp3" },
            { name: "RADIO", duration: "4:37", url: "audio/Rammstein - RADIO.mp3" }
        ],
        albums: [
            { name: "Mutter", year: "2001", cover: "albums/mutter.jpg" },
            { name: "Sehnsucht", year: "1997", cover: "albums/sehnsucht.jpg" },
            { name: "Rammstein", year: "2019", cover: "albums/rammstein.jpg" }
        ]
    },
    maneskin: {
        name: "Måneskin",
        genre: "Alternative Rock / Glam Rock",
        theme: "theme-maneskin",
        image: "images/maneskin.jpg",
        description: "Måneskin — итальянская рок-группа, основанная в Риме в 2016 году. Получила мировую известность после победы на Евровидении 2021. Их энергичный стиль и харизма возродили интерес к рок-музыке среди молодого поколения.",
        songs: [
            { name: "Beggin'", duration: "3:31", url: "audio/Maneskin - Beggin.mp3" },
            { name: "Zitti e buoni", duration: "3:12", url: "audio/Maneskin - Zitti E Buoni.mp3" },
            { name: "I Wanna Be Your Slave", duration: "2:53", url: "audio/Maneskin - I Wanna Be Your Slave.mp3" },
            { name: "L'altra dimensione", duration: "2:06", url: "audio/Maneskin - L'altra dimensione.mp3" },
            { name: "OFF MY FACE", duration: "2:29", url: "audio/Maneskin - OFF MY FACE.mp3" },
            { name: "Torna a casa", duration: "3:50", url: "audio/Maneskin - Torna a casa.mp3" },
            { name: "SUPERMODEL", duration: "2:28", url: "audio/Maneskin - SUPERMODEL.mp3" },
            { name: "MAMMAMIA", duration: "3:06", url: "audio/Maneskin - MAMMAMIA.mp3" }
        ],
        albums: [
            { name: "Teatro d'ira: Vol. I", year: "2021", cover: "albums/teatro.jpg" },
            { name: "Rush!", year: "2023", cover: "albums/rush.jpg" },
            { name: "Il ballo della vita", year: "2018", cover: "albums/il-ballo-della-vita.jpg" }
        ]
    },
    "5sos": {
        name: "5 Seconds of Summer",
        genre: "Pop Rock / Pop Punk",
        theme: "theme-5sos",
        image: "images/5sos.jpg",
        description: "5 Seconds of Summer — австралийская поп-рок группа, основанная в Сиднее в 2011 году. Начинали как YouTube-кавер-группа, а затем стали мировыми звёздами. Их звучание эволюционировало от поп-панка к более зрелому альтернативному року.",
        songs: [
            { name: "Youngblood", duration: "3:23", url: "audio/5_sos-_Youngblood.mp3" },
            { name: "She Looks So Perfect", duration: "3:22", url: "audio/5_sos_-_She_Looks_So_Perfect.mp3" },
            { name: "Teeth", duration: "3:24", url: "audio/5_sos_-_Teeth.mp3" },
            { name: "Empty Wallets", duration: "3:07", url: "audio/5_sos_-_Empty_Wallets.mp3" },
            { name: "Money", duration: "2:54", url: "audio/5_sos_-_Money.mp3" },
            { name: "More", duration: "3:14", url: "audio/5_sos_-_More.mp3" },
            { name: "Independence Day", duration: "3:37", url: "audio/5_sos_-_Independence_Day.mp3" },
            { name: "Easier", duration: "2:37", url: "audio/5_sos_-_Easier.mp3" }
        ],
        albums: [
            { name: "Youngblood", year: "2018", cover: "albums/youngblood.jpg" },
            { name: "Calm", year: "2020", cover: "albums/calm.jpg" },
            { name: "5SOS5", year: "2022", cover: "albums/5SOS5.jpg" }
        ]
    },
    aria: {
        name: "Ария",
        genre: "Heavy Metal / Hard Rock",
        theme: "theme-aria",
        image: "images/aria.jpg",
        description: "Ария — легендарная российская хэви-метал группа, основанная в 1985 году в Москве. Одна из самых значимых рок-групп на постсоветском пространстве. Их мощные риффы и философские тексты сделали их культовыми для миллионов фанатов.",
        songs: [
            { name: "Штиль", duration: "5:35", url: "audio/Ария - Штиль.mp3" },
            { name: "Улица роз", duration: "6:08", url: "audio/Ария - Улица роз.mp3" },
            { name: "Беспечный ангел", duration: "3:58", url: "audio/Ария - Беспечный ангел.mp3" },
            { name: "Потерянный рай", duration: "5:56", url: "audio/Ария - Потерянный рай.mp3" },
            { name: "Грязь", duration: "4:43", url: "audio/Ария - Грязь.mp3" },
            { name: "Колизей", duration: "6:32", url: "audio/Ария - Колизей.mp3" },
            { name: "Осколок льда", duration: "5:25", url: "audio/Ария - Осколок Льда.mp3" },
            { name: "Воля и разум", duration: "4:34", url: "audio/Ария - Воля и разум.mp3" }
        ],
        albums: [
            { name: "Герой асфальта", year: "1987", cover: "albums/hero.jpg" },
            { name: "Кровь за кровь", year: "1991", cover: "albums/blood.jpg" },
            { name: "Ночь короче дня", year: "1995", cover: "albums/night.jpg" }
        ]
    },
    linkinpark: {
        name: "Linkin Park",
        genre: "Nu Metal / Alternative Rock",
        theme: "theme-linkinpark",
        image: "images/linkinpark.jpg",
        description: "Linkin Park — американская рок-группа, основанная в 1996 году в Калифорнии. Сочетая ню-метал, альтернативный рок и электронику, они создали уникальное звучание, которое принесло им мировую славу. Их дебютный альбом 'Hybrid Theory' стал одним из самых продаваемых в истории.",
        songs: [
            { name: "In the End", duration: "3:36", url: "audio/Linkin Park - In The End.mp3" },
            { name: "Numb", duration: "3:08", url: "audio/Linkin Park - Numb.mp3" },
            { name: "Faint", duration: "2:42", url: "audio/Linkin Park - Faint.mp3" },
            { name: "Given Up", duration: "3:09", url: "audio/Linkin Park - Given Up.mp3" },
            { name: "Keys to the Kingdom", duration: "3:38", url: "audio/Linkin Park - Keys to the Kingdom.mp3" },
            { name: "Rebellion", duration: "3:44", url: "audio/Linkin Park - Rebellion.mp3" },
            { name: "One Step Closer", duration: "2:34", url: "audio/Linkin Park - One Step Closer.mp3" },
            { name: "Don t Stay", duration: "3:07", url: "audio/Linkin Park - Don t Stay.mp3" }
        ],
        albums: [
            { name: "Hybrid Theory", year: "2000", cover: "albums/hybrid-theory.jpg" },
            { name: "Meteora", year: "2003", cover: "albums/meteora.jpg" },
            { name: "Minutes to Midnight", year: "2007", cover: "albums/minutes-to-midnight.jpg" }
        ]
    },
    imaginedragons: {
        name: "Imagine Dragons",
        genre: "Alternative Rock / Pop Rock",
        theme: "theme-imaginedragons",
        image: "images/imaginedragons.jpg",
        description: "Imagine Dragons — американская рок-группа, основанная в 2008 году в Лас-Вегасе. Известна своим эпичным звучанием, мощными барабанами и запоминающимися мелодиями. Их музыка сочетает альтернативный рок, поп и электронику.",
        songs: [
            { name: "Believer", duration: "3:23", url: "audio/Imagine Dragons - believer.mp3" },
            { name: "Radioactive", duration: "3:08", url: "audio/Imagine Dragons - Radioactive.mp3" },
            { name: "Thunder", duration: "3:08", url: "audio/Imagine Dragons - thunder.mp3" },
            { name: "Enemy", duration: "2:55", url: "audio/Imagine Dragons - Enemy.mp3" },
            { name: "I'm So Sorry", duration: "3:50", url: "audio/Imagine Dragons - I'm So Sorry.mp3" },
            { name: "Wrecked", duration: "4:04", url: "audio/Imagine Dragons - Wrecked.mp3" },
            { name: "Impossible", duration: "3:29", url: "audio/Imagine Dragons - Impossible.mp3" },
            { name: "Giants", duration: "3:30", url: "audio/Imagine Dragons - Giants.mp3" }
        ],
        albums: [
            { name: "Night Visions", year: "2012", cover: "albums/night-visions.jpg" },
            { name: "Evolve", year: "2017", cover: "albums/evolve.jpg" },
            { name: "Origins", year: "2018", cover: "albums/origins.jpg" }
        ]
    },
    kiss: {
        name: "Kiss",
        genre: "Hard Rock / Glam Metal",
        theme: "theme-kiss",
        image: "images/kiss.jpg",
        description: "Kiss — легендарная американская рок-группа, основанная в Нью-Йорке в 1973 году. Известна своим сценическим образом — гримом, костюмами и эффектными шоу с пиротехникой. Одна из самых узнаваемых и коммерчески успешных рок-групп в истории.",
        songs: [
            { name: "I Was Made for Lovin' You", duration: "4:42", url: "audio/Kiss - I Was Made For Lovin You.mp3" },
            { name: "Detroit Rock City", duration: "4:31", url: "audio/Kiss - Detroit Rock City.mp3" },
            { name: "Rock and Roll All Nite", duration: "2:56", url: "audio/Kiss - Rock & Roll All Night.mp3" },
            { name: "I Love It Loud", duration: "4:15", url: "audio/Kiss - I Love It Loud.mp3" },
            { name: "Love Gun", duration: "3:15", url: "audio/Kiss - Love Gun.mp3" },
            { name: "Heaven's On Fire", duration: "3:23", url: "audio/Kiss - Heaven's On Fire.mp3" },
            { name: "Magic Touch", duration: "4:42", url: "audio/Kiss - Magic Touch.mp3" },
            { name: "Domino", duration: "4:01", url: "audio/Kiss - Domino.mp3" },
        ],
        albums: [
            { name: "Destroyer", year: "1976", cover: "albums/destroyer.jpg" },
            { name: "Love Gun", year: "1977", cover: "albums/love-gun.jpg" },
            { name: "Dynasty", year: "1979", cover: "albums/dynasty.jpg" }
        ]
    },
    metallica: {
        name: "Metallica",
        genre: "Thrash Metal / Heavy Metal",
        theme: "theme-metallica",
        image: "images/metallica.jpg",
        description: "Metallica — легендарная американская трэш-метал группа, основанная в Лос-Анджелесе в 1981 году. Одна из «большой четвёрки» трэш-метала наряду с Megadeth, Slayer и Anthrax. Одна из самых коммерчески успешных и влиятельных метал-групп в истории музыки.",
        songs: [
            { name: "Enter Sandman", duration: "5:40", url: "audio/Metallica - Enter Sandman.mp3" },
            { name: "Nothing Else Matters", duration: "6:27", url: "audio/Metallica - Nothing Else Matters.mp3" },
            { name: "Master of Puppets", duration: "8:36", url: "audio/Metallica - Master Of Puppets.mp3" },
            { name: "Die, Die My Darling", duration: "2:28", url: "audio/Metallica - Die, Die My Darling.mp3" },
            { name: "The Unforgiven", duration: "6:27", url: "audio/Metallica - The Unforgiven.mp3" },
            { name: "Dyers Eve", duration: "5:13", url: "audio/Metallica - Dyers Eve.mp3" },
            { name: "Sad But True", duration: "5:24", url: "audio/Metallica - Sad But True.mp3" },
            { name: "Turn the page", duration: "6:06", url: "audio/Metallica - Turn the page.mp3" },
        ],
        albums: [
            { name: "Metallica (Black Album)", year: "1991", cover: "albums/black-album.jpg" },
            { name: "Master of Puppets", year: "1986", cover: "albums/master-of-puppets.jpg" },
            { name: "Ride the Lightning", year: "1984", cover: "albums/ride-the-lightning.jpg" }
        ]
    }
};

// ===== ФУНКЦИИ ГЛАВНОЙ СТРАНИЦЫ =====
function createBandCards() {
    const grid = document.getElementById('bandsGrid');
    if (!grid) return;

    Object.keys(bandsData).forEach(bandId => {
        const band = bandsData[bandId];
        const card = document.createElement('div');
        card.className = 'band-card';
        card.onclick = () => {
            window.location.href = `band.html?band=${bandId}`;
        };

        card.innerHTML = `
            <div class="band-card-image" style="background-image: url('${band.image}');"></div>
            <div class="band-card-info">
                <h3>${band.name}</h3>
                <p class="genre">${band.genre}</p>
                <ul class="songs-preview">
                    ${band.songs.slice(0, 2).map(s => `<li>${s.name}</li>`).join('')}
                </ul>
            </div>
        `;

        grid.appendChild(card);
    });
}

// ===== АУДИОПЛЕЕР =====
let audioPlayer = {
    element: null,
    currentSong: null,
    isPlaying: false,

    // --- Плейлист ---
    playlist: [],        // массив песен текущей группы
    currentIndex: -1,    // индекс играющей песни
    artistName: '',      // имя группы для отображения
    loopPlaylist: true,  // true — после последней песни плейлист идёт по кругу

    init() {
        this.element = document.getElementById('audioElement');
        this.playBtn = document.getElementById('playBtn');
        this.progressBar = document.getElementById('progressBar');
        this.progressContainer = document.getElementById('progressContainer');
        this.timeDisplay = document.getElementById('playerTime');
        this.trackName = document.getElementById('playerTrackName');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.vinyl = document.getElementById('vinyl');

        if (!this.element) return;

        this.playBtn.addEventListener('click', () => this.togglePlay());
        this.element.addEventListener('timeupdate', () => this.updateProgress());
        this.element.addEventListener('ended', () => this.onEnded());
        this.progressContainer.addEventListener('click', (e) => this.seek(e));

        this.element.addEventListener('play', () => {
            if (this.vinyl) this.vinyl.classList.add('spinning');
            this.playBtn.classList.add('playing');
        });
        this.element.addEventListener('pause', () => {
            if (this.vinyl) this.vinyl.classList.remove('spinning');
            this.playBtn.classList.remove('playing');
        });

        if (this.volumeSlider) {
            this.volumeSlider.addEventListener('input', (e) => {
                this.element.volume = e.target.value;
            });
            this.element.volume = this.volumeSlider.value;
        }
        const rewindBtn = document.getElementById('rewindBtn');
        const forwardBtn = document.getElementById('forwardBtn');

        if (rewindBtn) {
            rewindBtn.addEventListener('click', () => this.skip(-10));
        }
        if (forwardBtn) {
            forwardBtn.addEventListener('click', () => this.skip(10));
        }
    },

    skip(seconds) {
        if (!this.element || !this.element.duration) return;
        this.element.currentTime = Math.max(
            0,
            Math.min(this.element.currentTime + seconds, this.element.duration)
        );
    },



    // Запустить песню по индексу из плейлиста
    playFromList(playlist, index, artistName) {
        if (!playlist || !playlist[index]) return;

        this.playlist = playlist;
        this.currentIndex = index;
        this.artistName = artistName;

        const song = playlist[index];
        this.playSong(song.name, song.url, artistName);
        this.updateActiveSong();
    },

    playSong(songName, url, artistName) {
        if (!this.element) return;

        if (!url) {
            this.trackName.textContent = `${artistName} — ${songName}`;
            this.playBtn.classList.remove('playing');
            this.isPlaying = false;
            this.element.src = '';
            return;
        }

        this.currentSong = songName;
        this.artistName = artistName;
        this.trackName.textContent = `${artistName} — ${songName}`;
        this.element.src = url;
        this.element.play()
            .then(() => {
                this.isPlaying = true;
                this.playBtn.classList.add('playing');
                document.getElementById('audioPlayer').classList.add('active');
                this.setupMediaSession(); // ← вызываем отдельный метод
            })
            .catch(err => {
                console.log('Ошибка воспроизведения:', err);
            });
    }, // ← ЗАКРЫЛИ playSong с запятой

    setupMediaSession() {
        if (!('mediaSession' in navigator)) return;

        navigator.mediaSession.metadata = new MediaMetadata({
            title: this.currentSong || 'Без названия',
            artist: this.artistName || 'ROCK',
            album: 'ROCK',
            artwork: [
                { src: 'images/cover.jpg', sizes: '512x512', type: 'image/jpeg' }
            ]
        });

        const safeSet = (action, handler) => {
            try {
                navigator.mediaSession.setActionHandler(action, handler);
            } catch (e) {
                // Некоторые браузеры не поддерживают отдельные действия
            }
        };

        safeSet('play', () => this.element.play());
        safeSet('pause', () => this.element.pause());
        safeSet('previoustrack', () => this.prevTrack());
        safeSet('nexttrack', () => this.nextTrack());
        safeSet('seekbackward', (details) => this.skip(-(details?.seekOffset || 10)));
        safeSet('seekforward', (details) => this.skip(details?.seekOffset || 10));
    },

    nextTrack() {
        if (!this.playlist.length) return;
        let nextIndex = this.currentIndex + 1;
        if (nextIndex >= this.playlist.length) nextIndex = 0;
        this.currentIndex = nextIndex;
        const song = this.playlist[nextIndex];
        this.playSong(song.name, song.url, this.artistName);
        this.updateActiveSong();
    },

    prevTrack() {
        if (!this.playlist.length) return;
        let prevIndex = this.currentIndex - 1;
        if (prevIndex < 0) prevIndex = this.playlist.length - 1;
        this.currentIndex = prevIndex;
        const song = this.playlist[prevIndex];
        this.playSong(song.name, song.url, this.artistName);
        this.updateActiveSong();
    },

    // Подсветить текущую песню в списке
    updateActiveSong() {
        const items = document.querySelectorAll('#songsList .song-item');
        items.forEach((item, i) => {
            item.classList.toggle('active', i === this.currentIndex);
        });
    },

    togglePlay() {
        if (!this.element.src || this.element.src === '') return;

        if (this.isPlaying) {
            this.element.pause();
            this.playBtn.classList.remove('playing');
            if (this.vinyl) this.vinyl.classList.remove('spinning');
            this.isPlaying = false;
        } else {
            this.element.play();
            this.playBtn.classList.add('playing');
            if (this.vinyl) this.vinyl.classList.add('spinning');
            this.isPlaying = true;
        }
    },

    updateProgress() {
        if (!this.element.duration) return;
        const percent = (this.element.currentTime / this.element.duration) * 100;
        this.progressBar.style.width = percent + '%';

        const mins = Math.floor(this.element.currentTime / 60);
        const secs = Math.floor(this.element.currentTime % 60);
        this.timeDisplay.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
    },

    seek(e) {
        if (!this.element.duration) return;
        const rect = this.progressContainer.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        this.element.currentTime = percent * this.element.duration;
    },

    // Песня закончилась — включаем следующую
    onEnded() {
        this.isPlaying = false;
        this.playBtn.classList.remove('playing');
        if (this.vinyl) this.vinyl.classList.remove('spinning');
        this.progressBar.style.width = '0%';
        this.timeDisplay.textContent = '0:00';

        if (!this.playlist || this.playlist.length === 0 || this.currentIndex < 0) return;

        let nextIndex = this.currentIndex + 1;

        if (nextIndex >= this.playlist.length) {
            // Плейлист закончился
            if (this.loopPlaylist) {
                nextIndex = 0;      // начинаем заново
            } else {
                return;             // останавливаемся на последней песне
            }
        }

        this.currentIndex = nextIndex;
        const nextSong = this.playlist[nextIndex];
        this.playSong(nextSong.name, nextSong.url, this.artistName);
        this.updateActiveSong();
    },
};

// ===== ФУНКЦИИ СТРАНИЦЫ ГРУППЫ =====
function loadBandPage(bandId) {
    const band = bandsData[bandId];
    if (!band) {
        window.location.href = 'index.html';
        return;
    }

    document.body.className = 'band-page ' + band.theme;
    document.title = band.name + ' - ROCK';

    document.getElementById('bandName').textContent = band.name;
    document.getElementById('bandGenre').textContent = band.genre;

    const hero = document.getElementById('bandHero');
    if (band.image) {
        hero.style.backgroundImage = `url('${band.image}')`;
    }

    document.getElementById('bandDescription').textContent = band.description;

    const albumsGrid = document.getElementById('albumsGrid');
    albumsGrid.innerHTML = '';
    band.albums.forEach(album => {
        const albumCard = document.createElement('div');
        albumCard.className = 'album-card';
        albumCard.innerHTML = `
            <div class="album-cover" style="background-image: url('${album.cover}');"></div>
            <div class="album-info">
                <h3>${album.name}</h3>
                <span>${album.year}</span>
            </div>
        `;
        albumsGrid.appendChild(albumCard);
    });

    const songsList = document.getElementById('songsList');
    songsList.innerHTML = '';
    band.songs.forEach((song, index) => {
        const songItem = document.createElement('div');
        songItem.className = 'song-item';
        songItem.innerHTML = `
            <div class="song-name-wrapper">
                <span class="play-indicator">▶</span>
                <span class="song-name">${song.name}</span>
            </div>
            <span class="song-duration">${song.duration}</span>
        `;

        songItem.addEventListener('click', () => {
            // Клик по текущей песне — пауза/продолжить
            if (audioPlayer.playlist === band.songs && audioPlayer.currentIndex === index) {
                audioPlayer.togglePlay();
            } else {
                audioPlayer.playFromList(band.songs, index, band.name);
            }
        });

        songsList.appendChild(songItem);
    });

    audioPlayer.init();
}

// ===== ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener('DOMContentLoaded', () => {
    createBandCards();
});