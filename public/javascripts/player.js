let audioPlayer = {
    element: null,
    currentSong: null,
    isPlaying: false,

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
        this.element.addEventListener('ended', () => {
            if (this.vinyl) this.vinyl.classList.remove('spinning');
            this.playBtn.classList.remove('playing');
        });
        
        if (this.volumeSlider) {
            this.volumeSlider.addEventListener('input', (e) => {
                this.element.volume = e.target.value;
            });
            this.element.volume = this.volumeSlider.value;
        }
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
    this.trackName.textContent = `${artistName} — ${songName}`;
    this.element.src = url;
    this.element.play()
        .then(() => {
            this.isPlaying = true;
            this.playBtn.classList.add('playing');
            document.getElementById('audioPlayer').classList.add('active');
        })
        .catch(err => {
            console.log('Ошибка воспроизведения:', err);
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

    onEnded() {
        this.isPlaying = false;
        this.playBtn.classList.remove('playing');
        if (this.vinyl) this.vinyl.classList.remove('spinning');
        this.progressBar.style.width = '0%';
        this.timeDisplay.textContent = '0:00';
    },
};

document.addEventListener('DOMContentLoaded', function () {
    audioPlayer.init();

    var list = document.querySelector('.songs-list');
    if (!list) return;

    document.querySelectorAll('.song-item').forEach(function (item) {
        item.addEventListener('click', function () {
            audioPlayer.playSong(item.dataset.name, item.dataset.url, list.dataset.band);
        });
    });
});
