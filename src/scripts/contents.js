(function () {
	function bindContents() {
		var nav = document.querySelector('.contents');
		if (!nav || !('IntersectionObserver' in window)) return;

		var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
		var sections = links
			.map(function (a) {
				return document.getElementById(a.getAttribute('href').slice(1));
			})
			.filter(Boolean);
		if (!sections.length) return;

		var inView = new Set();

		function setActive(id) {
			links.forEach(function (a) {
				var on = a.getAttribute('href') === '#' + id;
				a.classList.toggle('is-active', on);
				if (on) a.setAttribute('aria-current', 'location');
				else a.removeAttribute('aria-current');
			});
		}

		function choose() {
			var line = window.innerHeight * 0.22;
			var best = null;
			var bestScore = Infinity;
			sections.forEach(function (section) {
				if (!inView.has(section.id)) return;
				var top = section.getBoundingClientRect().top;
				var score = top <= line ? line - top : 10000 + (top - line);
				if (score < bestScore) {
					bestScore = score;
					best = section.id;
				}
			});
			if (best) setActive(best);
		}

		var observer = new IntersectionObserver(
			function (entries) {
				entries.forEach(function (entry) {
					if (entry.isIntersecting) inView.add(entry.target.id);
					else inView.delete(entry.target.id);
				});
				choose();
			},
			{ rootMargin: '-8% 0px -42% 0px', threshold: [0, 0.2, 1] },
		);

		sections.forEach(function (section) {
			observer.observe(section);
		});
		setActive(sections[0].id);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', bindContents);
	} else {
		bindContents();
	}
})();