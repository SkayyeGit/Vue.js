const { createApp } = Vue;

createApp({
  data() {
    return {
      items: window.games || [],
      query: '',
      platformFilter: '',
      genreFilter: '',
      sortBy: 'title',
      viewMode: 'grid',
      idx: 0,
      autoplayEnabled: false,
      autoplayInterval: 3000,
      autoplayTimer: null,
      ratingRange: [0, 10]
    };
  },
  computed: {
    genres() {
      return Array.from(new Set(this.items.map(i => i.genre))).sort();
    },
    platforms() {
      return Array.from(new Set(this.items.map(i => i.platform))).sort();
    },
    filtered() {
      const q = this.query.trim().toLowerCase();
      return this.items.filter(i => {
        if (this.platformFilter && i.platform !== this.platformFilter) return false;
        if (this.genreFilter && i.genre !== this.genreFilter) return false;
        if (i.rating < this.ratingRange[0] || i.rating > this.ratingRange[1]) return false;
        if (!q) return true;
        return [i.title, i.desc, i.genre, ...(i.tags||[])].join(' ').toLowerCase().includes(q);
      });
    },
    filteredAndSorted() {
      const arr = [...this.filtered];
      if (this.sortBy === 'title') arr.sort((a,b) => a.title.localeCompare(b.title));
      if (this.sortBy === 'year') arr.sort((a,b) => b.year - a.year);
      if (this.sortBy === 'rating') arr.sort((a,b) => b.rating - a.rating);
      return arr;
    },
    current() {
      return this.filteredAndSorted[this.idx] || null;
    }
  },
  watch: {
    autoplayEnabled(v) {
      if (v) this.startAutoplay(); else this.stopAutoplay();
    },
    filteredAndSorted() {
      if (this.idx >= this.filteredAndSorted.length) this.idx = 0;
    }
  },
  methods: {
    selectMedia(i) { this.idx = i; },
    next() { if (!this.filteredAndSorted.length) return; this.idx = (this.idx + 1) % this.filteredAndSorted.length; },
    prev() { if (!this.filteredAndSorted.length) return; this.idx = (this.idx - 1 + this.filteredAndSorted.length) % this.filteredAndSorted.length; },
    togglePlay() { this.autoplayEnabled = !this.autoplayEnabled; },
    startAutoplay() { this.stopAutoplay(); this.autoplayTimer = setInterval(() => this.next(), this.autoplayInterval); },
    stopAutoplay() { if (this.autoplayTimer) { clearInterval(this.autoplayTimer); this.autoplayTimer = null; } }
  },
  mounted() {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') this.next();
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === ' ') { e.preventDefault(); this.togglePlay(); }
    });
  }
}).mount('#app');
