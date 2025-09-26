export function replaceSVG() {
    document.querySelectorAll('img.svg').forEach(img => {
        const imgID = img.id;
        const imgClass = img.className;
        const imgURL = img.src;

        fetch(imgURL)
            .then(res => res.text())
            .then(data => {
                const parser = new DOMParser();
                const xmlDoc = parser.parseFromString(data, "image/svg+xml");
                let svg = xmlDoc.querySelector('svg');
                if (!svg) return;

                if (imgID) svg.setAttribute('id', imgID);
                if (imgClass) svg.setAttribute('class', imgClass + ' replaced-svg');
                svg.removeAttribute('xmlns:a');

                if (!svg.getAttribute('viewBox') && svg.getAttribute('height') && svg.getAttribute('width')) {
                    svg.setAttribute('viewBox', `0 0 ${svg.getAttribute('height')} ${svg.getAttribute('width')}`);
                }

                img.parentNode.replaceChild(svg, img);
            })
            .catch(err => console.error('Error loading SVG:', err));
    });
}