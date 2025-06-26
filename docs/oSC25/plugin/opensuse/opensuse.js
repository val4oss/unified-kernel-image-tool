(function(){
  const OpensusePlugin = () => {
    return {
      id: 'opensuse',
      init: (reveal) => {
        function updateBackground(indexh) {
          const viewport = document.querySelector('.reveal-viewport');
          const totalHoriz = Reveal.getHorizontalSlides().length;

          if (indexh === 0) {
            viewport.classList.add('title');
            viewport.classList.remove('end');
          } else if (indexh === totalHoriz-1){
            viewport.classList.remove('title');
            viewport.classList.add('end');
          } else {
            viewport.classList.remove('title');
            viewport.classList.remove('end');
          }
        };
        reveal.on('ready', event => {
          updateBackground(event.indexh);
          reveal.configure({
            keyboard: {
              37: function () {
                const currentV = reveal.getIndices().v;
                if (currentV > 0) {
                  reveal.up();
                } else {
                  reveal.left();
                }
              },
              39: function () {
                const currentV = reveal.getIndices().v;
                const currentSlide = reveal.getCurrentSlide();

                // Check if this horizontal slide has vertical children
                const hasVertical = currentSlide.parentNode && currentSlide.parentNode.tagName === 'SECTION';
                const verticalSlides = hasVertical
                  ? currentSlide.parentNode.querySelectorAll(':scope > section')
                  : currentSlide.querySelectorAll(':scope > section');

                const verticalCount = verticalSlides.length;

                // If on a horizontal slide with verticals and not at last vertical slide
                if (verticalCount > 1 && currentV < verticalCount - 1) {
                  reveal.down();
                } else {
                  reveal.right();
                }
              }
            }
          });
          // window.addEventListener("mousedown", function(e) {
          //   e.preventDefault();
          //   if (e.button === 0) {
          //     Reveal.next();
          //   } else if (e.button === 2) {
          //     Reveal.prev();
          //   }
          // }, false);
        });
        reveal.on('slidechanged', event => {
          updateBackground(event.indexh);
        });
      }
    };
  };
  // Register plugin globally
  window.RevealOpensuse = OpensusePlugin;
})();