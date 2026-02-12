const defineExpandableContent = () => {
  const text = document.querySelector('.expandable-content');

  const content = document.querySelector('.summary__item--wide');

  const contentHeight = content.offsetHeight;

  const style = getComputedStyle(text);
  const paddingTop = parseFloat(style.paddingTop);
  const paddingBottom = parseFloat(style.paddingBottom);
  const fullheight = contentHeight + paddingTop + paddingBottom;

  document.documentElement.style.setProperty(
    '--initialMaxHeight',
    `${fullheight}px`,
  );
};

export default defineExpandableContent;
